// @ts-check
import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

test('get started link', async ({ page }) => {
  await page.goto('https://deckofcardsapi.com/');
  // Click the get started link.
  const Txt = await page.locator('#shuffle').textContent();
  console.log('My Text = ',Txt);
  expect(Txt).toContain('Shuffle the Cards:');
});

//   Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });