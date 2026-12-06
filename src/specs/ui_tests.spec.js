const HomePage = require("../pageobjects/home.page.js");
const CareersPage = require("../pageobjects/careers.page.js");

describe("first e2e test suite", () => {
  beforeEach(async () => {
    await HomePage.open();
  });

  it("should open www.epam.com", async () => {
    const expectedTitle =
      "EPAM | Software Engineering & Product Development Services";

    await expect(browser).toHaveTitle(expectedTitle);
  });

  it("should open burger menu", async () => {
    await HomePage.openBurgerMenu();

    await expect(HomePage.burgerMenuContent).toBeDisplayed();
  });

  it("should navigate to Services page", async () => {
    await HomePage.goToServices();

    await expect(browser).toHaveTitle("Services | EPAM");
  });

  it("should navigate to careers page", async () => {
    await HomePage.goToCareersSection();
    await CareersPage.clickCareerButton();

    await expect(browser).toHaveTitle(
      "Discover Exciting Job Opportunities | EPAM Careers",
    );
  });

  it("should display search panel", async () => {
    await HomePage.openSearch();

    await expect(HomePage.searchPanel).toBeDisplayed();
  });
});
