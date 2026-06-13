const { Given, When, Then } = require("@cucumber/cucumber");
const { expect } = require("@playwright/test");

Given("I am on the login page", async function () {
  await this.page.goto("/");
});

When("I log in as {string} with password {string}", async function (username, password) {
  await this.page.fill("#user-name", username);
  await this.page.fill("#password", password);
  await this.page.click("#login-button");
});

Then("I should land on the inventory page", async function () {
  await expect(this.page).toHaveURL(/inventory\.html/);
});

Then("I should see an error containing {string}", async function (message) {
  await expect(this.page.locator('[data-test="error"]')).toContainText(message);
});
