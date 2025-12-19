import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { ProductsPage } from '../page-objects/ProductsPage';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('Valid login scenario - should redirect to products page', async ({ page }) => {
    // Arrange
    const validUsername = 'standard_user';
    const validPassword = 'secret_sauce';
    const expectedUrl = /.*\/inventory\.html/;

    // Act
    await loginPage.login(validUsername, validPassword);

    // Assert
    // Check URL changed
    await expect(page).toHaveURL(expectedUrl);
    
    // Make sure products page actually loaded
    const productsPage = new ProductsPage(page);
    await expect(productsPage.inventoryContainer).toBeVisible();
  });

  test('Invalid login scenario - should display error message', async ({ page }) => {
    // Arrange
    const invalidUsername = 'invalid_user';
    const invalidPassword = 'wrong_password';
    const expectedErrorMessage = 'Username and password do not match any user in this service';

    // Act
    await loginPage.login(invalidUsername, invalidPassword);

    // Assert
    // Error should show up
    await expect(loginPage.errorMessage).toBeVisible();
    
    // Check error message text
    const errorMessageText = await loginPage.getErrorMessage();
    expect(errorMessageText).toContain(expectedErrorMessage);
    
    // Should still be on login page (no redirect)
    await expect(page).toHaveURL(/.*\/$/);
  });
});




