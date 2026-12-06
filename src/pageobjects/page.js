const { browser } = require("@wdio/globals");

class Page {
  async open(path = "/") {
    await browser.url(path);
  }

  async getTitle() {
    return browser.getTitle();
  }
}

module.exports = Page;