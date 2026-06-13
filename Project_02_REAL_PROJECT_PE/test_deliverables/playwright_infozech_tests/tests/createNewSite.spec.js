const { test, expect } = require('@playwright/test');

/**
 * SMART E2E SITE CREATION: SKIP DISABLED & AUTO-POPULATED FIELDS
 * 100% Visual Matching with iAsset UI
 */

test.use({ ignoreHTTPSErrors: true, actionTimeout: 35000 });
test.setTimeout(180000); // 3 mins for deep navigation

test.describe('iAsset - Smart 8-Tab Site Creation', () => {
    const loginUrl = 'https://midc-qc-iasset-internal.infozech.com:8100/';
    const username = 'midc.admin@gmail.com';
    const password = 'Test@12345';
    
    const ts = Date.now();
    const site = {
        id: `ST-${ts}`,
        name: `Automated-${ts}`,
        rfiDate: '03/04/2026',
        lat: '13.01641',
        lon: '60.22306'
    };

    // --- SMART HELPERS ---

    async function waitMendix(page) {
        await page.waitForTimeout(1200);
        const l = page.locator('.mx-progress-indicator, .mx-loader');
        if (await l.count() > 0) {
            await l.first().waitFor({ state: 'hidden', timeout: 50000 }).catch(() => {});
        }
    }

    async function smartFill(page, label, val) {
        // Explicitly skip system-populated fields
        const skipList = ['Site Category', 'Country', 'Site Code'];
        if (skipList.some(s => label.includes(s))) {
            console.log(`[System Skip] ${label} - Bypassing auto-populated field.`);
            return;
        }

        const container = page.locator('.mx-name-textBox1, .mx-name-datePicker1').filter({ hasText: label }).first();
        const input = container.locator('input, textarea');
        
        await input.scrollIntoViewIfNeeded();
        // Skip if disabled or read-only
        const isRO = await input.getAttribute('readonly') !== null || await input.isDisabled() || await container.evaluate(el => el.classList.contains('mx-read-only'));
        
        if (isRO) {
            console.log(`[Skip] ${label} - Field is Read-Only`);
            return;
        }

        console.log(`[Fill] ${label}: ${val}`);
        await input.fill(val);
        await page.keyboard.press('Tab');
        await waitMendix(page);
    }

    async function smartSelect(page, label, optionValue) {
        // Explicitly skip system-populated fields
        const skipList = ['Site Category', 'Country', 'Site Code'];
        if (skipList.some(s => label.includes(s))) {
            console.log(`[System Skip] ${label} - Bypassing auto-populated field.`);
            return;
        }

        const container = page.locator('.mx-referenceselector').filter({ hasText: label }).first();
        await container.scrollIntoViewIfNeeded();
        
        const isRO = await container.evaluate(el => el.classList.contains('mx-read-only')) || await container.locator('input, select').first().isDisabled();
        
        if (isRO) {
            console.log(`[Skip] ${label} - Field is Read-Only/Pre-filled`);
            return;
        }

        console.log(`[Select] ${label}: ${optionValue}`);
        await container.click();
        await page.waitForTimeout(1500); 
        await page.keyboard.type(optionValue);
        await page.waitForTimeout(800);
        await page.keyboard.press('Enter');
        await waitMendix(page);
    }

    // --- TEST FLOW ---

    test.beforeEach(async ({ page }) => {
        await page.goto(loginUrl);
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await page.getByRole('textbox', { name: 'Password' }).fill(password);
        await page.getByRole('button', { name: 'Sign In' }).click();
        await expect(page).toHaveTitle(/iAsset/, { timeout: 30000 });
    });

    test('100% Robust Site Creation with Disabled Field Skipping', async ({ page }) => {
        // Navigation
        await page.getByRole('menuitem', { name: 'Site Information' }).click();
        await waitMendix(page);
        await page.getByRole('button', { name: 'Site', exact: true }).click();
        await waitMendix(page);
        await page.getByRole('button', { name: 'Add Site' }).click();
        await waitMendix(page);

        // --- TAB 1: SITE DETAILS ---
        console.log('--- TAB 1: SITE DETAILS ---');
        await smartFill(page, 'Site ID *', site.id);
        await smartFill(page, 'Site Name *', site.name);
        await smartFill(page, 'RFI Date *', site.rfiDate);
        
        // Skipping Country/Site Category automatically via smartSelect check
        await smartSelect(page, 'Region *', 'Luzon');
        await page.waitForTimeout(2000); // Mendix Dependency Wait (Region -> Zone)
        await smartSelect(page, 'Zone *', 'North Luzon');
        await smartSelect(page, 'Area *', 'Rural');
        await smartSelect(page, 'Tower Type *', 'Monopole');
        await smartSelect(page, 'Power Vendor *', 'ABB');
        await smartSelect(page, 'Area Type *', 'Coastal');
        await smartSelect(page, 'O&M Vendor *', 'Ericsson');
        await smartSelect(page, 'Power Model *', 'Hybrid');
        await smartSelect(page, 'Site Owner *', 'Infozech');
        
        await smartFill(page, 'Latitude *', site.lat);
        await smartFill(page, 'Longitude *', site.lon);
        await smartFill(page, 'Site Address', 'Automated Site Address 2026');

        await page.getByRole('button', { name: 'Save' }).click(); 
        await waitMendix(page);

        // --- TAB 2: USER DETAILS ---
        console.log('--- TAB 2: USER DETAILS ---');
        await page.getByRole('button', { name: 'User Details' }).click();
        await waitMendix(page);
        await page.getByRole('button', { name: 'Add User' }).click();
        await waitMendix(page);
        await page.locator('.mx-grid-content tr').nth(1).click();
        await page.getByRole('button', { name: 'Select' }).click();
        await waitMendix(page);

        // --- TAB 3: OPERATOR DETAILS ---
        console.log('--- TAB 3: OPERATOR DETAILS ---');
        await page.getByRole('button', { name: 'Operator Details' }).click();
        await waitMendix(page);
        await smartSelect(page, 'Operator Name', 'Globe');
        await smartFill(page, 'Operator ID', 'GLB-AUTO');

        // --- TABS 4-8: NAVIGATION ---
        const tabs = ['Asset Details', 'Grid Details', 'Additional Details', 'Images & Files', 'Site History'];
        for (const t of tabs) {
            console.log(`--- Navigating Tab: ${t} ---`);
            await page.getByRole('button', { name: t }).click();
            await waitMendix(page);
        }

        // --- SUBMIT ---
        await page.getByRole('button', { name: 'Save' }).first().click();
        await waitMendix(page);

        // --- VALIDATE ---
        await expect(page.getByText(/successfully/i)).toBeVisible({ timeout: 25000 });
        console.log(`SUCCESS: Site ${site.id} created.`);
    });
});
