import type { AppIconName } from '@/components/ui/AppIcon'

export interface NavItem {
  to: string
  label: string
  icon: AppIconName
  description?: string
  match?: string
}

export const primaryNav: NavItem[] = [
  { to: '/belajar', label: 'Belajar', icon: 'compass', match: '/belajar' },
  { to: '/materi/pengantar', label: 'Materi', icon: 'book-open', match: '/materi' },
  { to: '/aktivitas/pertemuan-1', label: 'Aktivitas', icon: 'puzzle', match: '/aktivitas' },
  { to: '/lkpd/1', label: 'LKPD', icon: 'clipboard-list', match: '/lkpd' },
  { to: '/evaluasi', label: 'Evaluasi', icon: 'target', match: '/evaluasi' },
]

export const secondaryNav: NavItem[] = [
  { to: '/media', label: 'Media Digital', icon: 'gamepad' },
  { to: '/modul', label: 'Modul Ajar', icon: 'book-marked' },
  { to: '/hasil', label: 'Hasil', icon: 'trophy' },
  { to: '/refleksi', label: 'Refleksi', icon: 'notebook' },
  { to: '/glosarium', label: 'Glosarium', icon: 'library' },
]

export const toolNav: NavItem[] = [
  { to: '/guru', label: 'Mode Guru', icon: 'graduation' },
  { to: '/pengaturan', label: 'Pengaturan', icon: 'settings' },
]

export const bottomNav: NavItem[] = [
  { to: '/belajar', label: 'Belajar', icon: 'compass', match: '/belajar' },
  { to: '/materi/pengantar', label: 'Materi', icon: 'book-open', match: '/materi' },
  { to: '/lkpd/1', label: 'LKPD', icon: 'clipboard-list', match: '/lkpd' },
  { to: '/evaluasi', label: 'Evaluasi', icon: 'target', match: '/evaluasi' },
]

export function isNavActive(pathname: string, item: NavItem): boolean {
  const base = item.match ?? item.to
  return pathname === base || pathname.startsWith(`${base}/`)
}
