const puppeteer = require("puppeteer");

describe("Capturas de pantalla", () => {
  let browser;
  let page;
  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
      args: ["--start-maximized"], // Inicia el navegador maximizado
    });

    page = await browser.newPage();
    await page.goto("https://www.google.com");
  }, 10000);

  afterAll(async () => {
    await browser.close();
  });

  test("Captura de pantalla completa", async () => {
    await page.screenshot({
      path: "./captura.png",
      fullpage: true,
    });

    // await new Promise((resolve) => setTimeout(resolve, 3000));
  }, 350000);

  test("Captura de pantalla en un area seleccionada", async () => {
    await page.screenshot({
      path: "./captura.png",
      clip: {
        x: 0,
        y: 0,
        width: 800,
        height: 800,
      },
    });

    // await new Promise((resolve) => setTimeout(resolve, 3000));
  }, 350000);

  test("Captura de pantalla sin fondo", async () => {
    await page.evaluate(() => (document.body.style.background = "transparent"));

    await page.screenshot({
      path: "./captura.png",
      omitBackground: true,
    });

    // await new Promise((resolve) => setTimeout(resolve, 3000));
  }, 350000);

  test("Captura de pantalla a un elemento", async () => {

    const element = await page.waitForSelector('body > div.L3eUgb > div.o3j99.LLD4me.LS8OJ > div > div:nth-child(3)')

    await element.screenshot({
      path: "./captura.png",
    });

    // await new Promise((resolve) => setTimeout(resolve, 3000));
  }, 350000);
});
