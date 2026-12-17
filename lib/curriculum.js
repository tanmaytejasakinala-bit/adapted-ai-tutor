export const CONCEPTS = [
  {
    id: "fractions",
    name: "Fractions",
    short: "Add & subtract unlike fractions",
    lesson: {
      title: "Adding fractions with different denominators",
      steps: [
        "Find a common denominator for the two fractions.",
        "Convert each fraction to that denominator.",
        "Add the numerators and keep the denominator.",
        "Simplify the answer if possible.",
      ],
      example: "3/4 + 1/2  →  3/4 + 2/4 = 5/4 = 1¼",
      voice:
        "Let's add three-fourths and one-half. First, make the denominators the same. One-half is the same as two-fourths. Now add three-fourths plus two-fourths. That gives five-fourths, or one and one-fourth.",
    },
    questions: [
      {
        id: "frac-e1",
        difficulty: "easy",
        prompt: "What is 1/2 + 1/4?",
        options: ["3/4", "2/6", "1/6", "2/4"],
        answer: 0,
        hint: "Make the denominators the same: 1/2 = 2/4.",
        explanation: "1/2 = 2/4, so 2/4 + 1/4 = 3/4.",
      },
      {
        id: "frac-e2",
        difficulty: "easy",
        prompt: "What is 2/3 − 1/3?",
        options: ["1/3", "3/3", "1/6", "2/3"],
        answer: 0,
        hint: "The denominators are already the same — subtract the numerators.",
        explanation: "2/3 − 1/3 = (2 − 1)/3 = 1/3.",
      },
      {
        id: "frac-m1",
        difficulty: "medium",
        prompt: "What is 3/4 + 1/2?",
        options: ["1", "5/4", "4/6", "3/8"],
        answer: 1,
        hint: "1/2 = 2/4. Now add 3/4 + 2/4.",
        explanation: "3/4 + 2/4 = 5/4, which is 1¼.",
      },
      {
        id: "frac-h1",
        difficulty: "hard",
        prompt: "What is 2/3 + 3/4?",
        options: ["5/7", "17/12", "6/7", "5/12"],
        answer: 1,
        hint: "The common denominator of 3 and 4 is 12.",
        explanation: "2/3 = 8/12 and 3/4 = 9/12, so the sum is 17/12 = 1 5/12.",
      },
    ],
  },
  {
    id: "linear",
    name: "Linear equations",
    short: "Solve for x step by step",
    lesson: {
      title: "Solving simple linear equations",
      steps: [
        "Move the constant term to the other side by doing the same operation on both sides.",
        "Divide both sides by the coefficient of x.",
        "Check your answer by substituting it back into the equation.",
      ],
      example: "2x + 3 = 11  →  2x = 8  →  x = 4",
      voice:
        "Let's solve two x plus three equals eleven. First subtract three from both sides. That gives two x equals eight. Now divide both sides by two. So x equals four. Check: two times four plus three is eleven. Correct!",
    },
    questions: [
      {
        id: "lin-e1",
        difficulty: "easy",
        prompt: "If x + 5 = 12, what is x?",
        options: ["7", "17", "5", "12"],
        answer: 0,
        hint: "Subtract 5 from both sides.",
        explanation: "x = 12 − 5 = 7.",
      },
      {
        id: "lin-e2",
        difficulty: "easy",
        prompt: "If x − 3 = 4, what is x?",
        options: ["1", "7", "12", "−1"],
        answer: 1,
        hint: "Add 3 to both sides.",
        explanation: "x = 4 + 3 = 7.",
      },
      {
        id: "lin-m1",
        difficulty: "medium",
        prompt: "Solve 2x + 3 = 11.",
        options: ["4", "5", "7", "8"],
        answer: 0,
        hint: "First subtract 3, then divide by 2.",
        explanation: "2x = 8, so x = 4.",
      },
      {
        id: "lin-h1",
        difficulty: "hard",
        prompt: "Solve 3(x − 2) = 12.",
        options: ["2", "4", "6", "8"],
        answer: 2,
        hint: "Divide both sides by 3 first, then add 2.",
        explanation: "x − 2 = 4, so x = 6.",
      },
    ],
  },
  {
    id: "percentages",
    name: "Percentages",
    short: "Find a percent of a number",
    lesson: {
      title: "Finding a percentage of a number",
      steps: [
        "Write the percentage as a fraction over 100.",
        "Multiply it by the number.",
        "Simplify, or use a mental-math trick like 10% = divide by 10.",
      ],
      example: "20% of 150  →  (20/100) × 150 = 30",
      voice:
        "To find twenty percent of one hundred fifty, write twenty percent as twenty over one hundred. Multiply by one hundred fifty. One hundred fifty divided by five is thirty. So twenty percent of one hundred fifty is thirty.",
    },
    questions: [
      {
        id: "pct-e1",
        difficulty: "easy",
        prompt: "What is 10% of 50?",
        options: ["5", "10", "15", "25"],
        answer: 0,
        hint: "10% means divide by 10.",
        explanation: "50 ÷ 10 = 5.",
      },
      {
        id: "pct-e2",
        difficulty: "easy",
        prompt: "What is 50% of 80?",
        options: ["20", "40", "50", "80"],
        answer: 1,
        hint: "50% is the same as half.",
        explanation: "Half of 80 is 40.",
      },
      {
        id: "pct-m1",
        difficulty: "medium",
        prompt: "What is 25% of 80?",
        options: ["15", "20", "25", "40"],
        answer: 1,
        hint: "25% is one quarter.",
        explanation: "80 ÷ 4 = 20.",
      },
      {
        id: "pct-h1",
        difficulty: "hard",
        prompt: "What is 15% of 200?",
        options: ["15", "25", "30", "45"],
        answer: 2,
        hint: "10% of 200 is 20 and 5% of 200 is 10.",
        explanation: "20 + 10 = 30.",
      },
    ],
  },
  {
    id: "geometry",
    name: "Geometry — angles",
    short: "Angles in a triangle",
    lesson: {
      title: "Angles in a triangle add up to 180°",
      steps: [
        "Remember: the three interior angles of any triangle sum to 180°.",
        "Add the angles you already know.",
        "Subtract that sum from 180° to find the missing angle.",
      ],
      example: "60° + 70° + x = 180°  →  x = 50°",
      voice:
        "The three angles inside any triangle always add up to one hundred eighty degrees. If two angles are sixty and seventy degrees, they add up to one hundred thirty. Subtract that from one hundred eighty to get fifty degrees for the third angle.",
    },
    questions: [
      {
        id: "geo-e1",
        difficulty: "easy",
        prompt: "Two angles of a triangle are 60° and 60°. What is the third angle?",
        options: ["45°", "60°", "70°", "90°"],
        answer: 1,
        hint: "60 + 60 = 120. What is left from 180°?",
        explanation: "180° − 120° = 60°.",
      },
      {
        id: "geo-e2",
        difficulty: "easy",
        prompt: "Angles in any triangle add up to how many degrees?",
        options: ["90°", "180°", "270°", "360°"],
        answer: 1,
        hint: "Think of a straight line folded into a triangle.",
        explanation: "The interior angles of a triangle always sum to 180°.",
      },
      {
        id: "geo-m1",
        difficulty: "medium",
        prompt: "A triangle has angles 90° and 45°. What is the third angle?",
        options: ["30°", "45°", "60°", "90°"],
        answer: 1,
        hint: "90 + 45 = 135. Subtract from 180°.",
        explanation: "180° − 135° = 45°.",
      },
      {
        id: "geo-h1",
        difficulty: "hard",
        prompt: "An isosceles triangle has a vertex angle of 40°. What is each base angle?",
        options: ["50°", "60°", "70°", "80°"],
        answer: 2,
        hint: "The two base angles are equal. 180 − 40 = 140, then divide by 2.",
        explanation: "140° ÷ 2 = 70° for each base angle.",
      },
    ],
  },
];

