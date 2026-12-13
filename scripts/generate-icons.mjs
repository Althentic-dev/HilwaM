import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const iconsDir = path.join(root, 'public', 'icons')

/**
 * Full-bleed app icon. `safe` scales the artwork into the maskable safe zone.
 */
function iconSvg({ safe = false, rounded = false } = {}) {
  const scale = safe ? 0.78 : 1
  const offset = (512 - 512 * scale) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" ${rounded ? 'rx="112"' : ''} fill="#104C3B"/>
  <g transform="translate(${offset} ${offset}) scale(${scale})">
    <circle cx="366" cy="140" r="58" fill="#E9B949"/>
    <path d="M0 330c85-62 170-64 256-8 85 56 170 62 256 16v174H0Z" fill="#DCE9DF"/>
    <path d="M0 392c96-48 192-34 272 16 80 50 160 42 240 0v104H0Z" fill="#FFFCF5"/>
    <rect x="84" y="300" width="104" height="78" rx="8" fill="#FFFCF5"/>
    <path d="M70 304 136 252l66 52Z" fill="#E9B949"/>
    <rect x="118" y="330" width="30" height="48" rx="4" fill="#104C3B"/>
    <rect x="320" y="252" width="76" height="126" rx="8" fill="#FFFCF5"/>
    <rect x="408" y="306" width="58" height="72" rx="6" fill="#E9B949"/>
    <g fill="#104C3B">
      <rect x="334" y="270" width="14" height="14" rx="2"/>
      <rect x="356" y="270" width="14" height="14" rx="2"/>
      <rect x="334" y="294" width="14" height="14" rx="2"/>
      <rect x="356" y="294" width="14" height="14" rx="2"/>
      <rect x="334" y="318" width="14" height="14" rx="2"/>
      <rect x="356" y="318" width="14" height="14" rx="2"/>
    </g>
  </g>
</svg>`
}

async function render(svg, size, fileName) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(path.join(iconsDir, fileName))
}

await mkdir(iconsDir, { recursive: true })
await render(iconSvg({ rounded: true }), 192, 'pwa-192.png')
await render(iconSvg({ rounded: true }), 512, 'pwa-512.png')
await render(iconSvg({ safe: true }), 512, 'pwa-maskable-512.png')
await render(iconSvg({ rounded: true }), 180, 'apple-touch-icon.png')

console.log('Icons generated in public/icons')
