import assert from "node:assert/strict";
import test from "node:test";
import { isBelowSalaryFloor, parseSalary } from "../salary";

test("parses annual salary ranges with k shorthand", () => {
  const salary = parseSalary("$120k - $150k");

  assert.equal(salary.min, 120000);
  assert.equal(salary.max, 150000);
  assert.equal(salary.period, "year");
  assert.equal(isBelowSalaryFloor(salary, 110000), false);
});

test("annualizes hourly ranges", () => {
  const salary = parseSalary("$60 - $75 per hour");

  assert.equal(salary.min, 124800);
  assert.equal(salary.max, 156000);
  assert.equal(salary.period, "hour");
});

test("filters explicit salary ranges below the floor", () => {
  const salary = parseSalary("$80,000 - $95,000 per year");

  assert.equal(isBelowSalaryFloor(salary, 110000), true);
});
