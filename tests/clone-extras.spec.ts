import { test, expect } from '@playwright/test'

// What the WordPress server used to do and the copy now does by itself.

test('the contact form checks its fields and shows the next step', async ({ page }) => {
  await page.goto('/contact/')
  const form = page.locator('form[data-ffc-to]')
  await expect(form).toBeVisible()
  await form.getByRole('button', { name: 'Submit' }).click()
  await expect(form).toContainText('This field is required')
  await form.getByLabel('Name').fill('Test Visitor')
  await form.getByLabel('Email').fill('a@example.org')
  await form.getByRole('button', { name: 'Submit' }).click()
  await expect(page.locator('.ffc-mail-note')).toContainText('One step left')
})

test('an old short link opens its page', async ({ page }) => {
  await page.goto('/?p=503')
  await expect(page).toHaveURL(/\/contact\/$/)
})

test('an unknown address shows the site menu', async ({ page }) => {
  await page.goto('/404.html')
  await expect(page.locator('header a').first()).toBeVisible()
  await expect(page.locator('#ffc-standard-footer')).toHaveCount(1)
})
