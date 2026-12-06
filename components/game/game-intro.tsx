import { CATEGORIES, QUESTIONS_PER_ROUND, SECONDS_PER_QUESTION } from '@/lib/questions'

export function GameIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-xl flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-widest text-primary-foreground/70">
          Ready?
        </p>
        <p className="font-heading text-3xl font-bold text-balance md:text-4xl">
          {QUESTIONS_PER_ROUND} questions. {SECONDS_PER_QUESTION} seconds each. One final score.
        </p>
        <ul className="flex flex-wrap gap-2" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <li
              key={c}
              className="rounded-full border border-primary-foreground/30 px-3 py-1 text-sm"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={onStart}
        className="h-12 shrink-0 rounded-lg bg-primary-foreground px-8 font-heading text-base font-bold text-primary transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
      >
        Start the game
      </button>
    </div>
  )
}
