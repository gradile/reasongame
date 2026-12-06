'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { SECONDS_PER_QUESTION, type Question } from '@/lib/questions'
import type { AnswerRecord } from '@/components/game/game'

type Props = {
  question: Question
  number: number
  total: number
  onAnswered: (record: AnswerRecord) => void
  onNext: () => void
}

export function QuestionCard({ question, number, total, onAnswered, onNext }: Props) {
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION)
  const [selected, setSelected] = useState<number | null>(null)
  const [locked, setLocked] = useState(false)
  const nextRef = useRef<HTMLButtonElement>(null)

  function lock(choice: number | null) {
    if (locked) return
    setLocked(true)
    setSelected(choice)
    onAnswered({ question, selected: choice, correct: choice === question.answer })
  }

  useEffect(() => {
    if (locked) return
    if (timeLeft <= 0) {
      lock(null)
      return
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, locked])

  useEffect(() => {
    if (locked) nextRef.current?.focus()
  }, [locked])

  const timedOut = locked && selected === null
  const isCorrect = locked && selected === question.answer
  const progress = (timeLeft / SECONDS_PER_QUESTION) * 100

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-primary-foreground/70">
        <span>
          {number} / {total} &middot; {question.category}
        </span>
        <span aria-live="off" className={timeLeft <= 5 && !locked ? 'text-primary-foreground' : ''}>
          {timeLeft}s
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Time remaining"
        aria-valuemin={0}
        aria-valuemax={SECONDS_PER_QUESTION}
        aria-valuenow={timeLeft}
        className="h-1.5 w-full overflow-hidden rounded-full bg-primary-foreground/20"
      >
        <div
          className="h-full rounded-full bg-primary-foreground transition-[width] duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="font-heading text-2xl font-bold leading-snug text-pretty md:text-3xl">
        {question.prompt}
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        {question.options.map((option, i) => {
          const isAnswer = i === question.answer
          const isPicked = i === selected
          let state = 'border-primary-foreground/30 hover:border-primary-foreground hover:bg-primary-foreground/10'
          if (locked) {
            state = isAnswer
              ? 'border-primary-foreground bg-primary-foreground text-primary'
              : isPicked
                ? 'border-primary-foreground/60 line-through opacity-70'
                : 'border-primary-foreground/15 opacity-50'
          }
          return (
            <button
              key={option}
              type="button"
              disabled={locked}
              onClick={() => lock(i)}
              className={`flex min-h-14 items-center justify-between gap-3 rounded-lg border-2 px-5 py-3 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground disabled:cursor-default ${state}`}
            >
              <span>{option}</span>
              {locked && isAnswer && <Check className="size-5 shrink-0" aria-label="Correct answer" />}
              {locked && isPicked && !isAnswer && <X className="size-5 shrink-0" aria-label="Your answer" />}
            </button>
          )
        })}
      </div>

      {locked && (
        <div
          role="status"
          className="flex flex-col gap-4 border-t border-primary-foreground/20 pt-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-col gap-1">
            <p className="font-heading text-lg font-bold">
              {isCorrect ? 'Correct.' : timedOut ? "Time's up." : 'Not quite.'}
            </p>
            <p className="leading-relaxed text-primary-foreground/80 text-pretty">{question.explanation}</p>
          </div>
          <button
            ref={nextRef}
            type="button"
            onClick={onNext}
            className="h-11 shrink-0 rounded-lg bg-primary-foreground px-6 font-heading font-bold text-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
          >
            {number === total ? 'See my score' : 'Next question'}
          </button>
        </div>
      )}
    </div>
  )
}
