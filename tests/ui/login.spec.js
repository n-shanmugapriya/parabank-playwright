
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';

test.describe('ParaBank Login', () => {
  test('should display the login page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

test('should log in successfully with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('john', 'demo');

  await expect(page.getByRole('heading', {
    name: 'Accounts Overview'
  })).toBeVisible();

  await expect(page.getByRole('link', {
    name: 'Log Out'
  })).toBeVisible();
});
});

