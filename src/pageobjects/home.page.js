const Page = require("./page");

class HomePage extends Page {
  get burgerMenuButton() {
    return $(".hamburger-menu__button");
  }

  get burgerMenuContent() {
    return $(".os-content");
  }

  get searchButton() {
    return $(".header-search__button");
  }

  get searchPanel() {
    return $(".header-search__panel");
  }

  async open() {
    await super.open("/");
  }

  async openBurgerMenu() {
    await this.burgerMenuButton.click();
  }

  async clickTopNavLink(href) {
    await $(`.top-navigation__item-link[href*="${href}"]`).click();
  }

  async goToServices() {
    await this.clickTopNavLink("/services");
  }

  async goToCareersSection() {
    await this.clickTopNavLink("/careers");
  }

  async openSearch() {
    await this.searchButton.click();
  }
}

module.exports = new HomePage();
