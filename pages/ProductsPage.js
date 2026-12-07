const { BasePage } = require('./BasePage');

class ProductsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    super(page);
    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.features_items .product-image-wrapper');
    this.productTitles = page.locator('.features_items .productinfo p');
    this.cartModal = page.locator('#cartModal');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartModalLink = page.locator('#cartModal a[href="/view_cart"]');
  }

  async open() {
    await this.goto('/products');
  }

  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async addProductToCartByIndex(index = 0) {
    const card = this.productCards.nth(index);
    await card.scrollIntoViewIfNeeded();
    await card.locator('.productinfo a.add-to-cart').click();
    await this.cartModal.waitFor({ state: 'visible' });
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async viewCartFromModal() {
    await this.viewCartModalLink.click();
  }
}

module.exports = { ProductsPage };