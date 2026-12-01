const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
  for (const theme of ['light','dark']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
    await ctx.addInitScript((t) => localStorage.setItem('app_theme', t), theme);
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:4173/#/pages/activity/draw', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `/workspace/shenlong-clone/docs/compare/draw_pedestal_${theme}.png` });
    console.log(theme, 'title=', await page.title());
    await ctx.close();
  }
  await browser.close();
})();
