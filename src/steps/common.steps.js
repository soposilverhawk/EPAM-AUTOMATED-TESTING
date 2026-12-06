const { Given, Then } = require("@wdio/cucumber-framework");
const { browser, expect } = require("@wdio/globals");
const HomePage = require("../pageobjects/home.page");

Given("I am on the EPAM home page", async () => {
  await HomePage.open();
});

Then("the page title should be {string}", async (expectedTitle) => {
  await expect(browser).toHaveTitle(expectedTitle);
});