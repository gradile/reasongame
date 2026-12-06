import { ArrowUpRight } from 'lucide-react'

const PROJECT_URL = ''

export function ProjectDetails() {
  return (
    <section aria-labelledby="details-heading" className="flex flex-col gap-8 border-t py-16">
      <h2 id="details-heading" className="sr-only">
        Project details
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-2">
        <DetailItem term="What it is">
          A site where you can get challenging questions about reasoning, logic and pattern
          detection. The questions are graded.
        </DetailItem>
        <DetailItem term="Why it matters">Just a site for entertainment purposes.</DetailItem>
        <DetailItem term="Where to see it">
          {PROJECT_URL ? (
            <a
              href={PROJECT_URL}
              className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4"
            >
              Visit reasoning-game
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <span>Link coming soon.</span>
          )}
        </DetailItem>
        <DetailItem term="Who made it">Gradile</DetailItem>
      </dl>
    </section>
  )
}

function DetailItem({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 bg-card p-8">
      <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{term}</dt>
      <dd className="font-heading text-xl leading-relaxed text-foreground text-pretty">{children}</dd>
    </div>
  )
}
