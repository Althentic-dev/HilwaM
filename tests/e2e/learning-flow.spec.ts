import { test, expect } from '@playwright/test'

test.describe('alur belajar', () => {
  test('halaman awal menampilkan menu utama, menyimpan nama, dan memulai petualangan', async ({ page }) => {
    await page.goto('/HilwaM/')

    const menu = page.getByRole('navigation', { name: 'Menu utama' })
    await expect(menu).toBeVisible()
    for (const label of [
      'Beranda',
      'Materi',
      'Petualangan Game',
      'Kuis Tantangan',
      'Koleksi Bintang',
      'Sertifikat',
    ]) {
      await expect(menu.getByRole('link', { name: label })).toBeVisible()
    }

    const nameInput = page.getByLabel('Nama petualang')
    await expect(nameInput).toHaveValue('Siswa')
    await nameInput.fill('Dika')
    await expect(page.getByText('Tersimpan di perangkat ini', { exact: true })).toBeVisible()

    await page.reload()
    await expect(page.getByLabel('Nama petualang')).toHaveValue('Dika')

    await page.getByRole('button', { name: /mulai petualangan/i }).click()
    await expect(page).toHaveURL(/#\/belajar/)
    await expect(page.getByRole('heading', { name: /halo, dika/i })).toBeVisible()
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
