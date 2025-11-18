const puppeteer = require("puppeteer");

describe("Geolocalizacion", () => {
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

  test("Cambio de la geolocalizacion", async () => {
    const context = browser.defaultBrowserContext();

    await context.overridePermissions(
      "https://www.coordenadas-gps.com/",
      ["geolocation"]
    ); // Da permiso a la pagina para usar la geolocalizacion

    await page.setGeolocation({ latitude: 90, longitude: 20 }); // Simula una geolocalizacion determinada
    await page.goto("https://www.coordenadas-gps.com/"); // Con esta pagina revisamos que la gfeolocalizacion haya cambiado
    await page.click("#wrap > div.container > div:nth-child(3) > div.col-md-4 > form:nth-child(2) > div:nth-child(4) > div > button");

    await new Promise((resolve) => setTimeout(resolve, 8000));

    await page.setGeolocation({ latitude: 90, longitude: 0 });
    await page.goto("https://www.coordenadas-gps.com/");
    await page.click("#wrap > div.container > div:nth-child(3) > div.col-md-4 > form:nth-child(2) > div:nth-child(4) > div > button");

    await new Promise((resolve) => setTimeout(resolve, 8000));
  }, 35000);
});
