module.exports = {
  click: async function (page, selector, opts = {}) {
    try {
      await page.waitForSelector(selector);
      await page.click(selector, opts);
    } catch (e) {
      throw new Error(`Error al dar click en el selector: ${selector}`);
    }
  },
  doubleClick: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      await page.click(selector, { clickCount: 2 });
    } catch (e) {
      throw new Error(`Error al dar click en el selector: ${selector}`);
    }
  },
  getText: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      return await page.$eval(selector);
    } catch (e) {
      throw new Error(`Error al obtener texto en el selector: ${selector}`);
    }
  },
  type: async function (page, selector, opts = {}) {
    try {
      await page.waitForSelector(selector);
      await page.type(selector, opts);
    } catch (e) {
      throw new Error(`Error al escribir en el selector: ${selector}`);
    }
  },
  getCount: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      return await page.$$eval(selector, (elements) => elements.length);
    } catch (e) {
      throw new Error(`Error al obtener elementos en el selector: ${selector}`);
    }
  },
};
