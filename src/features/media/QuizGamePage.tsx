import { useState } from 'react'
import { GameShell } from '@/components/media/GameShell'
import { PlayQuestionCard } from '@/components/media/PlayQuestionCard'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Badge } from '@/components/ui/Badge'
import { quizPool, type GameQuestion } from '@/content/games'
import { useGameResult } from '@/hooks/useGameResult'
import { useGameSound } from '@/hooks/useGameSound'
import { shuffle, starsForCorrect } from '@/lib/games'
import type { OptionKey } from '@/types'

const QUESTION_COUNT = 8

function buildRound(): GameQuestion[] {
  return shuffle(quizPool).slice(0, QUESTION_COUNT)
}

export function QuizGamePage() {
  const [questions, setQuestions] = useState<GameQuestion[]>(buildRound)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<OptionKey | undefined>()
  const [checked, setChecked] = useState(false)
  const [correct, setCorrect] = useState(0)
  const { result, saving, finish, reset } = useGameResult('quiz')
  const { play } = useGameSound()

  const question = questions[index]
  const isLast = index === questions.length - 1

  const check = () => {
    setChecked(true)
    if (selected === question.answer) {
      setCorrect((value) => value + 1)
      play('correct')
    } else {
      play('wrong')
    }
  }

  const next = () => {
    if (isLast) {
      const score = Math.round((correct / questions.length) * 100)
      void finish({
        stars: starsForCorrect(correct, questions.length),
        score,
        correct,
        total: questions.length,
      })
      play('win')
      return
    }
    setIndex((value) => value + 1)
    setSelected(undefined)
    setChecked(false)
  }

  const replay = () => {
    setQuestions(buildRound())
    setIndex(0)
    setSelected(undefined)
    setChecked(false)
    setCorrect(0)
    reset()
  }

  return (
    <GameShell
      gameKey="quiz"
      title="Kuis Tantangan"
      description="Delapan soal campuran tentang desa, kota, dan glosarium. Jawab dengan teliti!"
      result={result}
      saving={saving}
      onReplay={replay}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary">
          Soal {index + 1} dari {questions.length}
        </Badge>
        <Badge variant="success">{correct} benar</Badge>
      </div>
      <ProgressBar value={((index + (checked ? 1 : 0)) / questions.length) * 100} className="mb-3" tone="accent" />

      <PlayQuestionCard
        question={question}
        selected={selected}
        onSelect={setSelected}
        checked={checked}
        onCheck={check}
        onNext={next}
        nextLabel={isLast ? 'Selesai' : 'Soal berikutnya'}
      />
    </GameShell>
  )
}
