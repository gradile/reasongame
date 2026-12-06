export type Category = 'Logic' | 'Arithmetic' | 'Pattern detection'

export type Question = {
  id: string
  category: Category
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

export const CATEGORIES: Category[] = ['Logic', 'Arithmetic', 'Pattern detection']

export const SECONDS_PER_QUESTION = 20

export const QUESTIONS: Question[] = [
  {
    id: 'logic-1',
    category: 'Logic',
    prompt: 'All bloops are razzies, and all razzies are lazzies. Are all bloops definitely lazzies?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 0,
    explanation: 'If every bloop is a razzie and every razzie is a lazzie, every bloop must be a lazzie.',
  },
  {
    id: 'logic-2',
    category: 'Logic',
    prompt: 'If it rains, the ground gets wet. The ground is wet. Did it necessarily rain?',
    options: ['Yes', 'No', 'Only in winter'],
    answer: 1,
    explanation: 'Something else could have made the ground wet. Assuming otherwise is affirming the consequent.',
  },
  {
    id: 'logic-3',
    category: 'Logic',
    prompt: 'Anna is taller than Ben. Ben is taller than Cara. Who is the shortest?',
    options: ['Anna', 'Ben', 'Cara', 'It cannot be determined'],
    answer: 2,
    explanation: 'Anna > Ben > Cara, so Cara is the shortest.',
  },
  {
    id: 'logic-4',
    category: 'Logic',
    prompt: 'Some cats are black. Tom is a cat. Is Tom black?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 2,
    explanation: '"Some" cats being black tells us nothing certain about any specific cat.',
  },
  {
    id: 'arith-1',
    category: 'Arithmetic',
    prompt: 'What is 17 × 6?',
    options: ['96', '102', '112', '107'],
    answer: 1,
    explanation: '17 × 6 = 60 + 42 = 102.',
  },
  {
    id: 'arith-2',
    category: 'Arithmetic',
    prompt: 'A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?',
    options: ['$0.10', '$0.05', '$0.01', '$0.15'],
    answer: 1,
    explanation: 'Ball = x, bat = x + 1.00. 2x + 1.00 = 1.10, so x = $0.05.',
  },
  {
    id: 'arith-3',
    category: 'Arithmetic',
    prompt: 'What is 15% of 80?',
    options: ['8', '10', '12', '15'],
    answer: 2,
    explanation: '10% of 80 is 8, 5% is 4, so 15% is 12.',
  },
  {
    id: 'arith-4',
    category: 'Arithmetic',
    prompt: 'If 5 machines make 5 widgets in 5 minutes, how long do 100 machines take to make 100 widgets?',
    options: ['100 minutes', '20 minutes', '5 minutes', '1 minute'],
    answer: 2,
    explanation: 'Each machine makes one widget in 5 minutes, so 100 machines make 100 widgets in 5 minutes.',
  },
  {
    id: 'pattern-1',
    category: 'Pattern detection',
    prompt: 'What comes next? 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '36'],
    answer: 1,
    explanation: 'The gaps grow by 2 each time (4, 6, 8, 10, 12), so 30 + 12 = 42.',
  },
  {
    id: 'pattern-2',
    category: 'Pattern detection',
    prompt: 'What comes next? 1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '16'],
    answer: 2,
    explanation: 'Each number is the sum of the two before it: 5 + 8 = 13.',
  },
  {
    id: 'pattern-3',
    category: 'Pattern detection',
    prompt: 'What comes next? J, F, M, A, M, J, ?',
    options: ['A', 'J', 'S', 'M'],
    answer: 1,
    explanation: 'These are the first letters of the months. After June comes July.',
  },
  {
    id: 'pattern-4',
    category: 'Pattern detection',
    prompt: 'What comes next? O, T, T, F, F, S, S, ?',
    options: ['E', 'N', 'T', 'S'],
    answer: 0,
    explanation: 'These are the first letters of One, Two, Three... Seven, so next is Eight.',
  },
]

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
