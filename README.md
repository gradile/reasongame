# Reasoning Game

Reasoning Game is a browser-based quiz by Gradile. It challenges you to solve logic, arithmetic, and pattern detection questions under a time limit. The game is for entertainment and reasoning practice.

[Play Reasoning Game](https://reasongame.vercel.app)

## How to play

1. Select **Start the game** to begin a round of 12 multiple-choice questions.
2. Choose an answer within 20 seconds. The game shows an explanation after you answer or the timer expires.
3. Select **Next question** to continue. At the end, select **See my score** to review your total, category scores, and answers.
4. Select **Play again** for a different question set from the one you just played. Each round shuffles the question order and answer choices.

The game tracks your best score while the page stays open. Refreshing the page resets it.

## Run locally

Use Node.js 24 and pnpm 12.3.4, the pnpm version pinned in `package.json`.

```bash
git clone https://github.com/gradile/reasongame.git
cd reasongame
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The quiz runs in the browser and requires no database or environment variables.

To build and run the production version locally:

```bash
pnpm build
pnpm start
```

## Project structure

The app uses Next.js with the App Router, React, TypeScript, and Tailwind CSS.

| Path | Purpose |
| --- | --- |
| [`app/page.tsx`](app/page.tsx) | Main page and game entry point |
| [`app/globals.css`](app/globals.css) | Global styles and theme |
| [`components/game/`](components/game/) | Round state, countdown, answer feedback, and results |
| [`lib/questions.ts`](lib/questions.ts) | Question bank, timer setting, and round shuffling |

## Customize the quiz

Edit [`lib/questions.ts`](lib/questions.ts) to update the question bank or change `SECONDS_PER_QUESTION`. Each question has a unique ID, a category, a prompt, answer choices, a zero-based index for the correct choice, and an explanation. Keep the three sets the same length so each round matches the displayed question count.
