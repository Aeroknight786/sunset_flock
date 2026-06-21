import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /reset demo/i }).click();
});

test('guest joins, builds a shared pre-order, and pays a mock deposit', async ({ page }) => {
  await page.getByRole('link', { name: /open guest demo/i }).click();
  await page.getByRole('button', { name: /join queue/i }).click();

  await expect(page.getByRole('heading', { name: /waiting/i })).toBeVisible();
  await page.getByRole('link', { name: /build pre-order/i }).click();
  await page.getByRole('button', { name: /add craft ipa/i }).click();
  await page.getByRole('button', { name: /add nachos/i }).click();
  await page.getByRole('button', { name: /pay mock deposit/i }).click();

  await expect(page.getByText(/mock deposit captured/i)).toBeVisible();
  await expect(page.getByText(/pre-order is locked/i)).toBeVisible();
});

test('staff can notify and seat the joined guest', async ({ page }) => {
  await page.getByRole('link', { name: /open guest demo/i }).click();
  await page.getByRole('button', { name: /join queue/i }).click();
  await expect(page.getByText('BR-103', { exact: true })).toBeVisible();

  await page.getByRole('link', { name: /staff/i }).click();
  const newEntry = page.locator('[data-entry-card="entry-103"]');
  await expect(newEntry).toContainText('Aarav Mehta');

  await newEntry.getByRole('button', { name: /notify/i }).click();
  await expect(newEntry).toContainText('Host called');

  await newEntry.getByRole('button', { name: /seat party/i }).click();
  await expect(newEntry).toContainText(/Seated at/);
});

test('invite simulation adds a diner to the same shared cart', async ({ page }) => {
  await page.getByRole('link', { name: /open guest demo/i }).click();
  await page.getByRole('button', { name: /join queue/i }).click();
  await page.getByRole('button', { name: /invite diner/i }).click();
  await page.getByRole('button', { name: /simulate diner joining/i }).click();

  await expect(page.getByText(/Aarav, Guest 2 can add/i)).toBeVisible();
  await page.getByRole('link', { name: /build pre-order/i }).click();
  await page.getByRole('button', { name: /add paneer tikka/i }).click();

  await expect(page.getByText(/1 item across 2 diners/i)).toBeVisible();
});

test('state persists after refresh', async ({ page }) => {
  await page.getByRole('link', { name: /open guest demo/i }).click();
  await page.getByRole('button', { name: /join queue/i }).click();
  await expect(page.getByText('BR-103', { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByText('BR-103', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: /waiting/i })).toBeVisible();
});

test('mobile layout keeps primary controls visible', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile-only layout check');

  await page.getByRole('link', { name: /open staff demo/i }).click();
  await expect(page.getByRole('heading', { name: /tonight's queue/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /reset demo/i })).toBeVisible();
  await expect(page.locator('.queue-card').first()).toBeVisible();
});
