const { When, Then } = require("@wdio/cucumber-framework");
const { expect } = require("@wdio/globals");
const HomePage = require("../pageobjects/home.page");
const CareersPage = require("../pageobjects/careers.page");

When("I open the burger menu", async () => {
  await HomePage.openBurgerMenu();
});

Then("the burger menu content should be displayed", async () => {
  await expect(HomePage.burgerMenuContent).toBeDisplayed();
});

When("I open the search", async () => {
  await HomePage.openSearch();
});

Then("the search panel should be displayed", async () => {
  await expect(HomePage.searchPanel).toBeDisplayed();
});

When("I click the {string} top navigation link", async (href) => {
  await HomePage.clickTopNavLink(href);
});

When("I click the career button", async () => {
  await CareersPage.clickCareerButton();
});