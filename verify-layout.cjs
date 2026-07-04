const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const outDir = '/Users/m4jf/clawd/reports/tasteskill-codex-app-2026-07-04/screenshots';
  const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const results = [];
  for (const cfg of [
    { name: 'desktop-final', width: 1440, height: 1200 },
    { name: 'mobile-final', width: 390, height: 1200 },
    { name: 'wide-final', width: 1728, height: 1400 },
  ]) {
    const page = await browser.newPage({ viewport: { width: cfg.width, height: cfg.height }, deviceScaleFactor: 1 });
    await page.goto('http://127.0.0.1:4179/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outDir, `${cfg.name}.png`), fullPage: false });
    const metrics = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      heroImageComplete: !!document.querySelector('.hero-media img')?.complete,
      heroImageNaturalWidth: document.querySelector('.hero-media img')?.naturalWidth || 0,
      title: document.title,
    }));
    results.push({ ...cfg, ...metrics, horizontalOverflow: metrics.scrollWidth > metrics.innerWidth + 2 });
    await page.close();
  }
  await browser.close();
  console.log(JSON.stringify(results, null, 2));
  if (results.some(r => r.horizontalOverflow || !r.heroImageComplete || r.heroImageNaturalWidth < 100)) process.exit(1);
})();
