import { Game } from '@/components/game/game'
import { Hero } from '@/components/hero'
import { ProjectDetails } from '@/components/project-details'

export default function Page() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col px-6">
      <header className="flex items-center justify-between py-6">
        <span className="font-heading text-lg font-bold text-primary">reasoning-game</span>
        <span className="text-sm text-muted-foreground">by Gradile</span>
      </header>
      <main className="flex flex-1 flex-col">
        <Hero />
        <Game />
        <ProjectDetails />
      </main>
      <footer className="border-t py-8 text-sm text-muted-foreground">
        Made by Gradile.
      </footer>
    </div>
  )
}
