import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle0' });

  console.log("Clicking login as student...");
  await page.click('button:nth-of-type(1)');
  
  // Wait for the dashboard to render (it has a h1 with "Welcome back")
  try {
    await page.waitForFunction(() => document.body.innerText.includes("Welcome back"), { timeout: 3000 });
  } catch(e) {
    console.log("Timeout waiting for dashboard text");
  }
  
  // Wait a bit more for rendering
  await new Promise(r => setTimeout(r, 1000));
  
  // Get text of the dashboard
  const text = await page.evaluate(() => document.body.innerText);
  console.log("--- DASHBOARD TEXT ---");
  console.log(text.substring(0, 500)); // Print first 500 chars
  const html = await page.evaluate(() => document.getElementById('root')?.innerHTML);
  console.log("--- ROOT HTML ---");
  console.log(html);

  // Check for console errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('BROWSER ERROR:', msg.text());
    }
  });
  
  await browser.close();
})();
