
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { AccountsPage } from '../../pages/AccountsPage.js';

test.describe('ParaBank Account Management', () => {
  test('should open a new savings account', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const accountsPage = new AccountsPage(page);

    // Login
    await loginPage.goto();
    await loginPage.login('john', 'demo');

    // Open a new savings account
    await accountsPage.goto();
    await accountsPage.openNewAccount('SAVINGS')

    // Verify account creation
    await expect(
      page.getByRole('heading', { name: 'Account Opened!' })
    ).toBeVisible();

    await expect(page.locator('#newAccountId')).toBeVisible();
  });
});
