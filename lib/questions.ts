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

const SET_A: Question[] = [
  {
    id: 'a-logic-1',
    category: 'Logic',
    prompt: 'All bloops are razzies, and all razzies are lazzies. Are all bloops definitely lazzies?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 0,
    explanation: 'If every bloop is a razzie and every razzie is a lazzie, every bloop must be a lazzie.',
  },
  {
    id: 'a-logic-2',
    category: 'Logic',
    prompt: 'If it rains, the ground gets wet. The ground is wet. Did it necessarily rain?',
    options: ['Yes', 'No', 'Only in winter'],
    answer: 1,
    explanation: 'Something else could have made the ground wet. Assuming otherwise is affirming the consequent.',
  },
  {
    id: 'a-logic-3',
    category: 'Logic',
    prompt: 'Anna is taller than Ben. Ben is taller than Cara. Who is the shortest?',
    options: ['Anna', 'Ben', 'Cara', 'It cannot be determined'],
    answer: 2,
    explanation: 'Anna > Ben > Cara, so Cara is the shortest.',
  },
  {
    id: 'a-logic-4',
    category: 'Logic',
    prompt: 'Some cats are black. Tom is a cat. Is Tom black?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 2,
    explanation: '"Some" cats being black tells us nothing certain about any specific cat.',
  },
  {
    id: 'a-arith-1',
    category: 'Arithmetic',
    prompt: 'What is 17 × 6?',
    options: ['96', '102', '112', '107'],
    answer: 1,
    explanation: '17 × 6 = 60 + 42 = 102.',
  },
  {
    id: 'a-arith-2',
    category: 'Arithmetic',
    prompt: 'A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?',
    options: ['$0.10', '$0.05', '$0.01', '$0.15'],
    answer: 1,
    explanation: 'Ball = x, bat = x + 1.00. 2x + 1.00 = 1.10, so x = $0.05.',
  },
  {
    id: 'a-arith-3',
    category: 'Arithmetic',
    prompt: 'What is 15% of 80?',
    options: ['8', '10', '12', '15'],
    answer: 2,
    explanation: '10% of 80 is 8, 5% is 4, so 15% is 12.',
  },
  {
    id: 'a-arith-4',
    category: 'Arithmetic',
    prompt: 'If 5 machines make 5 widgets in 5 minutes, how long do 100 machines take to make 100 widgets?',
    options: ['100 minutes', '20 minutes', '5 minutes', '1 minute'],
    answer: 2,
    explanation: 'Each machine makes one widget in 5 minutes, so 100 machines make 100 widgets in 5 minutes.',
  },
  {
    id: 'a-pattern-1',
    category: 'Pattern detection',
    prompt: 'What comes next? 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '36'],
    answer: 1,
    explanation: 'The gaps grow by 2 each time (4, 6, 8, 10, 12), so 30 + 12 = 42.',
  },
  {
    id: 'a-pattern-2',
    category: 'Pattern detection',
    prompt: 'What comes next? 1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '16'],
    answer: 2,
    explanation: 'Each number is the sum of the two before it: 5 + 8 = 13.',
  },
  {
    id: 'a-pattern-3',
    category: 'Pattern detection',
    prompt: 'What comes next? J, F, M, A, M, J, ?',
    options: ['A', 'J', 'S', 'M'],
    answer: 1,
    explanation: 'These are the first letters of the months. After June comes July.',
  },
  {
    id: 'a-pattern-4',
    category: 'Pattern detection',
    prompt: 'What comes next? O, T, T, F, F, S, S, ?',
    options: ['E', 'N', 'T', 'S'],
    answer: 0,
    explanation: 'These are the first letters of One, Two, Three... Seven, so next is Eight.',
  },
]

