const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('.check_out');
    this.emptyCartNotice = page.locator('#empty_cart');
  }

  async open() {
    await this.goto('/view_cart');
  }

  async getCartItemCount() {
    return await this.cartRows.count();
  }

  async removeItemByIndex(index = 0) {
    await this.cartRows.nth(index).locator('.cart_quantity_delete').click();
  }
}

module.exports = { CartPage };