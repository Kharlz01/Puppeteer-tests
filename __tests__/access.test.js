const puppeteer = require("puppeteer");
const { AxePuppeteer } = require("@axe-core/puppeteer");

describe("Herramientas de accesibilidad", () => {
  let browser;
  let page;
  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
    });

    page = await browser.newPage();
    await page.goto("https://platzi.com");
  }, 10000);

  afterAll(async () => {
    await browser.close();
  });

  test("Accesibilidad", async () => {
    await page.waitForSelector("img");
    const snapshot = await page.accessibility.snapshot();
    console.log(snapshot);

    await new Promise((resolve) => setTimeout(resolve, 8000));
  }, 35000);

  test("Accesibilidad con axe", async () => {

    await page.setBypassCSP(true);
    await page.waitForSelector("img");

    const results = await new AxePuppeteer(page).analyze();
    console.log(results.violations);

    await new Promise((resolve) => setTimeout(resolve, 8000));
  }, 35000);
});
