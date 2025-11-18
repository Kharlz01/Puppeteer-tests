const puppeteer = require('puppeteer');

describe('Mi primer test con Puppeteer', () => {
    it('debería abrir y cerrar el navegador', async () => {
        const browser = await puppeteer.launch({ 
            headless: false, // Muestra el navegador, con true corre en segundo plano
            slowMo: 0,  // Reduce la velocidad de las acciones para verlas mejor
            devtools: false,  // Abre las herramientas de desarrollo al iniciar
            defaultViewport: null, // Usa el tamaño completo de la pantalla
            // defaultViewport:{ width: 1280, height: 800 }, // Define el tamaño de la ventana
            // args: ['--start-maximized'], // Inicia el navegador maximizado
        }); // Despliego el navegador para ver la acción con unas configuraciones

        const page = await browser.newPage(); // abre una nueva pagina
        await page.goto('https://www.google.com'); // navega a google
        // await new Promise(resolve => setTimeout(resolve, 1000)); // espera 2 segundos para ver la página

        await page.waitForSelector('img'); // espera a que el selector esté disponible
        await page.reload(); // recarga la página
        await new Promise(resolve => setTimeout(resolve, 2000)); // espera 2 segundos para ver la página recargada

        await page.goto('https://www.github.com'); // navega a github
        await new Promise(resolve => setTimeout(resolve, 2000)); // espera 2 segundos para ver la página

        await page.goBack(); // vuelve a la página anterior (google)
        await new Promise(resolve => setTimeout(resolve, 2000)); // espera 2 segundos para ver la página

        await page.goForward(); // avanza a la página siguiente (Github)

        const page2 = await browser.newPage(); // abre una nueva pestaña
        await page2.goto('https://www.stackoverflow.com'); // navega a stackoverflow
        await new Promise(resolve => setTimeout(resolve, 2000)); // espera 2 segundos para ver la página

        await page.bringToFront(); // trae la primera pestaña al frente
        await new Promise(resolve => setTimeout(resolve, 2000)); // espera 2 segundos para ver la página

        await browser.close(); // cierra el navegador
    }, 35000);
});