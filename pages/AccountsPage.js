
export class AccountsPage {
  constructor(page) {
    this.page = page;

    this.accountTypeDropdown = page.locator('#type');
    this.fromAccountDropdown = page.locator('#fromAccountId');
    this.openAccountButton = page.getByRole('button', {
      name: /open new account/i
    });
  }

 async goto() {
  await this.page.goto('openaccount.htm', {
    waitUntil: 'domcontentloaded'
  });
}

  
async openNewAccount(accountType) {
  await this.accountTypeDropdown.selectOption({
    label: accountType
  });

  await this.fromAccountDropdown.selectOption({
    index: 0
  });

  await this.openAccountButton.click();
}
}
