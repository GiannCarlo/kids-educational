import type { Level, QuizQuestion } from '../types';

type Template = { question: string; letter?: string; correct: string; wrong: string };

// ── Level 1 · Letters ────────────────────────────────────────────────────────
const LETTER_TEMPLATES: Template[] = [
  { letter: 'A', question: 'A is for...?', correct: '🍎 Apple',      wrong: '🐻 Bear'       },
  { letter: 'B', question: 'B is for...?', correct: '🐻 Bear',       wrong: '🐱 Cat'        },
  { letter: 'C', question: 'C is for...?', correct: '🐱 Cat',        wrong: '🐶 Dog'        },
  { letter: 'D', question: 'D is for...?', correct: '🐶 Dog',        wrong: '🐘 Elephant'   },
  { letter: 'E', question: 'E is for...?', correct: '🐘 Elephant',   wrong: '🐟 Fish'       },
  { letter: 'F', question: 'F is for...?', correct: '🐟 Fish',       wrong: '🦒 Giraffe'    },
  { letter: 'G', question: 'G is for...?', correct: '🦒 Giraffe',    wrong: '🎩 Hat'        },
  { letter: 'H', question: 'H is for...?', correct: '🎩 Hat',        wrong: '🍦 Ice Cream'  },
  { letter: 'I', question: 'I is for...?', correct: '🍦 Ice Cream',  wrong: '🍹 Juice'      },
  { letter: 'J', question: 'J is for...?', correct: '🍹 Juice',      wrong: '🪁 Kite'       },
  { letter: 'K', question: 'K is for...?', correct: '🪁 Kite',       wrong: '🦁 Lion'       },
  { letter: 'L', question: 'L is for...?', correct: '🦁 Lion',       wrong: '🐒 Monkey'     },
  { letter: 'M', question: 'M is for...?', correct: '🐒 Monkey',     wrong: '🪺 Nest'       },
  { letter: 'N', question: 'N is for...?', correct: '🪺 Nest',       wrong: '🍊 Orange'     },
  { letter: 'O', question: 'O is for...?', correct: '🍊 Orange',     wrong: '🐷 Pig'        },
  { letter: 'P', question: 'P is for...?', correct: '🐷 Pig',        wrong: '👑 Queen'      },
  { letter: 'Q', question: 'Q is for...?', correct: '👑 Queen',      wrong: '🌈 Rainbow'    },
  { letter: 'R', question: 'R is for...?', correct: '🌈 Rainbow',    wrong: '☀️ Sun'        },
  { letter: 'S', question: 'S is for...?', correct: '☀️ Sun',        wrong: '🐯 Tiger'      },
  { letter: 'T', question: 'T is for...?', correct: '🐯 Tiger',      wrong: '☂️ Umbrella'   },
  { letter: 'U', question: 'U is for...?', correct: '☂️ Umbrella',   wrong: '🎻 Violin'     },
  { letter: 'V', question: 'V is for...?', correct: '🎻 Violin',     wrong: '🍉 Watermelon' },
  { letter: 'W', question: 'W is for...?', correct: '🍉 Watermelon', wrong: '🎹 Xylophone'  },
  { letter: 'X', question: 'X is for...?', correct: '🎹 Xylophone',  wrong: '🧶 Yarn'       },
  { letter: 'Y', question: 'Y is for...?', correct: '🧶 Yarn',       wrong: '🦓 Zebra'      },
  { letter: 'Z', question: 'Z is for...?', correct: '🦓 Zebra',      wrong: '🍎 Apple'      },
];

// ── Level 1 · Colors ─────────────────────────────────────────────────────────
const COLOR_TEMPLATES: Template[] = [
  { question: 'What color is an orange?',    correct: '🟠 Orange', wrong: '🟣 Purple'  },
  { question: 'What color is a banana?',     correct: '🟡 Yellow', wrong: '🔴 Red'     },
  { question: 'What color is grass?',        correct: '💚 Green',  wrong: '🔵 Blue'    },
  { question: 'What color is the sky?',      correct: '🔵 Blue',   wrong: '💚 Green'   },
  { question: 'What color is a tomato?',     correct: '🔴 Red',    wrong: '🟡 Yellow'  },
  { question: 'What color is snow?',         correct: '⚪ White',  wrong: '⚫ Black'   },
  { question: 'What color is a strawberry?', correct: '🔴 Red',    wrong: '🟠 Orange'  },
  { question: 'What color is a lemon?',      correct: '🟡 Yellow', wrong: '💚 Green'   },
  { question: 'What color is the sun?',      correct: '🟡 Yellow', wrong: '🔵 Blue'    },
  { question: 'What color is a blueberry?',  correct: '🔵 Blue',   wrong: '🟣 Purple'  },
  { question: 'What color is a carrot?',     correct: '🟠 Orange', wrong: '🔴 Red'     },
  { question: 'What color is a grape?',      correct: '🟣 Purple', wrong: '🔵 Blue'    },
  { question: 'What color is milk?',         correct: '⚪ White',  wrong: '🟡 Yellow'  },
  { question: 'What color is a flamingo?',   correct: '🩷 Pink',   wrong: '🔴 Red'     },
  { question: 'What color is coal?',         correct: '⚫ Black',  wrong: '⚪ White'   },
];

