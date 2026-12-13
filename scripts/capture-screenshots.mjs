import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const base = process.env.PREVIEW_URL ?? 'http://localhost:4173/HilwaM'
const outDir = path.resolve('docs', 'screenshots')
await mkdir(outDir, { recursive: true })

const shots = [
  { name: 'landing-desktop', route: '/', width: 1440, height: 1000 },
  { name: 'dashboard-desktop', route: '/#/belajar', width: 1440, height: 1000 },
  { name: 'comparison-desktop', route: '/#/materi/perbandingan', width: 1440, height: 1000 },
  { name: 'lkpd1-mobile', route: '/#/lkpd/1', width: 390, height: 844 },
  { name: 'assessment-desktop', route: '/#/evaluasi', width: 1440, height: 1000 },
  { name: 'modul-mobile', route: '/#/modul', width: 390, height: 844 },
  { name: 'media-hub-desktop', route: '/#/media', width: 1440, height: 1000 },
  { name: 'media-matching-mobile', route: '/#/media/game/matching', width: 390, height: 844 },
  { name: 'certificate-locked', route: '/#/media/sertifikat', width: 1440, height: 1000 },
  { name: 'activity-checklist-desktop', route: '/#/aktivitas/pertemuan-2', width: 1440, height: 1100 },
]

const browser = await chromium.launch()
for (const shot of shots) {
  const page = await browser.newPage({ viewport: { width: shot.width, height: shot.height } })
  await page.goto(`${base}${shot.route}`)
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(400)
  await page.screenshot({ path: path.join(outDir, `${shot.name}.png`) })
  await page.close()
  console.log(`captured ${shot.name}`)
}
await browser.close()
