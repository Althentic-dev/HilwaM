import { test, expect } from '@playwright/test'

const definitionHints: Record<string, RegExp> = {
  'Masyarakat Desa': /wilayah pedesaan dengan lingkungan asri/i,
  'Masyarakat Kota': /pusat perkotaan dengan fasilitas modern/i,
  Heterogen: /beranekaragam/i,
  Paguyuban: /hubungan batin murni/i,
  Patembayan: /bersifat pamrih/i,
  Interdependensi: /saling ketergantungan/i,
  Agraris: /berorientasi pada pertanian/i,
  Urbanisasi: /perpindahan penduduk dari desa/i,
}

test('Cocokkan Pasangan menyimpan 3 bintang ke koleksi', async ({ page }) => {
  await page.goto('/HilwaM/#/media/game/matching')
  await expect(page.getByRole('heading', { name: 'Cocokkan Pasangan' })).toBeVisible()
  await expect(page.getByRole('region', { name: 'Istilah' }).getByRole('button').first()).toBeVisible()

  const terms = page.getByRole('region', { name: 'Istilah' })
  const definitions = page.getByRole('region', { name: 'Arti' })

  const termNames = await terms.getByRole('button').allTextContents()
  expect(termNames.length).toBe(6)

  for (const term of termNames) {
    const name = term.trim()
    const hint = definitionHints[name]
    expect(hint, `hint untuk ${name}`).toBeTruthy()
    await terms.getByRole('button', { name: new RegExp(`^${escapeRegExp(name)}$`) }).click()
    await definitions.getByRole('button', { name: hint }).click()
  }

  await expect(page.getByText('Sempurna! 3 bintang!')).toBeVisible()

  await page.goto('/HilwaM/#/media')
  await expect(page.getByTestId('star-total')).toContainText('3/12')

  await page.goto('/HilwaM/#/media/bintang')
  await expect(page.getByRole('img', { name: '3 dari 3 bintang' })).toBeVisible()
})

test('Kuis Tantangan dapat diselesaikan', async ({ page }) => {
  await page.goto('/HilwaM/#/media/kuis')

  for (let index = 0; index < 8; index += 1) {
    await page.getByRole('radio').first().click()
    await page.getByRole('button', { name: 'Periksa' }).click()
    if (index < 7) {
      await page.getByRole('button', { name: 'Soal berikutnya' }).click()
    } else {
      await page.getByRole('button', { name: 'Selesai' }).click()
    }
  }

  await expect(page.getByRole('button', { name: /main lagi/i })).toBeVisible()
})

test('Sertifikat terkunci sebelum mencapai ambang bintang', async ({ page }) => {
  await page.goto('/HilwaM/#/media/sertifikat')
  await expect(page.getByRole('heading', { name: 'Sertifikat Pencapaian' })).toBeVisible()
  await expect(page.getByText('Sertifikat masih terkunci')).toBeVisible()
  await expect(page.getByRole('button', { name: /cetak \/ simpan pdf/i })).toHaveCount(0)
})

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
