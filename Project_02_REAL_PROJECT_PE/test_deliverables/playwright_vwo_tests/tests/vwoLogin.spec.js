const { test, expect } = require('@playwright/test');

test.describe('VWO Login Page - Invalid Scenarios', () => {
    const loginUrl = 'https://app.vwo.com/#/login';
    const genericErrorMessage = 'Your email, password, IP address or location did not match';

    test.beforeEach(async ({ page }) => {
        // Navigate to the VWO login page before each test
        await page.goto(loginUrl);
    });

    test('TC-001: Empty Email and Empty Password', async ({ page }) => {
        // Leave fields blank and submit
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();
        
        // Assert the error message appears
        const errorText = page.getByText(genericErrorMessage);
        await expect(errorText).toBeVisible();
    });

    test('TC-002: Invalid Email Format', async ({ page }) => {
        // Fill invalid email and submit
        await page.getByRole('textbox', { name: 'Email address' }).fill('invalid-email-format');
        await page.getByRole('textbox', { name: 'Password' }).fill('password123');
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();
        
        // Assert the error message appears
        const errorText = page.getByText(genericErrorMessage);
        await expect(errorText).toBeVisible();
    });

    test('TC-003: Unregistered Email Address', async ({ page }) => {
        // Fill unregistered email and submit
        await page.getByRole('textbox', { name: 'Email address' }).fill('testing12345nonexistent@example.com');
        await page.getByRole('textbox', { name: 'Password' }).fill('password123');
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();
        
        // Assert the error message appears
        const errorText = page.getByText(genericErrorMessage);
        await expect(errorText).toBeVisible();
    });

    test('TC-004: Valid Email with Empty Password', async ({ page }) => {
        // Fill valid email but blank password
        await page.getByRole('textbox', { name: 'Email address' }).fill('valid.user@example.com');
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();
        
        // Assert the error message appears
        const errorText = page.getByText(genericErrorMessage);
        await expect(errorText).toBeVisible();
    });

    test('TC-005: Valid Email with Incorrect Password', async ({ page }) => {
        // Fill valid email and incorrect password
        await page.getByRole('textbox', { name: 'Email address' }).fill('valid.user@example.com');
        await page.getByRole('textbox', { name: 'Password' }).fill('incorrectPassword123!');
        await page.getByRole('button', { name: 'Sign in', exact: true }).click();
        
        // Assert the error message appears
        const errorText = page.getByText(genericErrorMessage);
        await expect(errorText).toBeVisible();
    });
});
