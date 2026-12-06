import { PatternGrid } from '@/components/pattern-grid'

export function Hero() {
  return (
    <section className="flex flex-col gap-12 py-16 md:flex-row md:items-center md:justify-between md:py-24">
      <div className="flex max-w-xl flex-col gap-6">
        <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">Project</p>
        <h1 className="font-heading text-5xl font-bold tracking-tight text-primary text-balance md:text-7xl">
          reasoning-game
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
          A site where you get challenging questions about reasoning, logic and pattern detection
          &mdash; and every answer is graded.
        </p>
        <a
          href="#play"
          className="inline-flex h-12 w-fit items-center rounded-lg bg-primary px-8 font-heading font-bold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Play now
        </a>
      </div>
      <PatternGrid />
    </section>
  )
}
