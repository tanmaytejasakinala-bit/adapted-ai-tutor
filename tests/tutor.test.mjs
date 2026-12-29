import assert from "node:assert/strict";
import { test } from "node:test";
import { CONCEPTS, getDiagnosticQuestions, buildPractice, emptyMastery, masteryPercent, pickWeakestConcept, pickNextConcept } from "../lib/curriculum.js";
import { answerDoubt } from "../lib/tutor.js";

test("curriculum has unique questions and valid answer indices", () => {
  const questions = CONCEPTS.flatMap(c => c.questions);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const q of questions) {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length);
  }
  assert.equal(getDiagnosticQuestions().length, 5);
  assert.equal(new Set(getDiagnosticQuestions().map(q => q.conceptId)).size, CONCEPTS.length);
});
test("practice adapts to mastery", () => {
  for (const c of CONCEPTS) {
    assert.deepEqual(buildPractice(c.id, 49).map(q => q.difficulty), ["easy", "easy", "medium"]);
    assert.deepEqual(buildPractice(c.id, 50).map(q => q.difficulty), ["medium", "hard", "easy"]);
  }
  assert.deepEqual(buildPractice("unknown", 50), []);
});
test("mastery ranking and next concept", () => {
  const records = emptyMastery();
  records.fractions = { correct: 2, attempts: 3 };
  assert.equal(masteryPercent(records.fractions), 67);
  assert.equal(masteryPercent(records.linear), 0);
  assert.equal(pickWeakestConcept(records), "linear");
  assert.equal(pickNextConcept(records, "linear"), "percentages");
});
test("fraction arithmetic handles negative divisor, whole results and Unicode subtraction", () => {
  assert.match(answerDoubt("1/2 ÷ -1/2"), /Answer: -1$/);
  assert.match(answerDoubt("1/2 + 1/2"), /Answer: 1$/);
  assert.match(answerDoubt("1/2 − 1/2"), /Answer: 0$/);
  assert.match(answerDoubt("1/2 ÷ 0/3"), /divide by zero/);
});
test("zero coefficients do not produce Infinity or NaN", () => {
  assert.match(answerDoubt("0x = 4"), /no solution/);
  assert.match(answerDoubt("0x = 0"), /Every value/);
  assert.match(answerDoubt("0x + 2 = 2"), /Every value/);
  assert.match(answerDoubt("2x + 3 = 11"), /Answer: x = 4$/);
});
test("percent of and percent off are distinct", () => {
  assert.match(answerDoubt("15% of 200"), /Answer: 30$/);
  assert.match(answerDoubt("15% off 200"), /Answer: 170$/);
});
