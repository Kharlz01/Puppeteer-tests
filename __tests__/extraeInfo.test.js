const puppeteer = require("puppeteer");

describe("Interactuando con la informacion", () => {
  let browser;
  let page;
  beforeEach(async () => {
    browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
    });

    page = await browser.newPage();
  });
  afterEach(async () => {
    await browser.close();
  });

  it("extraccion de informacion general de la pagina", async () => {
    // const browser = await puppeteer.launch({
    //   headless: false, // Muestra el navegador, con true corre en segundo plano
    //   defaultViewport: null, // Usa el tamaño completo de la pantalla
    // }); // Despliego el navegador para ver la acción con unas configuraciones

    // const page = await browser.newPage(); // abre una nueva pagina
    //
    await page.goto("https://platzi.com");

    // const titulo = await page.title() // Toma el titulo de la pagina
    // const url = await page.url() // Toma la URL de la pagina

    // // Muestra ambas en consola
    // console.log('Titulo: ',titulo);
    // console.log('URL: ',url);

    // await page.waitForSelector('body > main > div > section.HeroSection_HeroSection__sJMhH > h6 > a');

    // const nombreBoton = await page.$eval('body > main > div > section.HeroSection_HeroSection__sJMhH > h6 > a', (button) => button.textContent);
    // console.log('Nombre de Boton: ', nombreBoton);

    // const button = await page.waitForSelector('#schools-list > h2');
    // const texto = await page.evaluate((name) => name.textContent, button);
    // console.log('Texto: ', texto);

    // Contar los elementos

    const images = await page.$$eval("img", (imgs) => imgs.length);
    console.log("Total del imagenes: ", images);

    // await browser.close(); // cierra el navegador
  }, 120000);
});