export const CONCEPT_MAP = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));

export const DIAGNOSTIC_IDS = ["frac-e1", "frac-m1", "lin-e1", "pct-m1", "geo-m1"];

export function getQuestionById(id) {
  for (const concept of CONCEPTS) {
    const q = concept.questions.find((item) => item.id === id);
    if (q) return { ...q, conceptId: concept.id };
  }
  return null;
}

export function getDiagnosticQuestions() {
  return DIAGNOSTIC_IDS.map(getQuestionById).filter(Boolean);
}

export function buildPractice(conceptId, mastery) {
  const concept = CONCEPT_MAP[conceptId];
  if (!concept) return [];
  const byDiff = (d) => concept.questions.filter((q) => q.difficulty === d);
  const easy = byDiff("easy");
  const medium = byDiff("medium");
  const hard = byDiff("hard");
  if (mastery < 50) {
    return [...easy, ...medium].slice(0, 3);
  }
  return [medium[0], hard[0], easy[easy.length - 1]].filter(Boolean);
}

export function emptyMastery() {
  return Object.fromEntries(
    CONCEPTS.map((c) => [c.id, { correct: 0, attempts: 0 }])
  );
}

export function masteryPercent(record) {
  if (!record || record.attempts === 0) return 0;
  return Math.round((record.correct / record.attempts) * 100);
}

export function pickWeakestConcept(mastery) {
  let weakest = CONCEPTS[0].id;
  let lowest = Infinity;
  for (const c of CONCEPTS) {
    const pct = masteryPercent(mastery[c.id]);
    if (pct < lowest) {
      lowest = pct;
      weakest = c.id;
    }
  }
  return weakest;
}

export function pickNextConcept(mastery, excludeId) {
  const ranked = [...CONCEPTS]
    .filter((c) => c.id !== excludeId)
    .sort((a, b) => masteryPercent(mastery[a.id]) - masteryPercent(mastery[b.id]));
  return ranked[0]?.id || excludeId;
}
