import type { ComponentType } from 'react'
import { useParams } from 'react-router-dom'
import { WheelGame } from '@/features/media/games/WheelGame'
import { DetectiveGame } from '@/features/media/games/DetectiveGame'
import { MatchingGame } from '@/features/media/games/MatchingGame'
import { NotFoundPage } from '@/features/home/NotFoundPage'

const gameComponents: Record<string, ComponentType> = {
  wheel: WheelGame,
  detective: DetectiveGame,
  matching: MatchingGame,
}

export function MediaGamePage() {
  const { gameKey } = useParams<{ gameKey: string }>()
  const Game = gameKey ? gameComponents[gameKey] : undefined

  if (!Game) return <NotFoundPage />
  return <Game />
}
