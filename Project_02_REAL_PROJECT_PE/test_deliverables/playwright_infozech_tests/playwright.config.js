const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 2, // Automatically retry failed tests
  workers: 1,
  reporter: [
    ['line'],
    ['html', { open: 'never' }],
    ['./customReporter.js']
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    headless: false, // Running headed as requested for better visibility
    launchOptions: {
      slowMo: 500, // mimic human speed to allow Mendix JS to keep up
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
});
