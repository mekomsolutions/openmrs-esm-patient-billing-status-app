import test from '@playwright/test';
import { HomePage } from '../pages';

// This test is a sample E2E test. You can delete it.

test('Sample test', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
});
