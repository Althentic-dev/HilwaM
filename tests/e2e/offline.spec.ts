import { test, expect } from '@playwright/test'

test('materi inti tetap terbuka saat offline setelah cache awal', async ({ page, context }) => {
  await page.goto('/HilwaM/')
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  // Reload once so the page is controlled by the service worker.
  await page.reload()
  await page.goto('/HilwaM/#/materi/pengantar')
  await expect(
    page.getByRole('heading', { name: 'Mengenal Masyarakat Desa dan Kota' }),
  ).toBeVisible()

  await context.setOffline(true)
  await page.reload()

  await expect(
    page.getByRole('heading', { name: 'Mengenal Masyarakat Desa dan Kota' }),
  ).toBeVisible()
  await expect(page.getByText(/kamu sedang offline/i)).toBeVisible()

  await context.setOffline(false)
})
