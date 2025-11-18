const puppeteer = require("puppeteer");

describe("Interactuando con las esperas", () => {
  // jest.setTimeout(10000); Otra forma de establecer un timeout de la prueba
  it("mostrar los diferentes tipos de espera", async () => {
    const browser = await puppeteer.launch({
      headless: false, // Muestra el navegador, con true corre en segundo plano
      defaultViewport: null, // Usa el tamaño completo de la pantalla
      slowMo: 500,
    }); // Despliego el navegador para ver la acción con unas configuraciones

    const page = await browser.newPage(); // abre una nueva pagina
    // Define los tiempos de espera entre navegacion (Tienen tiempos por defecto pero se pueden establecer)
    // page.setDefaultTimeout(10000);
    // page.setDefaultNavigationTimeout(10000);
    // Re direccion con delay, espera a que cargue elementos secundarios (Ej: Logo pagina header)
    await page.goto("https://www.google.com.co", { waitUntil: "networkidle2" });

    await new Promise((r) => setTimeout(r, 3000)); // Delay con resolve y un tiempo de espera en ms

    // Espera un elemento en especifico de la pagina mendiante selector CSS
    await page.waitForSelector(
      "body > div.L3eUgb > div.o3j99.LLD4me.yr19Zb.LS8OJ > div > svg"
    );

    // Espera por un XPath (Deprecated)

    // Navega a nueva pagina de pruebas QA
    await page.goto("https://demoqa.com/modal-dialogs", {
      waitUntil: "networkidle0",
    });
    await page.waitForSelector("#showSmallModal", { visible: true }); // Comprueba que sea visible
    await page.click("#showSmallModal");

    // await page.waitForSelector('#showSmallModal', {visible: true});
    // await page.waitForSelector('#showSmallModal', {hidden: true}); // Comprueba que es un elemento oculto

    await page.waitForFunction(
      () =>
        document.querySelector("#example-modal-sizes-title-sm").innerText ==
        "Small Modal"
    );

    // // Ejemplo para observar el defaultViewport
    // const observaResize = page.waitForFunction('window.innerWidth < 100')
    // await page.setViewport({width: 50, height:50 });

    // await observaResize

    await page.click("#closeSmallModal");
    await page.waitForFunction(
      () => !document.querySelector("#example-modal-sizes-title-sm")
    );

    await browser.close(); // cierra el navegador
  }, 120000);
});
