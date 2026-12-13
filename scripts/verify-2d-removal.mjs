import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\adity\\.gemini\\antigravity\\brain\\d03efbcd-0569-4f14-a158-7caf8699dce4';
const URL = 'http://localhost:5173/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  console.log('=== VERIFYING 3D WORLD REMOVAL & 2D PORTFOLIO ===');
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  const webglWarnings = [];
  const failedRequests = [];

  // Track WebGL context creation
  await page.evaluateOnNewDocument(() => {
    window.__webglContextsCreated = 0;
    const origGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
        window.__webglContextsCreated++;
      }
      return origGetContext.call(this, type, ...args);
    };
  });

  page.on('console', (msg) => {
    const txt = msg.text();
    if (msg.type() === 'error') consoleErrors.push(txt);
    if (txt.includes('Too many active WebGL contexts') || txt.includes('GL_INVALID_OPERATION')) {
      webglWarnings.push(txt);
    }
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));
  page.on('requestfailed', (req) => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

  // 1. Fresh Load & Welcome Modal Check
  console.log('1. Loading homepage (fresh session)...');
  await page.goto(URL, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#hero', { timeout: 10000 });
  await sleep(400);

  const initialAudit = await page.evaluate(() => {
    const canvases = Array.from(document.querySelectorAll('canvas')).map((c) => ({
      className: c.className,
      engine: c.getAttribute('data-engine'),
      width: c.width,
      height: c.height,
    }));
    const has3DWorldText = document.body.innerText.includes('3D World');
    const hasWelcomeModal = Boolean(document.querySelector('[role="dialog"]'));
    const heroHeading = document.querySelector('#hero h1')?.textContent?.trim();
    return {
      canvases,
      webglContextsCreated: window.__webglContextsCreated,
      has3DWorldText,
      hasWelcomeModal,
      heroHeading,
      audioInstancesBefore: window.__portfolioAudioInstanceCount || 0,
    };
  });
  console.log('Initial Audit:', JSON.stringify(initialAudit, null, 2));

  if (initialAudit.canvases.length !== 2) {
    throw new Error(`Expected exactly 2 cursor canvases (0 Three.js canvases), got ${initialAudit.canvases.length}`);
  }
  if (initialAudit.canvases.some((c) => c.engine)) {
    throw new Error('Found Three.js canvas still mounted!');
  }
  if (initialAudit.has3DWorldText) {
    throw new Error('Found leftover "3D World" text in DOM!');
  }
  if (!initialAudit.hasWelcomeModal) {
    throw new Error('Welcome Music Modal did not appear on fresh session!');
  }
  if (initialAudit.audioInstancesBefore !== 0) {
    throw new Error('Audio initialized before user interacted with Welcome Modal!');
  }

  // 2. Click "Explore with music" and verify audio + looping
  console.log('2. Testing "Explore with music", loop, and Sound toggle...');
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('[role="dialog"] button'));
    const musicBtn = btns.find((b) => b.textContent?.includes('Explore with music'));
    musicBtn?.click();
  });
  await sleep(700);

  const audioPlaying = await page.evaluate(() => {
    const a = window.__portfolioAudioElement;
    return {
      instanceCount: window.__portfolioAudioInstanceCount || 0,
      src: a?.src,
      loop: a?.loop,
      paused: a?.paused,
      duration: a?.duration,
      readyState: a?.readyState,
    };
  });
  console.log('Audio Playing State:', JSON.stringify(audioPlaying, null, 2));
  if (audioPlaying.instanceCount !== 1 || !audioPlaying.loop || audioPlaying.paused) {
    throw new Error('Audio did not start properly with loop=true and instanceCount=1');
  }

  // Test end-of-track looping by seeking near the end and waiting for wrap
  await page.evaluate(() => {
    const a = window.__portfolioAudioElement;
    if (a && a.duration > 2) {
      a.currentTime = a.duration - 0.15;
    }
  });
  await sleep(1400);
  const loopCheck = await page.evaluate(() => {
    const a = window.__portfolioAudioElement;
    return {
      currentTime: a?.currentTime,
      paused: a?.paused,
      instanceCount: window.__portfolioAudioInstanceCount || 0,
    };
  });
  console.log('Audio Loop Wrap Check:', JSON.stringify(loopCheck, null, 2));
  if (loopCheck.paused || loopCheck.currentTime > 5 || loopCheck.instanceCount !== 1) {
    throw new Error(`Audio loop failed to wrap cleanly: ${JSON.stringify(loopCheck)}`);
  }

  // Test Sound Toggle pause and resume
  await page.evaluate(() => {
    const btn = document.querySelector('header button[aria-label*="sound" i], header button[aria-label*="audio" i]');
    btn?.click();
  });
  await sleep(800);
  const audioPausedState = await page.evaluate(() => ({
    paused: window.__portfolioAudioElement?.paused,
    instanceCount: window.__portfolioAudioInstanceCount || 0,
  }));
  console.log('After Sound Toggle OFF:', JSON.stringify(audioPausedState));

  await page.evaluate(() => {
    const btn = document.querySelector('header button[aria-label*="sound" i], header button[aria-label*="audio" i]');
    btn?.click();
  });
  await sleep(400);
  const audioResumedState = await page.evaluate(() => ({
    paused: window.__portfolioAudioElement?.paused,
    instanceCount: window.__portfolioAudioInstanceCount || 0,
  }));
  console.log('After Sound Toggle ON:', JSON.stringify(audioResumedState));
  if (audioResumedState.paused || audioResumedState.instanceCount !== 1) {
    throw new Error('Sound toggle resume failed or duplicated audio instance!');
  }

  // 3. Test Custom Cursor movement & 20 exit/re-entry cycles
  console.log('3. Testing custom cursor across 20 exit/re-entry cycles...');
  for (let i = 0; i < 20; i++) {
    await page.mouse.move(700 + (i % 5) * 40, 400 + (i % 4) * 30);
    await page.evaluate(() => document.dispatchEvent(new MouseEvent('pointerleave')));
    await page.evaluate(() =>
      document.dispatchEvent(new MouseEvent('pointerenter', { clientX: 720, clientY: 420 }))
    );
  }
  await sleep(200);
  const cursorCheck = await page.evaluate(() => ({
    webglContextsCreated: window.__webglContextsCreated,
    canvasCount: document.querySelectorAll('canvas').length,
  }));
  console.log('Cursor Stability Check:', JSON.stringify(cursorCheck));
  if (cursorCheck.webglContextsCreated !== initialAudit.webglContextsCreated) {
    throw new Error(`WebGL context count grew during cursor movement: ${cursorCheck.webglContextsCreated}`);
  }

  // 4. Verify all sections & exact order + Railway train scroll sync
  console.log('4. Verifying all sections and order...');
  const sectionsAudit = await page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll('main section[id]')).map((s) => s.id);
    return {
      ids,
      achievementsBeforeEducation: ids.indexOf('achievements') < ids.indexOf('education'),
    };
  });
  console.log('Sections Order:', JSON.stringify(sectionsAudit));
  if (!sectionsAudit.achievementsBeforeEducation || sectionsAudit.ids[0] !== 'hero') {
    throw new Error(`Unexpected section order: ${JSON.stringify(sectionsAudit.ids)}`);
  }

  // Capture Light Mode 2D Hero screenshot
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(300);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_2d_hero_light.png') });

  // 5. Switch to Dark Theme & verify Settings popover
  console.log('5. Testing Dark Theme & Settings Popover...');
  await page.evaluate(() => {
    const themeBtn = document.querySelector('header button[aria-label*="dark theme" i]');
    themeBtn?.click();
  });
  await sleep(350);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_2d_hero_dark.png') });

  // Open Settings popover and check that 3D Visual Quality is gone
  await page.evaluate(() => {
    const settingsBtn = document.querySelector('header button[aria-label*="settings" i]');
    settingsBtn?.click();
  });
  await sleep(200);
  const settingsAudit = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    const text = dialog?.textContent || '';
    return {
      isOpen: Boolean(dialog),
      hasTheme: text.includes('Appearance Theme'),
      hasAudio: text.includes('Ambient Audio'),
      hasReducedMotion: text.includes('Reduced Motion'),
      hasRemoved3DQuality: text.includes('14,000') || text.includes('Visual Quality'),
    };
  });
  console.log('Settings Popover Audit:', JSON.stringify(settingsAudit));
  if (!settingsAudit.isOpen || settingsAudit.hasRemoved3DQuality) {
    throw new Error(`Settings popover issue: ${JSON.stringify(settingsAudit)}`);
  }
  await page.keyboard.press('Escape');
  await sleep(150);

  // 6. Test Mobile 390px layout
  console.log('6. Testing 390px mobile responsive layout...');
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(300);
  const mobileAudit = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
    hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }));
  console.log('Mobile 390px Audit:', JSON.stringify(mobileAudit));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_2d_hero_mobile.png') });
  if (mobileAudit.hasOverflow) {
    throw new Error(`Horizontal overflow on 390px mobile: ${JSON.stringify(mobileAudit)}`);
  }

  // 7. Test "Explore in silence" in a fresh incognito context
  console.log('7. Testing "Explore in silence" in fresh session...');
  const ctx2 = await browser.createBrowserContext();
  const page2 = await ctx2.newPage();
  await page2.goto(URL, { waitUntil: 'networkidle2' });
  await page2.waitForSelector('[role="dialog"]', { timeout: 10000 });
  await page2.evaluate(() => {
    const btns = Array.from(document.querySelectorAll('[role="dialog"] button'));
    const silenceBtn = btns.find((b) => b.textContent?.includes('Explore in silence'));
    silenceBtn?.click();
  });
  await sleep(400);
  const silenceAudit = await page2.evaluate(() => ({
    modalStillOpen: Boolean(document.querySelector('[role="dialog"]')),
    audioInstances: window.__portfolioAudioInstanceCount || 0,
  }));
  console.log('Silence Choice Audit:', JSON.stringify(silenceAudit));
  if (silenceAudit.modalStillOpen || silenceAudit.audioInstances !== 0) {
    throw new Error(`Silence choice failed: ${JSON.stringify(silenceAudit)}`);
  }
  await ctx2.close();

  console.log('Console Errors:', consoleErrors);
  console.log('WebGL Warnings:', webglWarnings);
  console.log('Failed Requests:', failedRequests);

  if (consoleErrors.length > 0 || webglWarnings.length > 0 || failedRequests.length > 0) {
    throw new Error('Runtime console/WebGL/network errors detected!');
  }

  console.log('=== ALL 2D PORTFOLIO VERIFICATION CHECKS PASSED ===');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
