const puppeteer = require("puppeteer");

describe("Interactuando con elementos", () => {
  it("debería hacer acciones en las paginas de prueba", async () => {
    const browser = await puppeteer.launch({
      headless: false, // Muestra el navegador, con true corre en segundo plano
      defaultViewport: null, // Usa el tamaño completo de la pantalla
    }); // Despliego el navegador para ver la acción con unas configuraciones

    const page = await browser.newPage(); // abre una nueva pagina
    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
    
    page.on("dialog", async (dialog) => {
      await new Promise((resolve) => setTimeout(resolve, 1000)); 
      await dialog.accept(); // Acepta el diálogo
    });

    // await page.click('#authentication > span', { button: 'right', delay: 500 }); // click derecho en el botón

    await page.click("#authentication > button", { clickCount: 2, delay: 500 }); // doble click en el botón
    await new Promise((resolve) => setTimeout(resolve, 3000)); // espera 3 segundos para ver la página

    await page.goto("https://devexpress.github.io/testcafe/example/");

    await page.type('#developer-name', 'Carlos');

    await page.click('#remote-testing');

    await page.click('#tried-test-cafe');

    await page.select('#preferred-interface','JavaScript API');

    await page.type('#comments', 'Hola soy un comentario');

    await new Promise((resolve) => setTimeout(resolve, 3000));

    await page.click('#submit-button');

    await new Promise((resolve) => setTimeout(resolve, 3000));

    await browser.close(); // cierra el navegador
  }, 35000);
});
