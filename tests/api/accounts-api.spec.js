
import { test, expect } from '@playwright/test';

test.describe('ParaBank Accounts API', () => {
  test('should return customer account details', async ({ request }) => {
    const response = await request.get(
      'services/bank/customers/12212/accounts'
    );

    expect(response.ok()).toBeTruthy();

    const responseBody = await response.text();

    // Verify XML response
    expect(responseBody).toContain('<accounts>');
    expect(responseBody).toContain('</accounts>');

    // Verify customer account information
    expect(responseBody).toContain('<customerId>12212</customerId>');
    expect(responseBody).toContain('<id>');
    expect(responseBody).toContain('<type>');
    expect(responseBody).toContain('<balance>');
  });

  test('should return balance details for an individual account', async ({ request }) => {
    const response = await request.get(
      'services/bank/accounts/13344'
    );

    expect(response.ok()).toBeTruthy();

    const responseBody = await response.text();

    expect(responseBody).toContain('<id>13344</id>');

    const balanceMatch = responseBody.match(
      /<balance>(.*?)<\/balance>/
    );

    expect(balanceMatch).not.toBeNull();
    expect(Number.isFinite(Number(balanceMatch[1]))).toBeTruthy();
  });
});
