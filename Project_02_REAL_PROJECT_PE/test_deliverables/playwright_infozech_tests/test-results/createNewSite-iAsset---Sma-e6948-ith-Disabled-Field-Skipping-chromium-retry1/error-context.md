# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: createNewSite.spec.js >> iAsset - Smart 8-Tab Site Creation >> 100% Robust Site Creation with Disabled Field Skipping
- Location: tests\createNewSite.spec.js:98:5

# Error details

```
Error: expect.toHaveTitle: Target page, context or browser has been closed
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | /**
  4   |  * SMART E2E SITE CREATION: SKIP DISABLED & AUTO-POPULATED FIELDS
  5   |  * 100% Visual Matching with iAsset UI
  6   |  */
  7   | 
  8   | test.use({ ignoreHTTPSErrors: true, actionTimeout: 35000 });
  9   | test.setTimeout(180000); // 3 mins for deep navigation
  10  | 
  11  | test.describe('iAsset - Smart 8-Tab Site Creation', () => {
  12  |     const loginUrl = 'https://midc-qc-iasset-internal.infozech.com:8100/';
  13  |     const username = 'midc.admin@gmail.com';
  14  |     const password = 'Test@12345';
  15  |     
  16  |     const ts = Date.now();
  17  |     const site = {
  18  |         id: `ST-${ts}`,
  19  |         name: `Automated-${ts}`,
  20  |         rfiDate: '03/04/2026',
  21  |         lat: '13.01641',
  22  |         lon: '60.22306'
  23  |     };
  24  | 
  25  |     // --- SMART HELPERS ---
  26  | 
  27  |     async function waitMendix(page) {
  28  |         await page.waitForTimeout(1200);
  29  |         const l = page.locator('.mx-progress-indicator, .mx-loader');
  30  |         if (await l.count() > 0) {
  31  |             await l.first().waitFor({ state: 'hidden', timeout: 50000 }).catch(() => {});
  32  |         }
  33  |     }
  34  | 
  35  |     async function smartFill(page, label, val) {
  36  |         // Explicitly skip system-populated fields
  37  |         const skipList = ['Site Category', 'Country', 'Site Code'];
  38  |         if (skipList.some(s => label.includes(s))) {
  39  |             console.log(`[System Skip] ${label} - Bypassing auto-populated field.`);
  40  |             return;
  41  |         }
  42  | 
  43  |         const container = page.locator('.mx-name-textBox1, .mx-name-datePicker1').filter({ hasText: label }).first();
  44  |         const input = container.locator('input, textarea');
  45  |         
  46  |         await input.scrollIntoViewIfNeeded();
  47  |         // Skip if disabled or read-only
  48  |         const isRO = await input.getAttribute('readonly') !== null || await input.isDisabled() || await container.evaluate(el => el.classList.contains('mx-read-only'));
  49  |         
  50  |         if (isRO) {
  51  |             console.log(`[Skip] ${label} - Field is Read-Only`);
  52  |             return;
  53  |         }
  54  | 
  55  |         console.log(`[Fill] ${label}: ${val}`);
  56  |         await input.fill(val);
  57  |         await page.keyboard.press('Tab');
  58  |         await waitMendix(page);
  59  |     }
  60  | 
  61  |     async function smartSelect(page, label, optionValue) {
  62  |         // Explicitly skip system-populated fields
  63  |         const skipList = ['Site Category', 'Country', 'Site Code'];
  64  |         if (skipList.some(s => label.includes(s))) {
  65  |             console.log(`[System Skip] ${label} - Bypassing auto-populated field.`);
  66  |             return;
  67  |         }
  68  | 
  69  |         const container = page.locator('.mx-referenceselector').filter({ hasText: label }).first();
  70  |         await container.scrollIntoViewIfNeeded();
  71  |         
  72  |         const isRO = await container.evaluate(el => el.classList.contains('mx-read-only')) || await container.locator('input, select').first().isDisabled();
  73  |         
  74  |         if (isRO) {
  75  |             console.log(`[Skip] ${label} - Field is Read-Only/Pre-filled`);
  76  |             return;
  77  |         }
  78  | 
  79  |         console.log(`[Select] ${label}: ${optionValue}`);
  80  |         await container.click();
  81  |         await page.waitForTimeout(1500); 
  82  |         await page.keyboard.type(optionValue);
  83  |         await page.waitForTimeout(800);
  84  |         await page.keyboard.press('Enter');
  85  |         await waitMendix(page);
  86  |     }
  87  | 
  88  |     // --- TEST FLOW ---
  89  | 
  90  |     test.beforeEach(async ({ page }) => {
  91  |         await page.goto(loginUrl);
  92  |         await page.getByRole('textbox', { name: 'Username' }).fill(username);
  93  |         await page.getByRole('textbox', { name: 'Password' }).fill(password);
  94  |         await page.getByRole('button', { name: 'Sign In' }).click();
> 95  |         await expect(page).toHaveTitle(/iAsset/, { timeout: 30000 });
      |                            ^ Error: expect.toHaveTitle: Target page, context or browser has been closed
  96  |     });
  97  | 
  98  |     test('100% Robust Site Creation with Disabled Field Skipping', async ({ page }) => {
  99  |         // Navigation
  100 |         await page.getByRole('menuitem', { name: 'Site Information' }).click();
  101 |         await waitMendix(page);
  102 |         await page.getByRole('button', { name: 'Site', exact: true }).click();
  103 |         await waitMendix(page);
  104 |         await page.getByRole('button', { name: 'Add Site' }).click();
  105 |         await waitMendix(page);
  106 | 
  107 |         // --- TAB 1: SITE DETAILS ---
  108 |         console.log('--- TAB 1: SITE DETAILS ---');
  109 |         await smartFill(page, 'Site ID *', site.id);
  110 |         await smartFill(page, 'Site Name *', site.name);
  111 |         await smartFill(page, 'RFI Date *', site.rfiDate);
  112 |         
  113 |         // Skipping Country/Site Category automatically via smartSelect check
  114 |         await smartSelect(page, 'Region *', 'Luzon');
  115 |         await page.waitForTimeout(2000); // Mendix Dependency Wait (Region -> Zone)
  116 |         await smartSelect(page, 'Zone *', 'North Luzon');
  117 |         await smartSelect(page, 'Area *', 'Rural');
  118 |         await smartSelect(page, 'Tower Type *', 'Monopole');
  119 |         await smartSelect(page, 'Power Vendor *', 'ABB');
  120 |         await smartSelect(page, 'Area Type *', 'Coastal');
  121 |         await smartSelect(page, 'O&M Vendor *', 'Ericsson');
  122 |         await smartSelect(page, 'Power Model *', 'Hybrid');
  123 |         await smartSelect(page, 'Site Owner *', 'Infozech');
  124 |         
  125 |         await smartFill(page, 'Latitude *', site.lat);
  126 |         await smartFill(page, 'Longitude *', site.lon);
  127 |         await smartFill(page, 'Site Address', 'Automated Site Address 2026');
  128 | 
  129 |         await page.getByRole('button', { name: 'Save' }).click(); 
  130 |         await waitMendix(page);
  131 | 
  132 |         // --- TAB 2: USER DETAILS ---
  133 |         console.log('--- TAB 2: USER DETAILS ---');
  134 |         await page.getByRole('button', { name: 'User Details' }).click();
  135 |         await waitMendix(page);
  136 |         await page.getByRole('button', { name: 'Add User' }).click();
  137 |         await waitMendix(page);
  138 |         await page.locator('.mx-grid-content tr').nth(1).click();
  139 |         await page.getByRole('button', { name: 'Select' }).click();
  140 |         await waitMendix(page);
  141 | 
  142 |         // --- TAB 3: OPERATOR DETAILS ---
  143 |         console.log('--- TAB 3: OPERATOR DETAILS ---');
  144 |         await page.getByRole('button', { name: 'Operator Details' }).click();
  145 |         await waitMendix(page);
  146 |         await smartSelect(page, 'Operator Name', 'Globe');
  147 |         await smartFill(page, 'Operator ID', 'GLB-AUTO');
  148 | 
  149 |         // --- TABS 4-8: NAVIGATION ---
  150 |         const tabs = ['Asset Details', 'Grid Details', 'Additional Details', 'Images & Files', 'Site History'];
  151 |         for (const t of tabs) {
  152 |             console.log(`--- Navigating Tab: ${t} ---`);
  153 |             await page.getByRole('button', { name: t }).click();
  154 |             await waitMendix(page);
  155 |         }
  156 | 
  157 |         // --- SUBMIT ---
  158 |         await page.getByRole('button', { name: 'Save' }).first().click();
  159 |         await waitMendix(page);
  160 | 
  161 |         // --- VALIDATE ---
  162 |         await expect(page.getByText(/successfully/i)).toBeVisible({ timeout: 25000 });
  163 |         console.log(`SUCCESS: Site ${site.id} created.`);
  164 |     });
  165 | });
  166 | 
```