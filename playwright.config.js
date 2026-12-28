
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  // Test folder
  testDir: './tests',

  // Run independent tests in parallel
  fullyParallel: true,

  // Required certificate configuration
  workers: 2,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Reporting
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  // Common browser settings
  use: {
    baseURL: process.env.BASE_URL ||
      'https://parabank.parasoft.com/parabank',

    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },

  // Execution projects
  projects: [

    {
      name: 'chromium',
      testMatch: '**/ui/**/*.spec.js',
      use: {
        ...devices['Desktop Chrome']
      }
    },

    {
      name: 'firefox',
      testMatch: '**/ui/**/*.spec.js',
      use: {
        ...devices['Desktop Firefox']
      }
    },

    {
      name: 'webkit',
      testMatch: '**/ui/**/*.spec.js',
      use: {
        ...devices['Desktop Safari']
      }
    },

    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js'
    }

  ]

});
