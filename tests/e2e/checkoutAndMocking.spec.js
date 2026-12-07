const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Full E2E Checkout & Chromium Network Interception', () => {
  test('should complete end-to-end purchase journey from login to order confirmation', async ({
    loginPage,
    productsPage,
    cartPage,
    checkoutPage,
    registeredUser,
  }) => {
    // 1. Authenticate using API-provisioned account
    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);
    await expect(loginPage.loggedInUserText).toContainText(registeredUser.name);

    // 2. Add product and navigate to cart
    await productsPage.open();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCartFromModal();
    await expect(cartPage.cartRows).toHaveCount(1);

    // 3. Verify delivery address and place order
    await cartPage.proceedToCheckoutButton.click();
    await expect(checkoutPage.deliveryAddressBox).toContainText(registeredUser.city);
    await checkoutPage.proceedToPayment('E2E Chromium POM test order');

    // 4. Submit payment details and assert confirmation
    await checkoutPage.submitPayment({
      name: `${registeredUser.firstname}${registeredUser.lastname}`,
      number: '4111111111111111',
      cvc: '123',
      month: '12',
      year: '2029',
    });

    await expect(checkoutPage.orderPlacedHeading).toBeVisible();
    await checkoutPage.continueButton.click();
  });

  test('should intercept outgoing search request and verify query parameter', async ({
    page,
    productsPage,
  }) => {
    let interceptedSearchUrl = '';

    await page.route('**/products?search=*', async (route) => {
      interceptedSearchUrl = route.request().url();
      await route.continue();
    });

    await productsPage.open();
    await productsPage.searchProduct('Blue Top');

    expect(interceptedSearchUrl).toContain('search=Blue+Top');
    await expect(productsPage.searchedProductsHeading).toBeVisible();
  });

  test('should mock a 500 server error on product search to verify fault handling', async ({
    page,
    productsPage,
  }) => {
    await page.route('**/products?search=*', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'text/html',
        body: '<html><body><h1 data-testid="server-error">500 Internal Server Error</h1></body></html>',
      });
    });

    await productsPage.open();
    await productsPage.searchProduct('Jeans');

    await expect(page.getByTestId('server-error')).toHaveText('500 Internal Server Error');
  });
});