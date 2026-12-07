const { test, expect } = require('../../fixtures/testFixtures');

test.describe('Authentication E2E Flows (Chromium POM)', () => {
  test('should log in with an API-provisioned user and log out cleanly', async ({
    loginPage,
    registeredUser,
  }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);

    await expect(loginPage.loggedInUserText).toContainText(registeredUser.name);
    await expect(loginPage.logoutLink).toBeVisible();

    await loginPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should display validation error for invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('invalid.user.99999@example.com', 'WrongPassword123');

    await expect(loginPage.loginErrorMessage).toBeVisible();
  });
});