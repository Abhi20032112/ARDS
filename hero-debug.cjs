const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  console.log(await page.evaluate(() => {
    const read = element => ({ name: element.className || element.tagName, client: element.clientHeight, scroll: element.scrollHeight, height: element.getBoundingClientRect().height, top: element.getBoundingClientRect().top, bottom: element.getBoundingClientRect().bottom });
    const board = document.querySelector('.live-board');
    const body = document.querySelector('.board-body');
    const main = document.querySelector('.board-body main');
    return { board: read(board), body: read(body), main: read(main), mainChildren: [...main.children].map(read) };
  }));
  await browser.close();
})();
