import { test, expect } from '@playwright/test'

test.describe('alur belajar', () => {
  test('landing page membuka peta perjalanan belajar', async ({ page }) => {
    await page.goto('/HilwaM/')
    await expect(
      page.getByRole('heading', { name: 'Petualangan Interaksi Sosial', level: 1 }),
    ).toBeVisible()
    await page.getByRole('link', { name: /mulai petualangan/i }).click()
    await expect(page).toHaveURL(/#\/belajar/)
    await expect(page.getByRole('heading', { name: /halo, siswa/i })).toBeVisible()
    await expect(page.getByText(/progres keseluruhan/i)).toBeVisible()
  })

  test('materi perbandingan dapat dibuka dan ditandai selesai', async ({ page }) => {
    await page.goto('/HilwaM/#/materi/perbandingan')
    await expect(
      page.getByRole('heading', { name: 'Perbandingan Kehidupan Desa dan Kota' }),
    ).toBeVisible()
    await page.getByRole('button', { name: /tandai selesai/i }).click()
    await expect(page.getByText(/bagian ini sudah selesai/i)).toBeVisible()
  })
})
