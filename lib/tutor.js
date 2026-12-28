import { CONCEPTS, CONCEPT_MAP, pickWeakestConcept } from "./curriculum.js";

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

function formatFraction(num, den) {
  if (den < 0) return formatFraction(-num, -den);
  if (den === 1) return `${num}`;
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  const sign = n < 0 ? "-" : "";
  const an = Math.abs(n);
  if (an > d) {
    const whole = Math.floor(an / d);
    const rem = an % d;
    return rem ? `${sign}${whole} ${rem}/${d}` : `${sign}${whole}`;
  }
  return `${sign}${an}/${d}`;
}

function answerFraction(text) {
  const m = text.match(
    /(-?\d+)\s*\/\s*(\d+)\s*([+\-*x×÷/])\s*(-?\d+)\s*\/\s*(\d+)/
  );
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  const op = m[3];
  const c = Number(m[4]);
  const d = Number(m[5]);
  if (!b || !d) return null;
  if (op === "+" || op === "-") {
    const lcm = Math.abs(b * d) / gcd(b, d);
    const na = a * (lcm / b);
    const nc = c * (lcm / d);
    const resNum = op === "+" ? na + nc : na - nc;
    const simplified = formatFraction(resNum, lcm);
    const mid = op === "+" ? `${na}/${lcm} + ${nc}/${lcm}` : `${na}/${lcm} − ${nc}/${lcm}`;
    return `Let's solve ${a}/${b} ${op === "+" ? "+" : "−"} ${c}/${d} step by step:\n1. Common denominator: ${lcm}\n2. Rewrite: ${a}/${b} = ${na}/${lcm}, ${c}/${d} = ${nc}/${lcm}\n3. ${mid} = ${resNum}/${lcm}${simplified !== `${resNum}/${lcm}` ? ` = ${simplified}` : ""}\n\nAnswer: ${simplified}`;
  }
  if (op === "*" || op === "x" || op === "×") {
    const resNum = a * c;
    const resDen = b * d;
    const simplified = formatFraction(resNum, resDen);
    return `Multiply numerators and denominators: (${a} × ${c}) / (${b} × ${d}) = ${resNum}/${resDen}${simplified !== `${resNum}/${resDen}` ? ` = ${simplified}` : ""}.\n\nAnswer: ${simplified}`;
  }
  if (op === "/" || op === "÷") {
    if (c === 0) return "You can't divide by zero — check the second fraction.";
    const resNum = a * d;
    const resDen = b * c;
    const simplified = formatFraction(resNum, resDen);
    return `Divide by a fraction by multiplying by its reciprocal: ${a}/${b} × ${d}/${c} = ${resNum}/${resDen}${simplified !== `${resNum}/${resDen}` ? ` = ${simplified}` : ""}.\n\nAnswer: ${simplified}`;
  }
  return null;
}

function answerLinear(text) {
  const clean = text.replace(/\s+/g, " ").replace(/−/g, "-");
  // ax + b = c or ax - b = c
  let m = clean.match(/(-?\d*)\s*x\s*([+\-])\s*(\d+)\s*=\s*(-?\d+)/);
  if (m) {
    const a = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
    const b = Number(m[3]);
    const c = Number(m[4]);
    const sign = m[2];
    const rhs = sign === "+" ? c - b : c + b;
    if (a === 0) return rhs === 0 ? "Every value of x satisfies this equation." : "This equation has no solution.";
    const x = rhs / a;
    const opWord = sign === "+" ? "Subtract" : "Add";
    return `Solve ${a === 1 ? "" : a}x ${sign} ${b} = ${c}:\n1. ${opWord} ${b} ${sign === "+" ? "from" : "to"} both sides: ${a === 1 ? "" : a}x = ${rhs}\n2. Divide both sides by ${a}: x = ${rhs} / ${a} = ${x}\n\nAnswer: x = ${x}`;
  }
  // ax = c
  m = clean.match(/(-?\d+)\s*x\s*=\s*(-?\d+)/);
  if (m) {
    const a = Number(m[1]);
    const c = Number(m[2]);
    if (a === 0) return c === 0 ? "Every value of x satisfies this equation." : "This equation has no solution.";
    const x = c / a;
    return `Divide both sides by ${a}: x = ${c} / ${a} = ${x}.\n\nAnswer: x = ${x}`;
  }
  // x + b = c / x - b = c
  m = clean.match(/(?:^|[^a-z0-9])x\s*([+\-])\s*(\d+)\s*=\s*(-?\d+)/);
  if (m) {
    const b = Number(m[2]);
    const c = Number(m[3]);
    const x = m[1] === "+" ? c - b : c + b;
    return `Move ${b} to the other side: x = ${c} ${m[1] === "+" ? "−" : "+"} ${b} = ${x}.\n\nAnswer: x = ${x}`;
  }
  return null;
}

