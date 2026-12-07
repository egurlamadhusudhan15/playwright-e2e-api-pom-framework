const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.deliveryAddressBox = page.locator('#address_delivery');
    this.orderCommentInput = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.locator('a[href="/payment"]');

    // Payment form locators
    this.nameOnCardInput = page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('[data-qa="card-number"]');
    this.cvcInput = page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('[data-qa="pay-button"]');

    // Confirmation locators
    this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  async proceedToPayment(comment = 'Automated Chromium E2E order verification') {
    await this.orderCommentInput.fill(comment);
    await this.placeOrderLink.click();
  }

  async submitPayment({ name, number, cvc, month, year }) {
    await this.nameOnCardInput.fill(name);
    await this.cardNumberInput.fill(number);
    await this.cvcInput.fill(cvc);
    await this.expiryMonthInput.fill(month);
    await this.expiryYearInput.fill(year);
    await this.payAndConfirmButton.click();
  }
}

module.exports = { CheckoutPage };