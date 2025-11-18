const puppeteer = require("puppeteer");

describe("Prueba temporal en Firefox", () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
      product: "firefox",
      executablePath: "C:\\Users\\carlos.agudelo\\.cache\\puppeteer\\firefox\\win64-stable_144.0\\core\\firefox.exe",
      protocol: 'webDriverBiDi'
    });

    page = await browser.newPage();
  }, 30000);

  afterAll(async () => {
    // await browser.close();
  });

  test("Abrir página y verificar navegador", async () => {
    await page.goto("https://www.whatismybrowser.com/");
    await new Promise((resolve) => setTimeout(resolve, 8000));
  }, 60000);
});
