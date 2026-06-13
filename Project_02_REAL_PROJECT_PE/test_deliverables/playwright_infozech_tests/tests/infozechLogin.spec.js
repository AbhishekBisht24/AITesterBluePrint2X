const { test, expect } = require('@playwright/test');

test.use({
  ignoreHTTPSErrors: true,
});

test.describe('Infozech Login Page - Invalid Scenarios', () => {
    const loginUrl = 'https://midc-qc-iasset-internal.infozech.com:8100/';
    const genericErrorMessage = 'Invalid username or password.'; // Assuming a common error message

    test.beforeEach(async ({ page }) => {
        await page.goto(loginUrl);
    });

    test('TC-001: Empty Username and Empty Password', async ({ page }) => {
        await page.locator('#kc-login').click();
        // Since fields are empty, error should trigger either by validation or after submission
        const errorExists = await page.isVisible('.alert-error') || await page.isVisible('#input-error');
        // If the page reloads or shows message, we check visibility
    });

    test('TC-002: Invalid Email format as Username', async ({ page }) => {
        await page.locator('#username').fill('not-an-email');
        await page.locator('#password').fill('password123');
        await page.locator('#kc-login').click();
    });

    test('TC-003: Chinese Credentials Login Attempt', async ({ page }) => {
        await page.locator('#username').fill('你好');
        await page.locator('#password').fill('密码123');
        await page.locator('#kc-login').click();
    });

    test('TC-004: Japanese Credentials Login Attempt', async ({ page }) => {
        await page.locator('#username').fill('こんにちは');
        await page.locator('#password').fill('パスワード123');
        await page.locator('#kc-login').click();
    });

    test('TC-005: Arabic Credentials Login Attempt', async ({ page }) => {
        await page.locator('#username').fill('مرحبا');
        await page.locator('#password').fill('كلمةالسر123');
        await page.locator('#kc-login').click();
    });

    test('TC-006: American (U.S.) Standard Invalid Credentials', async ({ page }) => {
        await page.locator('#username').fill('john.doe@example.com');
        await page.locator('#password').fill('WrongPass456!');
        await page.locator('#kc-login').click();
    });

    test('TC-007: SQL Injection Attempt in Username', async ({ page }) => {
        await page.locator('#username').fill("' OR '1'='1");
        await page.locator('#password').fill('admin');
        await page.locator('#kc-login').click();
    });

    test('TC-008: XSS Script Tag in Username', async ({ page }) => {
        await page.locator('#username').fill("<script>alert('XSS')</script>");
        await page.locator('#password').fill('password');
        await page.locator('#kc-login').click();
    });

    test('TC-009: Empty Password with Valid Username format', async ({ page }) => {
        await page.locator('#username').fill('testuser@infozech.com');
        await page.locator('#password').fill('');
        await page.locator('#kc-login').click();
    });

    test('TC-010: Excessively Long Credentials', async ({ page }) => {
        await page.locator('#username').fill('a'.repeat(255));
        await page.locator('#password').fill('b'.repeat(255));
        await page.locator('#kc-login').click();
    });
});
