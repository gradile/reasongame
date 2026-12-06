import { CATEGORIES } from '@/lib/questions'
import type { AnswerRecord } from '@/components/game/game'

function bestScoreMessage(score: number, total: number, previousBest: number | null) {
  if (previousBest === null) return { highlight: true, text: `First round done. Your best score is now ${score}/${total}.` }
  if (score > previousBest) return { highlight: true, text: `New best score! You beat your previous best of ${previousBest}/${total}.` }
  if (score === previousBest) return { highlight: false, text: `You matched your best score of ${previousBest}/${total}.` }
  return { highlight: false, text: `Your best score is ${previousBest}/${total}. Play again to beat it.` }
}

export function GameResults({
  answers,
  previousBest,
  onRestart,
}: {
  answers: AnswerRecord[]
  previousBest: number | null
  onRestart: () => void
}) {
  const score = answers.filter((a) => a.correct).length
  const total = answers.length
  const percent = total ? Math.round((score / total) * 100) : 0
  const best = bestScoreMessage(score, total, previousBest)

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-widest text-primary-foreground/70">
            Final score
          </p>
          <p className="font-heading text-6xl font-bold md:text-8xl">
            {score}
            <span className="text-primary-foreground/50">/{total}</span>
          </p>
          <p className="text-primary-foreground/80">{percent}% correct</p>
          <p
            role="status"
            className={
              best.highlight
                ? 'mt-2 w-fit rounded-md bg-primary-foreground px-3 py-1.5 font-heading font-bold text-primary'
                : 'mt-2 font-heading font-bold text-primary-foreground'
            }
          >
            {best.text}
          </p>
        </div>
        <button
          type="button"
          onClick={onRestart}
          className="h-12 shrink-0 rounded-lg bg-primary-foreground px-8 font-heading text-base font-bold text-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
        >
          Play again
        </button>
      </div>

      <dl className="grid gap-px overflow-hidden rounded-xl bg-primary-foreground/20 md:grid-cols-3">
        {CATEGORIES.map((category) => {
          const inCategory = answers.filter((a) => a.question.category === category)
          const correct = inCategory.filter((a) => a.correct).length
          return (
            <div key={category} className="flex flex-col gap-1 bg-primary p-5">
              <dt className="font-mono text-xs uppercase tracking-widest text-primary-foreground/70">
                {category}
              </dt>
              <dd className="font-heading text-2xl font-bold">
                {correct}/{inCategory.length}
              </dd>
            </div>
          )
        })}
      </dl>

      <ol className="flex flex-col gap-3" aria-label="Answer review">
        {answers.map(({ question, selected, correct }, i) => (
          <li
            key={question.id}
            className="flex flex-col gap-1 border-b border-primary-foreground/15 pb-3 md:flex-row md:items-baseline md:justify-between md:gap-6"
          >
            <span className="leading-relaxed">
              <span className="font-mono text-primary-foreground/60">{i + 1}. </span>
              {question.prompt}
            </span>
            <span className="shrink-0 text-sm text-primary-foreground/80">
              {correct
                ? 'Correct'
                : selected === null
                  ? `Time's up · ${question.options[question.answer]}`
                  : `Answer: ${question.options[question.answer]}`}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
