const { setWorldConstructor, World } = require("@cucumber/cucumber");
const { chromium } = require("playwright");

// Custom World: each scenario gets its own browser, context, and page.
class PlaywrightWorld extends World {
  async openBrowser() {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext({
      baseURL: process.env.BASE_URL || "https://www.saucedemo.com",
    });
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(PlaywrightWorld);
