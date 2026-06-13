const { Before, After, setDefaultTimeout } = require("@cucumber/cucumber");

// Browser launch + first navigation can be slow; give scenarios room.
setDefaultTimeout(60 * 1000);

Before(async function () {
  await this.openBrowser();
});

After(async function () {
  await this.closeBrowser();
});
