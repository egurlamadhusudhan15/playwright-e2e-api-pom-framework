const { test, expect } = require('../../fixtures/testFixtures');
const productData = require('../../test-data/products.json');

test.describe('Product Catalog & Cart E2E Flows (Chromium POM)', () => {
  test('should search for a product by keyword and display matching results', async ({
    productsPage,
  }) => {
    await productsPage.open();
    await expect(productsPage.allProductsHeading).toBeVisible();

    await productsPage.searchProduct(productData.validSearch.keyword);

    await expect(productsPage.searchedProductsHeading).toBeVisible();
    await expect(productsPage.productTitles.first()).toContainText(
      productData.validSearch.expectedTitle
    );
  });

  test('should add a product to the cart and remove it', async ({
    productsPage,
    cartPage,
  }) => {
    await productsPage.open();
    await productsPage.addProductToCartByIndex(0);
    await productsPage.viewCartFromModal();

    await expect(cartPage.cartRows).toHaveCount(1);

    await cartPage.removeItemByIndex(0);
    await expect(cartPage.cartRows).toHaveCount(0);
  });
});