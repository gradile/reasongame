'use client'

import { useRef, useState } from 'react'
import { buildRound, type Question } from '@/lib/questions'
import { GameIntro } from '@/components/game/game-intro'
import { QuestionCard } from '@/components/game/question-card'
import { GameResults } from '@/components/game/game-results'

export type AnswerRecord = {
  question: Question
  selected: number | null
  correct: boolean
}

type Phase = 'intro' | 'playing' | 'finished'

export function Game() {
  const [phase, setPhase] = useState<Phase>('intro')
  const [questions, setQuestions] = useState<Question[]>([])
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerRecord[]>([])
  const lastSetRef = useRef<number | null>(null)
  const [bestScore, setBestScore] = useState<number | null>(null)
  const [previousBest, setPreviousBest] = useState<number | null>(null)

  function start() {
    const round = buildRound(lastSetRef.current)
    lastSetRef.current = round.setIndex
    setQuestions(round.questions)
    setIndex(0)
    setAnswers([])
    setPhase('playing')
  }

  function handleAnswered(record: AnswerRecord) {
    setAnswers((prev) => [...prev, record])
  }

  function handleNext() {
    if (index + 1 >= questions.length) {
      const score = answers.filter((a) => a.correct).length
      setPreviousBest(bestScore)
      setBestScore((best) => (best === null ? score : Math.max(best, score)))
      setPhase('finished')
    } else {
      setIndex((i) => i + 1)
    }
  }

  return (
    <section
      id="play"
      aria-labelledby="play-heading"
      className="scroll-mt-8 rounded-2xl bg-primary p-6 text-primary-foreground md:p-10"
    >
      <h2 id="play-heading" className="sr-only">
        Play reasoning-game
      </h2>
      {phase === 'intro' && <GameIntro onStart={start} />}
      {phase === 'playing' && questions[index] && (
        <QuestionCard
          key={questions[index].id}
          question={questions[index]}
          number={index + 1}
          total={questions.length}
          onAnswered={handleAnswered}
          onNext={handleNext}
        />
      )}
      {phase === 'finished' && <GameResults answers={answers} previousBest={previousBest} onRestart={start} />}
    </section>
  )
}
