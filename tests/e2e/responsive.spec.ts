import { test, expect } from '@playwright/test'

const widths = [360, 768, 1024, 1440]
const routes = ['/', '/#/belajar', '/#/materi/perbandingan', '/#/modul', '/#/media', '/#/lkpd/1', '/#/evaluasi', '/#/glosarium']

for (const width of widths) {
  test(`tidak ada overflow horizontal pada lebar ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    for (const route of routes) {
      await page.goto(`/HilwaM${route}`)
      await page.waitForLoadState('networkidle')
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `overflow pada ${route} @ ${width}px`).toBeLessThanOrEqual(1)
    }
  })
}

test('dialog pengaturan dapat ditutup dengan keyboard', async ({ page }) => {
  await page.goto('/HilwaM/#/pengaturan')
  await page.getByRole('button', { name: /tambah profil/i }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
})