function answerPercent(text) {
  const m = text.match(/(\d+(?:\.\d+)?)\s*%\s*(of|off)\s*(\d+(?:\.\d+)?)/);
  if (!m) return null;
  const p = Number(m[1]);
  const n = Number(m[3]);
  const value = (p / 100) * n;
  const nice = Number.isInteger(value) ? value : Math.round(value * 100) / 100;
  if (m[2] === "off") {
    const remaining = Math.round((n - value) * 100) / 100;
    return `Discount: ${p}% of ${n} = ${nice}.\nSubtract the discount: ${n} − ${nice} = ${remaining}.\n\nAnswer: ${remaining}`;
  }
  return `Find ${p}% of ${n}:\n1. Write ${p}% as ${p}/100\n2. Multiply: (${p}/100) × ${n} = ${nice}\n\nAnswer: ${nice}`;
}

function answerTriangle(text) {
  if (!/triangle|angle|degree|°/.test(text)) return null;
  const nums = (text.match(/\d+(?:\.\d+)?/g) || []).map(Number);
  if (nums.length >= 2) {
    const a = nums[0];
    const b = nums[1];
    const third = 180 - a - b;
    if (third > 0) {
      return `The angles in a triangle add up to 180°.\n1. Add the known angles: ${a}° + ${b}° = ${a + b}°\n2. Subtract from 180°: 180° − ${a + b}° = ${third}°\n\nAnswer: the third angle is ${third}°.`;
    }
  }
  return "The three interior angles of any triangle always add up to 180°. Add the two angles you know and subtract the total from 180° to find the missing one.";
}

function conceptReminder(conceptId) {
  const concept = CONCEPT_MAP[conceptId];
  if (!concept) return null;
  return `For ${concept.name}, remember:\n${concept.lesson.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nExample: ${concept.lesson.example}`;
}

export function answerDoubt(rawText, currentConceptId) {
  const text = String(rawText || "").trim();
  if (!text) return "Type a maths doubt and I'll solve it step by step.";
  const lower = text.toLowerCase().replace(/−/g, "-");

  const fraction = answerFraction(lower);
  if (fraction) return fraction;

  const linear = answerLinear(lower);
  if (linear) return linear;

  const percent = answerPercent(lower);
  if (percent) return percent;

  const triangle = answerTriangle(lower);
  if (triangle) return triangle;

  if (/fraction|denominator|numerator/.test(lower)) return conceptReminder("fractions");
  if (/equation|solve for x|linear/.test(lower)) return conceptReminder("linear");
  if (/percent|percentage|%/.test(lower)) return conceptReminder("percentages");
  if (/angle|triangle|geometry/.test(lower)) return conceptReminder("geometry");

  if (currentConceptId && conceptReminder(currentConceptId)) {
    return `Good question! Here's a quick reminder for today's topic:\n${conceptReminder(currentConceptId)}`;
  }

  const weakest = pickWeakestConcept(
    Object.fromEntries(CONCEPTS.map((c) => [c.id, { correct: 0, attempts: 0 }]))
  );
  return `I can solve Class 8 Maths doubts step by step — try one of these:\n• "What is 3/4 + 1/2?"\n• "Solve 2x + 3 = 11"\n• "15% of 200"\n• "Two angles of a triangle are 60 and 70 — find the third"\n\nOr tap an option above to continue today's ${CONCEPT_MAP[weakest].name} lesson.`;
}
