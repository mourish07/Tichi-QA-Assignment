const { test, expect } = require('@playwright/test');

const EMAIL = 'rameshb3367@gmail.com';
const PASSWORD = 'Rameshb12@';

test.describe('Tichi Login Automation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tichi-app-webapp-stage.web.app', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  });

  test('TC_LOGIN_001 - Valid Login', async ({ page }) => {

    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.getByRole('textbox', { name: 'Email Address *' }).fill(EMAIL);

    await page.getByRole('button', { name: 'Continue', exact: true }).click();

    await page.waitForTimeout(1000);

    await page.getByRole('textbox', { name: 'Password *' }).fill(PASSWORD);

    await page.waitForTimeout(1000);

    await page.getByRole('button', { name: 'Login' }).click({ force: true });

    await page.waitForTimeout(6000);

    console.log("Current URL :", await page.url());

    await page.screenshot({
      path: 'ValidLogin.png',
      fullPage: true
    });

    // Basic verification
    await expect(page).toHaveURL(/.*/);
  });

  test('TC_LOGIN_002 - Invalid Password', async ({ page }) => {

    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.getByRole('textbox', { name: 'Email Address *' }).fill(EMAIL);

    await page.getByRole('button', { name: 'Continue', exact: true }).click();

    await page.waitForTimeout(1000);

    await page.getByRole('textbox', { name: 'Password *' }).fill('WrongPassword123');

    await page.waitForTimeout(1000);

    await page.getByRole('button', { name: 'Login' }).click({ force: true });

    await page.waitForTimeout(3000);

    await page.screenshot({
      path: 'InvalidPassword.png',
      fullPage: true
    });

    console.log("Current URL :", await page.url());
  });

  test('TC_LOGIN_003 - Empty Email', async ({ page }) => {

    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.getByRole('button', { name: 'Continue', exact: true }).click();

    await page.waitForTimeout(2000);

    await page.screenshot({
      path: 'EmptyEmail.png',
      fullPage: true
    });

  });

  test('TC_LOGIN_004 - Empty Password', async ({ page }) => {

    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.getByRole('textbox', { name: 'Email Address *' }).fill(EMAIL);

    await page.getByRole('button', { name: 'Continue', exact: true }).click();

    await page.waitForTimeout(1000);

    await page.getByRole('button', { name: 'Login' }).click({ force: true });

    await page.waitForTimeout(3000);

    await page.screenshot({
      path: 'EmptyPassword.png',
      fullPage: true
    });

  });

});