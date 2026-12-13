import { test, expect, type Locator } from '@playwright/test'

async function pixelAt(canvas: Locator, x: number, y: number): Promise<number[]> {
  return canvas.evaluate(
    (element, point) => {
      const context = (element as HTMLCanvasElement).getContext('2d')
      if (!context) return []
      return Array.from(context.getImageData(point.x, point.y, 1, 1).data)
    },
    { x, y },
  )
}

test('LKPD 3 menyimpan gambar kanvas, label, dan alternatif teks', async ({ page }) => {
  await page.goto('/HilwaM/#/lkpd/3')

  await page.getByLabel('Nama Siswa', { exact: true }).fill('Nadia')
  await page.getByLabel('Kelas / Tanggal', { exact: true }).fill('IV B / 13 Desember 2026')

  const canvas = page.locator('canvas')
  await canvas.scrollIntoViewIfNeeded()
  const box = await canvas.boundingBox()
  if (!box) throw new Error('Kanvas tidak ditemukan')
  const startX = box.x + box.width * 0.3
  const startY = box.y + box.height * (300 / 620)
  await page.mouse.move(startX, startY)
  await page.mouse.down()
  await page.mouse.move(startX + 30, startY + 20, { steps: 6 })
  await page.mouse.up()

  await page.getByLabel(/Ciri Utama Desa/).fill('Sawah, rumah, dan petani.')
  await page.getByLabel(/Ciri Utama Kota/).fill('Gedung, pabrik, dan bus.')
  await page.getByLabel(/Alur perdagangan barang/).fill('Beras dari desa ke kota; pupuk dari kota ke desa.')
  await page.getByLabel(/Deskripsi karya/).fill('Desa di kiri dan kota di kanan, dihubungkan jalan.')

  await expect(page.getByText('Tersimpan di perangkat ini', { exact: true }).first()).toBeVisible()

  const drawnPixel = await pixelAt(canvas, 315, 310)
  expect(drawnPixel[0]).toBeLessThan(200)

  await page.reload()
  await expect(page.getByLabel('Nama Siswa', { exact: true })).toHaveValue('Nadia')
  await expect(page.getByLabel(/Ciri Utama Desa/)).toHaveValue('Sawah, rumah, dan petani.')

  await expect
    .poll(async () => {
      const pixel = await pixelAt(page.locator('canvas'), 315, 310)
      return pixel[0]
    })
    .toBeLessThan(200)
})
