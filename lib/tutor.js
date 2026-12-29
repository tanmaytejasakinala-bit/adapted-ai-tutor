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
  const clean = text.trim().replace(/^(?:what is|solve|calculate)\s+/i, "").replace(/[?.]$/, "").trim();
  const m = clean.match(
    /^(-?\d+)\s*\/\s*(\d+)\s*([+\-*x×÷/])\s*(-?\d+)\s*\/\s*(\d+)$/
  );
  if (!m) return null;
  const a = Number(m[1]);
  const b = Number(m[2]);
  const op = m[3];
  const c = Number(m[4]);
  const d = Number(m[5]);
  if (!b || !d) return "A fraction cannot have a denominator of zero.";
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
  const clean = text
    .trim()
    .replace(/^(?:solve(?: for x)?\s*:?|what is|if)\s+/i, "")
    .replace(/,\s*what is x\??$/i, "")
    .replace(/[?.]$/, "")
    .trim();
  const coefficient = (value) => value === "" || value === "+" ? 1 : value === "-" ? -1 : Number(value);
  const zeroCoefficient = (rhs) => rhs === 0 ? "Every value of x satisfies this equation." : "This equation has no solution.";

  // a(x + b) = c or a(x - b) = c
  let m = clean.match(/^([+-]?\d*)\s*\(\s*x\s*([+-])\s*(\d+)\s*\)\s*=\s*(-?\d+)$/);
  if (m) {
    const a = coefficient(m[1]);
    const b = Number(m[3]);
    const c = Number(m[4]);
    if (a === 0) return zeroCoefficient(c);
    const rhs = c / a;
    const x = m[2] === "+" ? rhs - b : rhs + b;
    const action = m[2] === "+" ? "Subtract" : "Add";
    return `1. Divide both sides by ${a}: x ${m[2]} ${b} = ${rhs}\n2. ${action} ${b} ${m[2] === "+" ? "from" : "to"} both sides.\n\nAnswer: x = ${x}`;
  }

  // ax + b = c, ax - b = c, or ax = c (including x = c)
  m = clean.match(/^([+-]?\d*)\s*x(?:\s*([+-])\s*(\d+))?\s*=\s*(-?\d+)$/);
  if (!m) return null;
  const a = coefficient(m[1]);
  const b = Number(m[3] || 0);
  const c = Number(m[4]);
  const rhs = m[2] === "+" ? c - b : c + b;
  if (a === 0) return zeroCoefficient(rhs);
  const x = rhs / a;
  const steps = m[2]
    ? `1. ${m[2] === "+" ? "Subtract" : "Add"} ${b} ${m[2] === "+" ? "from" : "to"} both sides: ${a}x = ${rhs}\n2. Divide both sides by ${a}: x = ${rhs} / ${a}`
    : `Divide both sides by ${a}: x = ${rhs} / ${a}`;
  return `${steps}\n\nAnswer: x = ${x}`;
}

function answerPercent(text) {
  const clean = text.trim().replace(/^(?:what is|find|calculate)\s+/i, "").replace(/[?.]$/, "").trim();
  const m = clean.match(/^(-?\d+(?:\.\d+)?)\s*%\s*(of|off)\s*(-?\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const p = Number(m[1]);
  const n = Number(m[3]);
  const value = (p / 100) * n;
  const nice = Number.isInteger(value) ? value : Math.round(value * 100) / 100;
  if (m[2] === "off") {
    if (p < 0 || p > 100 || n < 0) return "A discount must be between 0% and 100% of a non-negative price.";
    const remaining = Math.round((n - value) * 100) / 100;
    return `Discount: ${p}% of ${n} = ${nice}.\nSubtract the discount: ${n} − ${nice} = ${remaining}.\n\nAnswer: ${remaining}`;
  }
  return `Find ${p}% of ${n}:\n1. Write ${p}% as ${p}/100\n2. Multiply: (${p}/100) × ${n} = ${nice}\n\nAnswer: ${nice}`;
}

function answerTriangle(text) {
  if (!/triangle/.test(text)) return null;
  const withUnits = [...text.matchAll(/(-?\d+(?:\.\d+)?)\s*(?:°|degrees?\b)/g)].map(m => Number(m[1]));
  const allNumbers = (text.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  const nums = withUnits.length === 2 || (/isosceles/.test(text) && withUnits.length === 1) ? withUnits : allNumbers;
  if (/isosceles/.test(text) && /vertex angle/.test(text) && nums.length === 1) {
    const angle = nums[0];
    if (angle <= 0 || angle >= 180) return "A triangle's vertex angle must be greater than 0° and less than 180°.";
    const each = (180 - angle) / 2;
    return `The two base angles of an isosceles triangle are equal.\n1. Subtract the vertex angle: 180° − ${angle}° = ${180 - angle}°\n2. Divide by 2.\n\nAnswer: each base angle is ${each}°.`;
  }
  if (nums.length === 2) {
    const [a, b] = nums;
    const third = 180 - a - b;
    if (a <= 0 || b <= 0 || third <= 0) return "Those angles cannot form a triangle. Each angle must be positive, and the two known angles must add up to less than 180°.";
    return `The angles in a triangle add up to 180°.\n1. Add the known angles: ${a}° + ${b}° = ${a + b}°\n2. Subtract from 180°: 180° − ${a + b}° = ${third}°\n\nAnswer: the third angle is ${third}°.`;
  }
  return "The three interior angles of any triangle always add up to 180°. Tell me the two known angles, and I can find the missing angle.";
}

function conceptReminder(conceptId) {
  const concept = CONCEPT_MAP[conceptId];
  if (!concept) return null;
  return `For ${concept.name}, remember:\n${concept.lesson.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\nExample: ${concept.lesson.example}`;
}

export function answerDoubt(rawText, currentConceptId) {
  const text = String(rawText || "").trim();
  if (!text) return "Type a maths doubt and I'll solve it step by step.";
  // Keep arithmetic bounded and avoid silently rounding unsafe integers.
  if (text.length > 500 || /\d{7,}/.test(text)) return "Please use a shorter maths question with numbers of up to six digits.";
  const lower = text.toLowerCase().replace(/−/g, "-");

  const fraction = answerFraction(lower);
  if (fraction) return fraction;

  const linear = answerLinear(lower);
  if (linear) return linear;

  const percent = answerPercent(lower);
  if (percent) return percent;

  const triangle = answerTriangle(lower);
  if (triangle) return triangle;

  if (lower.includes("/") && /\d/.test(lower)) return "I can solve one operation between two fractions at a time, such as 3/4 + 1/2. Please separate longer expressions into individual steps.";
  if (lower.includes("=") && lower.includes("x")) return "Please enter a supported integer equation such as 2x + 3 = 11 or 3(x - 2) = 12.";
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
