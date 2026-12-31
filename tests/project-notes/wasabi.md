date check 
==========
Depending on whether you check the date on the Buckets list row or inside the Object Listing / Bucket Properties panel, use Playwright's filter() to tie the bucket name and date together:

const { test, expect } = require('@playwright/test');

test('validate bucket created with today date in Wasabi', async ({ page }) => {
  const bucketName = 'my-test-bucket-2026';

  // 1. Format today's date to match Wasabi's UI
  const todayDate = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // 2. Navigate to Wasabi Buckets page (assuming already logged in)
  await page.goto('https://wasabisys.com');

  // 3. Validate the bucket row shows both the bucket name and today's date
  const bucketRow = page.getByRole('row').filter({ hasText: bucketName });
  await expect(bucketRow).toBeVisible();
  await expect(bucketRow).toContainText(todayDate);

  // 4. Open the bucket to go to the Object Listing page
  await page.getByText(bucketName, { exact: true }).click();

  // 5. Verify you are inside the bucket's object listing view & check date metadata
  await expect(page).toHaveURL(new RegExp(bucketName));
  
  // If creation date appears in the bucket header/info panel on the object listing page:
  await expect(page.getByText(todayDate).first()).toBeVisible();
});



Key Tips for Wasabi Console Automation

• Check exact date format & timezone: Wasabi often displays timestamps in UTC or your browser's local timezone (e.g., Dec 7, 2026 00:01:00 UTC). If it uses UTC, pass timeZone: 'UTC' inside toLocaleDateString().
• Inspect the DOM element: Wasabi's web UI sometimes renders table rows using <div> grids instead of native <tr> tags. If getByRole('row') doesn't match, inspect the row container and use page.locator('.your-row-class').filter({ hasText: bucketName }).