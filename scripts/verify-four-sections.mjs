import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\adity\\.gemini\\antigravity\\brain\\d03efbcd-0569-4f14-a158-7caf8699dce4';
const URL = 'http://localhost:5173/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  console.log('=== VERIFYING FOUR REFINED SECTIONS ===');
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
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
  await page.waitForSelector('#experience', { timeout: 10000 });
  await sleep(500);

  // 1. Experience & Verified Evidence Audit + Lightbox Test
  await page.evaluate(() => document.getElementById('experience')?.scrollIntoView({ behavior: 'instant' }));
  await sleep(350);
  const expAudit = await page.evaluate(() => {
    const sec = document.getElementById('experience');
    const cards = Array.from(sec?.querySelectorAll('article') || []);
    const grid = sec?.querySelector('[class*="experienceGrid"]');
    const evidenceBtns = Array.from(sec?.querySelectorAll('button[aria-label*="Preview"]') || []).map((b) =>
      b.getAttribute('aria-label')
    );
    return {
      cardCount: cards.length,
      gridCols: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0,
      evidenceCount: evidenceBtns.length,
      evidenceBtns,
    };
  });
  console.log('1. Experience Audit:', JSON.stringify(expAudit, null, 2));
  if (expAudit.cardCount !== 2 || expAudit.gridCols !== 2 || expAudit.evidenceCount !== 5) {
    throw new Error('Experience audit failed!');
  }
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sec_01_experience_light.png') });

  // Test clicking first evidence preview button opens lightbox
  await page.evaluate(() => {
    document.querySelector('#experience button[aria-label*="Preview"]')?.click();
  });
  await sleep(250);
  const lightboxOpen = await page.evaluate(() => Boolean(document.querySelector('[role="dialog"]')));
  console.log('   Evidence Lightbox opened:', lightboxOpen);
  if (!lightboxOpen) throw new Error('Evidence lightbox did not open!');
  await page.keyboard.press('Escape');
  await sleep(200);

  // 2. Competitive Programming Rigor Audit
  await page.evaluate(() => {
    document.querySelector('[aria-label="Competitive Programming Rigor"]')?.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await sleep(350);
  const dsaAudit = await page.evaluate(() => {
    const card = document.querySelector('[aria-label="Competitive Programming Rigor"]');
    const text = card?.textContent || '';
    const link = card?.querySelector('a')?.getAttribute('href');
    return {
      has400Plus: text.includes('400+'),
      hasHeadline: text.includes('400+ DSA problems solved across LeetCode, HackerRank, Codeforces, and other coding platforms.'),
      hasLeetCode: text.includes('LeetCode'),
      hasHackerRank: text.includes('HackerRank'),
      hasCodeforces: text.includes('Codeforces'),
      link,
      height: Math.round(card?.getBoundingClientRect().height || 0),
    };
  });
  console.log('2. Competitive Programming Rigor Audit:', JSON.stringify(dsaAudit, null, 2));
  if (!dsaAudit.has400Plus || !dsaAudit.hasHeadline || dsaAudit.link !== 'https://leetcode.com/u/aadi__bhadauria/') {
    throw new Error('DSA Rigor card audit failed!');
  }
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sec_02_dsa_light.png') });

  // 3. Academic History & Computational Foundations Audit
  await page.evaluate(() => document.getElementById('education')?.scrollIntoView({ behavior: 'instant' }));
  await sleep(350);
  const eduAudit = await page.evaluate(() => {
    const sec = document.getElementById('education');
    const eduCards = Array.from(sec?.querySelectorAll('article') || []);
    const foundationCards = Array.from(sec?.querySelectorAll('[class*="foundationCard"]') || []);
    const eduGrid = sec?.querySelector('[class*="educationGrid"]');
    return {
      eduCardCount: eduCards.length,
      eduCols: eduGrid ? getComputedStyle(eduGrid).gridTemplateColumns.split(' ').length : 0,
      foundationGroupCount: foundationCards.length,
      sectionHeight: Math.round(sec?.getBoundingClientRect().height || 0),
    };
  });
  console.log('3. Education & Foundations Audit:', JSON.stringify(eduAudit, null, 2));
  if (eduAudit.eduCardCount !== 3 || eduAudit.eduCols !== 3 || eduAudit.foundationGroupCount !== 3) {
    throw new Error('Education & Foundations audit failed!');
  }
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sec_03_education_light.png') });

  // 4. Activities (Competitive Sprints, Engineering Labs) Audit + Expand Toggle
  await page.evaluate(() => document.getElementById('activities')?.scrollIntoView({ behavior: 'instant' }));
  await sleep(350);
  const actAudit = await page.evaluate(() => {
    const sec = document.getElementById('activities');
    const cards = Array.from(sec?.querySelectorAll('article') || []);
    const grid = sec?.querySelector('[class*="activitiesGrid"]');
    return {
      cardCount: cards.length,
      gridCols: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0,
    };
  });
  // Test expanding first card's highlights
  await page.evaluate(() => {
    document.querySelector('#activities button[aria-expanded]')?.click();
  });
  await sleep(200);
  const expandedCount = await page.evaluate(() =>
    document.querySelectorAll('#activities [class*="highlightsList"]').length
  );
  console.log('4. Activities Audit:', JSON.stringify({ ...actAudit, expandedCount }));
  if (actAudit.cardCount !== 4 || actAudit.gridCols !== 2 || expandedCount !== 1) {
    throw new Error('Activities audit failed!');
  }
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sec_04_activities_light.png') });

  // Dark Mode check on Education & Experience
  await page.evaluate(() => {
    document.querySelector('header button[aria-label*="dark theme" i]')?.click();
    document.getElementById('education')?.scrollIntoView({ behavior: 'instant' });
  });
  await sleep(350);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'sec_05_education_dark.png') });

  // Tablet (768px) & Mobile (390px) overflow checks
  for (const vp of [
    { width: 768, height: 1024, label: 'tablet' },
    { width: 390, height: 844, label: 'mobile' },
  ]) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await sleep(200);
    const overflow = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));
    console.log(`5. Responsive (${vp.label} ${vp.width}px):`, JSON.stringify(overflow));
    if (overflow.hasOverflow) throw new Error(`Horizontal overflow on ${vp.label}!`);
  }

  console.log('Console Errors:', consoleErrors);
  if (consoleErrors.length > 0) throw new Error(`Console errors: ${JSON.stringify(consoleErrors)}`);

  console.log('=== ALL FOUR REFINED SECTIONS VERIFIED ===');
  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
