const Page = require("./page");

class CareersPage extends Page {
  get careerButton() {
    return $("div.pinned-button a");
  }

  async clickCareerButton() {
    await this.careerButton.click();
  }
}

module.exports = new CareersPage();