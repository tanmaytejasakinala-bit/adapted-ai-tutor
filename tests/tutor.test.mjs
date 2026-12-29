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
  assert.match(answerDoubt("20% of -50"), /Answer: -10$/);
  assert.match(answerDoubt("110% off 100"), /between 0% and 100%/);
});

test("solves bracketed and unit-coefficient linear equations", () => {
  assert.match(answerDoubt("Solve 3(x − 2) = 12."), /Answer: x = 6$/);
  assert.match(answerDoubt("If x + 5 = 12, what is x?"), /Answer: x = 7$/);
  assert.match(answerDoubt("-x = 7"), /Answer: x = -7$/);
  assert.match(answerDoubt("0(x + 2) = 0"), /Every value/);
  assert.match(answerDoubt("2x + 3 = 11.5"), /supported integer equation/);
  assert.match(answerDoubt("2x + 3 = 11 + 2"), /supported integer equation/);
});
test("validates triangle geometry and supports isosceles base angles", () => {
  assert.match(answerDoubt("An isosceles triangle has a vertex angle of 40°"), /each base angle is 70°/);
  assert.match(answerDoubt("Two angles of a triangle are 60 and 70"), /third angle is 50°/);
  assert.match(answerDoubt("Class 8 triangle angles are 60° and 90°"), /third angle is 30°/);
  assert.match(answerDoubt("Two angles of a triangle are 90° and 90°"), /cannot form a triangle/);
  assert.match(answerDoubt("Two angles of a triangle are -5° and 70°"), /cannot form a triangle/);
});
test("rejects unsafe, undefined and unsupported fraction expressions", () => {
  assert.match(answerDoubt("1/0 + 1/2"), /denominator of zero/);
  assert.match(answerDoubt("9999999999999/2 + 1/2"), /up to six digits/);
  assert.match(answerDoubt("1/2 + 1/4 + 1/8"), /one operation/);
  assert.match(answerDoubt("What is 1/2 + 1/4?"), /Answer: 3\/4$/);
});
