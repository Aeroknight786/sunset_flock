import { expect, test } from '@playwright/test';

const slug = 'the-barrel-room-koramangala';
const stateKey = 'sunset_flock_state_v1';

async function resetBrowserState(page) {
  await page.goto('/');
  await page.evaluate(() => {
    localStorage.clear();
    sessionStorage.clear();
  });
}

async function joinGuest(page, name = 'E2E Guest') {
  await page.goto('/');
  await page.getByRole('link', { name: 'Guest flow' }).click();
  await page.getByLabel('Guest name').fill(name);
  await page.getByLabel('Phone').fill('9998887777');
  await page.getByLabel('Party size').fill('3');
  await page.getByLabel('Guest notes').fill('Window side if possible.');
  await page.getByRole('button', { name: 'Join queue' }).click();
  await expect(page.getByText('Waiting state')).toBeVisible();
  return page.evaluate((guestName) => {
    const state = JSON.parse(localStorage.getItem('sunset_flock_state_v1'));
    return state.entries.find((entry) => entry.guestName === guestName);
  }, name);
}

async function signInStaff(page) {
  await page.goto(`/v/${slug}/staff/login`);
  await page.getByLabel('Phone').fill('9000000002');
  await page.getByRole('button', { name: 'Send code' }).click();
  await expect(page.getByLabel('OTP code')).toHaveValue('123456');
  await page.getByRole('button', { name: 'Verify & enter' }).click();
  await expect(page.getByText('Floor command')).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await resetBrowserState(page);
});

test('guest can join, pre-order, and keep state after refresh', async ({ page }) => {
  await joinGuest(page);

  await page.getByRole('button', { name: 'Pre-order now' }).click();
  await expect(page.getByText('Pre-order while waiting')).toBeVisible();
  await page.locator('[data-cart-item][data-item-id="item_craft_ipa"][data-delta="1"]').click();
  await page.locator('[data-cart-item][data-item-id="item_paneer_tikka"][data-delta="1"]').click();
  await page.getByRole('button', { name: 'Pay deposit' }).first().click();
  await expect(page.getByText('Deposit captured. Your pre-order is now locked in.')).toBeVisible();

  await page.reload();
  await expect(page.getByText(/Deposit captured:/).first()).toBeVisible();
});

test('invite surface exposes a shareable Barrel Room session link', async ({ page }) => {
  await joinGuest(page, 'Invite Guest');

  await page.getByRole('button', { name: 'Invite others' }).click();
  await expect(page.getByText('Invite others to join this table session.')).toBeVisible();
  await expect(page.locator('.share-link-preview')).toContainText(`/v/${slug}/session/`);
  await expect(page.getByAltText('Invite QR code')).toBeVisible();
});

test('staff can see a guest and seat the party by OTP', async ({ page }) => {
  const entry = await joinGuest(page, 'Staff Seat Guest');
  await signInStaff(page);

  const row = page.locator('.q-row').filter({ hasText: 'Staff Seat Guest' }).first();
  await expect(row).toBeVisible();
  await row.getByRole('button', { name: 'Seat' }).click();
  await expect(page.getByText('Seat by OTP')).toBeVisible();
  await page.getByLabel('Table').selectOption('table_t3');
  await page.getByRole('button', { name: 'Seat guest' }).click();
  await expect(page.getByText('Guest seated. Pre-order sync: READY.')).toBeVisible();

  const status = await page.evaluate((entryId) => {
    const state = JSON.parse(localStorage.getItem('sunset_flock_state_v1'));
    return state.entries.find((item) => item.id === entryId).status;
  }, entry.id);
  expect(status).toBe('SEATED');
});

test('mobile guest and staff surfaces avoid horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await joinGuest(page, 'Mobile Guest');
  await expect(page.getByText('Waiting state')).toBeVisible();

  let hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(hasOverflow).toBe(false);

  await signInStaff(page);
  await expect(page.getByText('Floor command')).toBeVisible();
  hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(hasOverflow).toBe(false);
});