// ── Level 2 · Basic Math ──────────────────────────────────────────────────────
const BASIC_MATH_TEMPLATES: Template[] = [
  // Addition
  { question: '1 + 1 = ?',  correct: '2',  wrong: '3'  },
  { question: '2 + 2 = ?',  correct: '4',  wrong: '5'  },
  { question: '3 + 1 = ?',  correct: '4',  wrong: '3'  },
  { question: '4 + 2 = ?',  correct: '6',  wrong: '7'  },
  { question: '5 + 3 = ?',  correct: '8',  wrong: '9'  },
  { question: '6 + 1 = ?',  correct: '7',  wrong: '8'  },
  { question: '2 + 5 = ?',  correct: '7',  wrong: '6'  },
  { question: '3 + 4 = ?',  correct: '7',  wrong: '8'  },
  { question: '1 + 8 = ?',  correct: '9',  wrong: '10' },
  { question: '4 + 4 = ?',  correct: '8',  wrong: '7'  },
  { question: '3 + 6 = ?',  correct: '9',  wrong: '8'  },
  { question: '5 + 5 = ?',  correct: '10', wrong: '9'  },
  // Subtraction
  { question: '5 − 2 = ?',  correct: '3',  wrong: '2'  },
  { question: '6 − 3 = ?',  correct: '3',  wrong: '4'  },
  { question: '8 − 4 = ?',  correct: '4',  wrong: '3'  },
  { question: '7 − 2 = ?',  correct: '5',  wrong: '4'  },
  { question: '9 − 3 = ?',  correct: '6',  wrong: '5'  },
  { question: '4 − 1 = ?',  correct: '3',  wrong: '2'  },
  { question: '10 − 5 = ?', correct: '5',  wrong: '4'  },
  { question: '8 − 5 = ?',  correct: '3',  wrong: '4'  },
  { question: '7 − 4 = ?',  correct: '3',  wrong: '2'  },
  { question: '9 − 6 = ?',  correct: '3',  wrong: '4'  },
];

// ── Level 3 · Times Tables ────────────────────────────────────────────────────
const TIMES_TABLES_TEMPLATES: Template[] = [
  // Multiplication
  { question: '2 × 2 = ?',  correct: '4',  wrong: '6'  },
  { question: '2 × 3 = ?',  correct: '6',  wrong: '5'  },
  { question: '3 × 3 = ?',  correct: '9',  wrong: '8'  },
  { question: '4 × 2 = ?',  correct: '8',  wrong: '6'  },
  { question: '5 × 2 = ?',  correct: '10', wrong: '8'  },
  { question: '3 × 4 = ?',  correct: '12', wrong: '10' },
  { question: '6 × 2 = ?',  correct: '12', wrong: '10' },
  { question: '5 × 3 = ?',  correct: '15', wrong: '14' },
  { question: '4 × 4 = ?',  correct: '16', wrong: '14' },
  { question: '6 × 3 = ?',  correct: '18', wrong: '16' },
  { question: '7 × 2 = ?',  correct: '14', wrong: '12' },
  { question: '5 × 4 = ?',  correct: '20', wrong: '18' },
  // Division
  { question: '4 ÷ 2 = ?',  correct: '2',  wrong: '3'  },
  { question: '6 ÷ 2 = ?',  correct: '3',  wrong: '4'  },
  { question: '6 ÷ 3 = ?',  correct: '2',  wrong: '3'  },
  { question: '8 ÷ 2 = ?',  correct: '4',  wrong: '3'  },
  { question: '9 ÷ 3 = ?',  correct: '3',  wrong: '4'  },
  { question: '10 ÷ 2 = ?', correct: '5',  wrong: '4'  },
  { question: '12 ÷ 3 = ?', correct: '4',  wrong: '3'  },
  { question: '12 ÷ 4 = ?', correct: '3',  wrong: '4'  },
  { question: '15 ÷ 3 = ?', correct: '5',  wrong: '4'  },
  { question: '16 ÷ 4 = ?', correct: '4',  wrong: '3'  },
];

