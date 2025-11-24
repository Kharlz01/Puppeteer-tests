const puppeteer = require("puppeteer");
const { AxePuppeteer } = require("@axe-core/puppeteer");
const fs = require("fs");

describe("Herramientas de performance", () => {
  let browser;
  let page;
  beforeAll(async () => {
    browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
    });

    page = await browser.newPage();
    // await page.goto("https://platzi.com");
  }, 10000);

  afterAll(async () => {
    await browser.close();
  });

  test("Medir el performance de las pruebas", async () => {
    await page.goto("https://platzi.com");
    await page.waitForSelector("img");
    const metrics = await page.metrics();
    console.log(metrics);
  }, 35000);

  test("Medir el performance de la pagina", async () => {
    await page.goto("https://platzi.com");
    await page.waitForSelector("img");
    const metrics2 = await page.evaluate(() =>
      JSON.stringify(window.performance)
    );
    console.log(metrics2);
  }, 35000);

  test("Medir el performance del page load", async () => {
    await page.tracing.start({ path: "profile.json" });
    await page.goto("https://google.com");
    await page.tracing.stop();
  }, 35000);

  // Version de prueba, fallando en nuevas versiones
  test("Medir el performance del page load con screenshots y extrayendolos", async () => {
    await page.tracing.start({ path: "profile.json" });
    await page.goto("https://google.com");
    await page.tracing.stop();
    const tracing = JSON.parse(fs.readFileSync("./profile.json", "utf8"));
    const screenshots = tracing.traceEvents.filter(
      (x) =>
        x.cat === "disabled-by-default-devtools.screenshot" &&
        x.name === "Screenshot" &&
        typeof x.args !== "undefined" &&
        typeof x.args.snapshot !== "undefined"
    );

    screenshots.forEach(function (snap, index) {
      fs.writeFile(
        `trace-screenshot-${index}.png`,
        snap.args.snapshot,
        "base64",
        function (err) {
          if (err) {
            console.log("No pude crear el archivo: ", err);
          }
        }
      );
    });
  }, 35000);

  test("Medir First-Paint y el First-Contentful-Paint", async () => {
    await page.evaluateOnNewDocument(() => {
      window.fp_fcp = {};

      new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (entry.name === "first-paint") {
            window.fp_fcp.fp = entry.startTime;
          }
          if (entry.name === "first-contentful-paint") {
            window.fp_fcp.fcp = entry.startTime;
          }
        }
      }).observe({ type: "paint", buffered: true });
    });

    await page.goto("https://platzi.com", { waitUntil: "load" });

    const paintData = await page.evaluate(() => window.fp_fcp);

    console.log("FP:", paintData.fp);
    console.log("FCP:", paintData.fcp);
  }, 35000);

  test("Medir FPS (frames por segundo)", async () => {
    // Inyectar medición ANTES de que cargue la página
    await page.evaluateOnNewDocument(() => {
      window.__fpsMetrics = {
        lastFrameTime: performance.now(),
        frames: 0,
        fps: 0,
      };

      function measureFPS(now) {
        window.__fpsMetrics.frames++;

        const delta = now - window.__fpsMetrics.lastFrameTime;
        if (delta >= 1000) {
          window.__fpsMetrics.fps = window.__fpsMetrics.frames;
          window.__fpsMetrics.frames = 0;
          window.__fpsMetrics.lastFrameTime = now;
        }

        requestAnimationFrame(measureFPS);
      }

      requestAnimationFrame(measureFPS);
    });

    // Cargar la página
    await page.goto("https://platzi.com", { waitUntil: "load" });

    // Esperar unos segundos para obtener datos suficientes
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Recuperar el FPS
    const fps = await page.evaluate(() => window.__fpsMetrics.fps);

    console.log("FPS medidos:", fps);
  }, 35000);

});
