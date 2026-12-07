class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.homeLink = page.getByRole('link', { name: /Home/i });
    this.productsLink = page.getByRole('link', { name: /Products/i });
    this.cartLink = page.getByRole('link', { name: /Cart/i });
    this.signupLoginLink = page.getByRole('link', { name: /Signup \/ Login/i });
    this.logoutLink = page.getByRole('link', { name: /Logout/i });
    this.deleteAccountLink = page.getByRole('link', { name: /Delete Account/i });
    this.loggedInUserText = page.locator('a', { hasText: 'Logged in as' });
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async navigateToLogin() {
    await this.signupLoginLink.click();
  }

  async navigateToProducts() {
    await this.productsLink.click();
  }

  async navigateToCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.logoutLink.click();
  }
}

module.exports = { BasePage };