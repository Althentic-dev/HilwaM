import type { AppIconName } from '@/components/ui/AppIcon'
import type { GameKey } from '@/types'

export const gameOrder: GameKey[] = ['wheel', 'detective', 'matching', 'quiz']

export const gameMeta: Record<
  GameKey,
  { title: string; description: string; icon: AppIconName; to: string }
> = {
  wheel: {
    title: 'Roda Putar Interaksi',
    description: 'Putar roda dan jawab tantangan dari aspek desa-kota.',
    icon: 'compass',
    to: '/media/game/wheel',
  },
  detective: {
    title: 'Detektif Interaksi',
    description: 'Baca petunjuk, lalu tebak wilayah yang dimaksud.',
    icon: 'search',
    to: '/media/game/detective',
  },
  matching: {
    title: 'Cocokkan Pasangan',
    description: 'Pasangkan istilah penting dengan artinya.',
    icon: 'puzzle',
    to: '/media/game/matching',
  },
  quiz: {
    title: 'Kuis Tantangan',
    description: 'Delapan soal campuran untuk menguji pemahaman.',
    icon: 'brain',
    to: '/media/kuis',
  },
}
