const puppeteer = require("puppeteer");

const { toMatchImageSnapshot } = require("jest-image-snapshot");

expect.extend({ toMatchImageSnapshot });

describe("Visual test", () => {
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

  test("Snapshot de toda la pagina", async () => {
    await page.waitForSelector("img");

    const screenshot = await page.screenshot();

    expect(screenshot).toMatchImageSnapshot({
      failureThreshold: 0.05,
      failureThresholdType: "percent",
    });
  }, 350000);

  test("Snapshot de un celular", async () => {
    const { KnownDevices } = require("puppeteer");

    const tablet = KnownDevices["iPad Pro"];

    await page.emulate(tablet);
    await page.waitForSelector("img");

    const screenshot = await page.screenshot();

    expect(screenshot).toMatchImageSnapshot({
      failureThreshold: 0.05,
      failureThresholdType: "percent",
    });
  }, 350000);

  test("Remover imagen", async () => {

    await page.waitForSelector("img");

    await page.evaluate(() => (document.querySelectorAll("img") || []).forEach((i) => i.remove()));

    const screenshot = await page.screenshot();

    expect(screenshot).toMatchImageSnapshot({
      failureThreshold: 0.05,
      failureThresholdType: "percent",
    });
  }, 350000);
});
