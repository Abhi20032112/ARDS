const { chromium } = require('playwright');

const sizes = [[1280, 720], [1280, 800], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [768, 1024], [390, 844]];

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  });

  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(700);
    const result = await page.evaluate(() => {
      const hero = document.querySelector('.cinematic-hero');
      const scene = document.querySelector('.desktop-cinema-scene');
      const mobile = document.querySelector('.mobile-command-card');
      const board = document.querySelector('.live-board');
      const visible = element => element && getComputedStyle(element).display !== 'none';
      const inHero = element => {
        if (!visible(element)) return true;
        const bounds = element.getBoundingClientRect();
        const heroBounds = hero.getBoundingClientRect();
        return bounds.left >= heroBounds.left - .5 && bounds.right <= heroBounds.right + .5 && bounds.top >= heroBounds.top - .5 && bounds.bottom <= heroBounds.bottom + .5;
      };
      return {
        horizontalOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        heroHeight: Math.round(hero.getBoundingClientRect().height),
        sceneVisible: visible(scene),
        mobileCardVisible: visible(mobile),
        cardsInHero: [...document.querySelectorAll('.orbit-card')].every(inHero),
        boardInHero: inHero(board),
        boardInternalOverflow: board ? Math.round(board.scrollHeight - board.clientHeight) : null,
      };
    });
    console.log(`${width}x${height} ${JSON.stringify(result)}`);
    await page.close();
  }
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