// ── Level 4 · Big Numbers ─────────────────────────────────────────────────────
const BIG_NUMBERS_TEMPLATES: Template[] = [
  // Larger addition
  { question: '12 + 15 = ?',  correct: '27',  wrong: '28'  },
  { question: '24 + 13 = ?',  correct: '37',  wrong: '36'  },
  { question: '45 + 32 = ?',  correct: '77',  wrong: '76'  },
  { question: '18 + 24 = ?',  correct: '42',  wrong: '43'  },
  { question: '35 + 27 = ?',  correct: '62',  wrong: '63'  },
  { question: '50 + 25 = ?',  correct: '75',  wrong: '76'  },
  { question: '63 + 18 = ?',  correct: '81',  wrong: '80'  },
  { question: '47 + 36 = ?',  correct: '83',  wrong: '84'  },
  // Larger subtraction
  { question: '30 − 15 = ?',  correct: '15',  wrong: '14'  },
  { question: '45 − 22 = ?',  correct: '23',  wrong: '24'  },
  { question: '50 − 25 = ?',  correct: '25',  wrong: '26'  },
  { question: '36 − 18 = ?',  correct: '18',  wrong: '17'  },
  { question: '100 − 50 = ?', correct: '50',  wrong: '49'  },
  { question: '84 − 37 = ?',  correct: '47',  wrong: '46'  },
  // Harder multiplication
  { question: '6 × 7 = ?',   correct: '42',  wrong: '43'  },
  { question: '8 × 7 = ?',   correct: '56',  wrong: '54'  },
  { question: '9 × 8 = ?',   correct: '72',  wrong: '70'  },
  { question: '7 × 6 = ?',   correct: '42',  wrong: '40'  },
  { question: '9 × 9 = ?',   correct: '81',  wrong: '79'  },
  { question: '8 × 8 = ?',   correct: '64',  wrong: '62'  },
  // Harder division
  { question: '24 ÷ 6 = ?',  correct: '4',   wrong: '3'   },
  { question: '36 ÷ 9 = ?',  correct: '4',   wrong: '5'   },
  { question: '42 ÷ 7 = ?',  correct: '6',   wrong: '5'   },
  { question: '56 ÷ 8 = ?',  correct: '7',   wrong: '6'   },
  { question: '63 ÷ 9 = ?',  correct: '7',   wrong: '8'   },
  { question: '48 ÷ 6 = ?',  correct: '8',   wrong: '7'   },
];

const BANK: Record<Level, Template[]> = {
  1: [...LETTER_TEMPLATES, ...COLOR_TEMPLATES],
  2: BASIC_MATH_TEMPLATES,
  3: TIMES_TABLES_TEMPLATES,
  4: BIG_NUMBERS_TEMPLATES,
};

// Divide video into (count + 1) equal slices and place one question per slice.
// e.g. 6-minute video, 6 questions → every ~51 s → triggers at 51, 102, 154, 205, 257, 308
// First trigger is always ≥ 30 s so it doesn't interrupt a 5-second intro.
function evenTriggers(duration: number, count: number): number[] {
  const interval = duration / (count + 1);
  return Array.from({ length: count }, (_, i) =>
    Math.max(30, Math.floor(interval * (i + 1))),
  );
}

export function generateLevelQuizzes(level: Level, count: number, duration: number): QuizQuestion[] {
  const bank     = BANK[level];
  const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, count);
  const triggers = evenTriggers(duration, count);

  return shuffled.map((t, i) => {
    const flip = Math.random() > 0.5;
    return {
      question:      t.question,
      letter:        t.letter,
      options:       flip ? [t.wrong, t.correct] : [t.correct, t.wrong],
      correctIndex:  flip ? 1 : 0,
      triggerAtSecond: triggers[i],
    };
  });
}

// Keep old signature for VideoList usage (quizzes on Video object aren't used by player anymore)
export function generateQuizzes(_category: string, _count = 3): QuizQuestion[] {
  return [];
}