const SET_B: Question[] = [
  {
    id: 'b-logic-1',
    category: 'Logic',
    prompt: 'No fish can fly. A gulp is a fish. Can a gulp fly?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 1,
    explanation: 'Since no fish can fly and a gulp is a fish, a gulp cannot fly.',
  },
  {
    id: 'b-logic-2',
    category: 'Logic',
    prompt: 'Tom is older than Sara. Sara is older than Leo. Is Leo older than Tom?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 1,
    explanation: 'Tom > Sara > Leo, so Leo is younger than Tom.',
  },
  {
    id: 'b-logic-3',
    category: 'Logic',
    prompt: 'Every square has four sides. This shape has four sides. Is it necessarily a square?',
    options: ['Yes', 'No', 'Only if it is blue'],
    answer: 1,
    explanation: 'Rectangles and other shapes also have four sides, so it is not necessarily a square.',
  },
  {
    id: 'b-logic-4',
    category: 'Logic',
    prompt: 'Every student in the class passed the test. Mia did not pass the test. Is Mia in the class?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 1,
    explanation: 'If Mia were in the class she would have passed. She did not, so she is not in the class.',
  },
  {
    id: 'b-arith-1',
    category: 'Arithmetic',
    prompt: 'What is 23 × 4?',
    options: ['82', '92', '96', '88'],
    answer: 1,
    explanation: '23 × 4 = 80 + 12 = 92.',
  },
  {
    id: 'b-arith-2',
    category: 'Arithmetic',
    prompt: 'What is 25% of 160?',
    options: ['32', '40', '45', '50'],
    answer: 1,
    explanation: '25% is one quarter, and 160 ÷ 4 = 40.',
  },
  {
    id: 'b-arith-3',
    category: 'Arithmetic',
    prompt: 'A train travels 60 km in 45 minutes. What is its speed in km/h?',
    options: ['75', '80', '90', '100'],
    answer: 1,
    explanation: '60 km in 3/4 of an hour means 60 ÷ 0.75 = 80 km/h.',
  },
  {
    id: 'b-arith-4',
    category: 'Arithmetic',
    prompt: 'What is 144 ÷ 12 + 3 × 2?',
    options: ['30', '18', '15', '24'],
    answer: 1,
    explanation: 'Division and multiplication come first: 12 + 6 = 18.',
  },
  {
    id: 'b-pattern-1',
    category: 'Pattern detection',
    prompt: 'What comes next? 1, 4, 9, 16, 25, ?',
    options: ['30', '34', '36', '49'],
    answer: 2,
    explanation: 'These are square numbers: 6 × 6 = 36.',
  },
  {
    id: 'b-pattern-2',
    category: 'Pattern detection',
    prompt: 'What comes next? 2, 3, 5, 7, 11, ?',
    options: ['12', '13', '15', '17'],
    answer: 1,
    explanation: 'These are prime numbers. The next prime after 11 is 13.',
  },
  {
    id: 'b-pattern-3',
    category: 'Pattern detection',
    prompt: 'What comes next? A, C, E, G, ?',
    options: ['H', 'I', 'J', 'K'],
    answer: 1,
    explanation: 'Every other letter of the alphabet is skipped, so after G comes I.',
  },
  {
    id: 'b-pattern-4',
    category: 'Pattern detection',
    prompt: 'What comes next? 64, 32, 16, 8, ?',
    options: ['0', '2', '4', '6'],
    answer: 2,
    explanation: 'Each number is half of the one before it: 8 ÷ 2 = 4.',
  },
]

