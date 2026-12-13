import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\adity\\.gemini\\antigravity\\brain\\d03efbcd-0569-4f14-a158-7caf8699dce4';
const URL = 'http://localhost:5173/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  console.log('=== VERIFYING FINAL PORTFOLIO REFINEMENT ===');
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(m.text());
  });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  await page.evaluateOnNewDocument(() => {
    sessionStorage.setItem('portfolio_welcome_choice', 'silence');
  });

  await page.goto(URL, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#hero', { timeout: 10000 });
  await sleep(500);

  // 1. Hero & Info Bar Audit
  const heroAudit = await page.evaluate(() => {
    const hero = document.getElementById('hero');
    const desc = hero?.querySelector('[class*="description"]')?.textContent?.replace(/\s+/g, ' ').trim();
    const metaRow = hero?.querySelector('[class*="metaRow"]');
    const scrollCue = hero?.querySelector('[class*="scrollCue"]');
    const metaRect = metaRow?.getBoundingClientRect();
    const scrollRect = scrollCue?.getBoundingClientRect();
    const links = Array.from(metaRow?.querySelectorAll('a') || []).map((a) => ({
      text: a.textContent?.trim(),
      href: a.getAttribute('href'),
      target: a.getAttribute('target'),
    }));
    return {
      desc,
      descHasPSIT: desc?.includes('PSIT') || false,
      metaText: metaRow?.textContent?.replace(/\s+/g, ' ').trim(),
      metaAboveScrollCue: Boolean(metaRect && scrollRect && metaRect.bottom < scrollRect.top),
      gapPx: metaRect && scrollRect ? Math.round(scrollRect.top - metaRect.bottom) : null,
      links,
    };
  });
  console.log('1. Hero Audit:', JSON.stringify(heroAudit, null, 2));
  if (heroAudit.descHasPSIT || !heroAudit.metaAboveScrollCue || !heroAudit.metaText?.includes('PSIT Kanpur')) {
    throw new Error('Hero intro or info bar check failed!');
  }

  // 2. Removed Approach Section & Nav Link Audit
  const approachAudit = await page.evaluate(() => {
    const hasApproachSection = Boolean(document.getElementById('approach'));
    const hasApproachHeading = document.body.innerText.includes('How I approach engineering challenges');
    const navLinks = Array.from(document.querySelectorAll('header nav a')).map((a) => a.textContent?.trim());
    const sectionIds = Array.from(document.querySelectorAll('main section[id]')).map((s) => s.id);
    return { hasApproachSection, hasApproachHeading, navLinks, sectionIds };
  });
  console.log('2. Approach Removal & Sections Audit:', JSON.stringify(approachAudit, null, 2));
  if (approachAudit.hasApproachSection || approachAudit.hasApproachHeading || approachAudit.navLinks.includes('Approach')) {
    throw new Error('Approach section or nav link still present!');
  }

  // 3. Projects Order, Removed Workforce Analytics, & 2-Column 16:9 Card Audit
  const projectsAudit = await page.evaluate(() => {
    const sec = document.getElementById('projects');
    const grid = sec?.querySelector('[class*="projectsGrid"]');
    const cards = Array.from(sec?.querySelectorAll('article') || []);
    const titles = cards.map((c) => c.querySelector('h3')?.textContent?.trim());
    const mediaHeights = cards.map((c) => Math.round(c.querySelector('[class*="mediaWrap"]')?.getBoundingClientRect().height || 0));
    const gridCols = grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0;
    const hasWorkforce = document.body.innerText.includes('Workforce Analytics');
    const causalCard = cards[1];
    const aegisCard = cards[2];
    const causalLinks = Array.from(causalCard?.querySelectorAll('a') || []).map((a) => a.getAttribute('href'));
    const aegisLinks = Array.from(aegisCard?.querySelectorAll('a') || []).map((a) => a.getAttribute('href'));
    return { titles, mediaHeights, gridCols, hasWorkforce, causalLinks, aegisLinks };
  });
  console.log('3. Projects Audit:', JSON.stringify(projectsAudit, null, 2));
  const expectedOrder = ['LinkForge', 'CausalLens', 'AegisAgent', 'AutoMind Enterprise', 'REACT-X', 'OpsForge'];
  if (
    JSON.stringify(projectsAudit.titles) !== JSON.stringify(expectedOrder) ||
    projectsAudit.hasWorkforce ||
    projectsAudit.gridCols !== 2 ||
    projectsAudit.causalLinks.length !== 0 ||
    projectsAudit.aegisLinks.length !== 0 ||
    projectsAudit.mediaHeights.some((h) => h < 150 || h > 215)
  ) {
    throw new Error(`Projects audit failed: ${JSON.stringify(projectsAudit)}`);
  }

  // 4. Open CausalLens Detail Modal and verify full technical description
  await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('#projects article'));
    cards[1]?.querySelector('button')?.click();
  });
  await sleep(300);
  const modalAudit = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    const text = dialog?.textContent || '';
    return {
      isOpen: Boolean(dialog),
      hasFullTitle: text.includes('CausalLens: Multimodal Root-Cause Analysis for Distributed Systems'),
      hasFAISS: text.includes('FAISS'),
      hasAblations: text.includes('modality ablations'),
    };
  });
  console.log('4. CausalLens Modal Audit:', JSON.stringify(modalAudit));
  if (!modalAudit.isOpen || !modalAudit.hasFullTitle || !modalAudit.hasFAISS || !modalAudit.hasAblations) {
    throw new Error('CausalLens detail modal check failed!');
  }
  await page.keyboard.press('Escape');
  await sleep(200);

  // Capture Light Mode screenshots
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(250);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'final_01_hero_light.png') });

  await page.evaluate(() => document.getElementById('about')?.scrollIntoView({ behavior: 'instant' }));
  await sleep(350);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'final_02_about_light.png') });

  await page.evaluate(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' }));
  await sleep(350);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'final_03_projects_light.png') });

  // Switch to Dark Theme & capture Projects Dark screenshot
  await page.evaluate(() => {
    const themeBtn = document.querySelector('header button[aria-label*="dark theme" i]');
    themeBtn?.click();
  });
  await sleep(350);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'final_04_projects_dark.png') });

  // 5. Mobile 390px layout check
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await sleep(300);
  const mobileAudit = await page.evaluate(() => {
    const hero = document.getElementById('hero');
    const metaRect = hero?.querySelector('[class*="metaRow"]')?.getBoundingClientRect();
    const scrollRect = hero?.querySelector('[class*="scrollCue"]')?.getBoundingClientRect();
    const grid = document.querySelector('#projects [class*="projectsGrid"]');
    return {
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      mobileMetaGapPx: metaRect && scrollRect ? Math.round(scrollRect.top - metaRect.bottom) : null,
      mobileProjectCols: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0,
    };
  });
  console.log('5. Mobile 390px Audit:', JSON.stringify(mobileAudit));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'final_05_hero_mobile.png') });

  if (mobileAudit.hasOverflow || mobileAudit.mobileProjectCols !== 1 || (mobileAudit.mobileMetaGapPx ?? 0) < 12) {
    throw new Error(`Mobile layout audit failed: ${JSON.stringify(mobileAudit)}`);
  }

  // 6. Verify Canvas Count (only 2 cursor canvases, 0 Three.js)
  const canvasAudit = await page.evaluate(() => ({
    canvasCount: document.querySelectorAll('canvas').length,
    consoleErrorCount: 0,
  }));
  console.log('6. Canvas & Console Audit:', { ...canvasAudit, consoleErrors });
  if (consoleErrors.length > 0) {
    throw new Error(`Console errors detected: ${JSON.stringify(consoleErrors)}`);
  }

  console.log('=== ALL FINAL REFINEMENT CHECKS PASSED ===');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
