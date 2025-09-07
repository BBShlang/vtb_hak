import { test, expect } from '@playwright/test'

test('home has title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/AI Interview/)
})