const SET_C: Question[] = [
  {
    id: 'c-logic-1',
    category: 'Logic',
    prompt: 'In a race, you overtake the person in second place. What position are you in now?',
    options: ['First', 'Second', 'Third'],
    answer: 1,
    explanation: 'You take the place of the person you passed, so you are now second.',
  },
  {
    id: 'c-logic-2',
    category: 'Logic',
    prompt: 'Some doctors are runners. All runners are healthy. Are some doctors healthy?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 0,
    explanation: 'The doctors who are runners must be healthy, so at least some doctors are healthy.',
  },
  {
    id: 'c-logic-3',
    category: 'Logic',
    prompt: 'Box A is heavier than box B. Box C is lighter than box B. Which box is the heaviest?',
    options: ['Box A', 'Box B', 'Box C', 'It cannot be determined'],
    answer: 0,
    explanation: 'A > B > C, so box A is the heaviest.',
  },
  {
    id: 'c-logic-4',
    category: 'Logic',
    prompt: 'No reptiles have fur, and all snakes are reptiles. Do any snakes have fur?',
    options: ['Yes', 'No', 'It cannot be determined'],
    answer: 1,
    explanation: 'Every snake is a reptile and no reptile has fur, so no snake has fur.',
  },
  {
    id: 'c-arith-1',
    category: 'Arithmetic',
    prompt: 'What is 13 × 13?',
    options: ['156', '163', '169', '179'],
    answer: 2,
    explanation: '13 × 13 = 130 + 39 = 169.',
  },
  {
    id: 'c-arith-2',
    category: 'Arithmetic',
    prompt: 'A shirt costs $40 and is discounted by 20%. What is the new price?',
    options: ['$30', '$32', '$36', '$20'],
    answer: 1,
    explanation: '20% of $40 is $8, and $40 − $8 = $32.',
  },
  {
    id: 'c-arith-3',
    category: 'Arithmetic',
    prompt: 'It takes 3 people 6 hours to paint a fence. How long would 6 people take at the same rate?',
    options: ['12 hours', '3 hours', '6 hours', '2 hours'],
    answer: 1,
    explanation: 'Twice as many people finish in half the time: 6 ÷ 2 = 3 hours.',
  },
  {
    id: 'c-arith-4',
    category: 'Arithmetic',
    prompt: 'What is half of a quarter of 400?',
    options: ['25', '50', '100', '200'],
    answer: 1,
    explanation: 'A quarter of 400 is 100, and half of 100 is 50.',
  },
  {
    id: 'c-pattern-1',
    category: 'Pattern detection',
    prompt: 'What comes next? 3, 6, 12, 24, ?',
    options: ['36', '48', '30', '42'],
    answer: 1,
    explanation: 'Each number doubles: 24 × 2 = 48.',
  },
  {
    id: 'c-pattern-2',
    category: 'Pattern detection',
    prompt: 'What comes next? 1, 3, 6, 10, 15, ?',
    options: ['18', '20', '21', '25'],
    answer: 2,
    explanation: 'The gaps grow by 1 each time (2, 3, 4, 5, 6), so 15 + 6 = 21.',
  },
  {
    id: 'c-pattern-3',
    category: 'Pattern detection',
    prompt: 'What comes next? M, T, W, T, F, S, ?',
    options: ['S', 'M', 'T', 'F'],
    answer: 0,
    explanation: 'These are the first letters of the days of the week. After Saturday comes Sunday.',
  },
  {
    id: 'c-pattern-4',
    category: 'Pattern detection',
    prompt: 'What comes next? Z, X, V, T, ?',
    options: ['S', 'R', 'Q', 'P'],
    answer: 1,
    explanation: 'The alphabet goes backwards, skipping one letter each time: after T comes R.',
  },
]

export const QUESTION_SETS: Question[][] = [SET_A, SET_B, SET_C]

export const QUESTIONS_PER_ROUND = SET_A.length

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

const lastSeenOrder = new Map<string, string>()

function shuffleUnlike<T>(items: T[], key: string, toSignature: (items: T[]) => string): T[] {
  const previous = lastSeenOrder.get(key)
  let result = shuffle(items)
  while (items.length > 1 && toSignature(result) === previous) {
    result = shuffle(items)
  }
  lastSeenOrder.set(key, toSignature(result))
  return result
}

function shuffleOptions(question: Question): Question {
  const order = shuffleUnlike(
    question.options.map((_, i) => i),
    `options:${question.id}`,
    (o) => o.join(','),
  )
  return {
    ...question,
    options: order.map((i) => question.options[i]),
    answer: order.indexOf(question.answer),
  }
}

export function buildRound(previousSet: number | null): { setIndex: number; questions: Question[] } {
  const choices = QUESTION_SETS.map((_, i) => i).filter((i) => i !== previousSet)
  const setIndex = choices[Math.floor(Math.random() * choices.length)]
  const ordered = shuffleUnlike(QUESTION_SETS[setIndex], `set:${setIndex}`, (qs) =>
    qs.map((q) => q.id).join(','),
  )
  return { setIndex, questions: ordered.map(shuffleOptions) }
}
