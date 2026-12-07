const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { ApiHelper } = require('../utils/apiHelper');

const test = base.test.extend({
  apiHelper: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  // Provisions a fresh user via REST API before the test and deletes it after
  registeredUser: async ({ apiHelper }, use) => {
    const user = apiHelper.buildUniqueUserPayload();
    const created = await apiHelper.createUserAccount(user);
    if (created.body.responseCode !== 201) {
      throw new Error(`Failed to seed test user via API: ${JSON.stringify(created.body)}`);
    }

    await use(user);

    // Guaranteed cleanup even if UI assertions fail
    await apiHelper.deleteUserAccount(user.email, user.password);
  },
});

module.exports = {
  test,
  expect: base.expect,
};