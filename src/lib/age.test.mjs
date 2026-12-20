import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateAge, parseBirthDate } from "./age.mjs";

const d = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
};
const ymd = (birth, today) => {
  const { years, months, days } = calculateAge(d(birth), d(today));
  return [years, months, days];
};
const parse = (day, month, year) =>
  parseBirthDate({ day, month, year }, d("2026-12-20"));

test("is exact on a birthday", () => {
  assert.deepEqual(ymd("2000-12-20", "2026-12-20"), [26, 0, 0]);
  assert.deepEqual(ymd("1960-12-20", "2026-12-20"), [66, 0, 0]);
});

test("the day before a birthday is still the previous year", () => {
  assert.deepEqual(ymd("2000-12-21", "2026-12-20"), [25, 11, 29]);
});

test("never reports 12 months", () => {
  assert.deepEqual(ymd("1990-01-01", "2026-12-20"), [36, 11, 19]);
});

test("handles a newborn", () => {
  assert.deepEqual(ymd("2026-12-20", "2026-12-20"), [0, 0, 0]);
  assert.equal(calculateAge(d("2026-12-20"), d("2026-12-20")).daysToBirthday, 365);
});

test("handles short months", () => {
  assert.deepEqual(ymd("2023-01-31", "2023-02-28"), [0, 1, 0]);
  assert.deepEqual(ymd("2023-01-31", "2023-03-01"), [0, 1, 1]);
});

test("leap-day birthdays fall on 28 Feb in common years", () => {
  assert.deepEqual(ymd("2000-02-29", "2023-02-28"), [23, 0, 0]);
  assert.deepEqual(ymd("2000-02-29", "2024-02-28"), [23, 11, 30]);
  assert.deepEqual(ymd("2000-02-29", "2024-02-29"), [24, 0, 0]);
});

test("counts total days and days to the next birthday", () => {
  const age = calculateAge(d("2000-12-25"), d("2026-12-20"));
  assert.equal(age.totalDays, 9491);
  assert.equal(age.daysToBirthday, 5);
  assert.deepEqual(age.nextBirthday, d("2026-12-25"));
  assert.equal(age.isBirthday, false);
});

test("recognises a birthday, but not the day of birth", () => {
  assert.equal(calculateAge(d("2000-12-20"), d("2026-12-20")).isBirthday, true);
  assert.equal(calculateAge(d("2026-12-20"), d("2026-12-20")).isBirthday, false);
});

test("knows the weekday and progress through the month", () => {
  const age = calculateAge(d("2000-01-01"), d("2026-04-16"));
  assert.equal(age.weekdayBorn, "Saturday");
  assert.equal(age.monthProgress, 0.5);
});

test("accepts valid dates, including today and padded numbers", () => {
  assert.deepEqual(parse("05", " 1 ", "1990").date, d("1990-1-5"));
  assert.deepEqual(parse("20", "12", "2026").date, d("2026-12-20"));
  assert.deepEqual(parse("29", "2", "2000").date, d("2000-2-29"));
});

test("reports every empty field", () => {
  assert.deepEqual(Object.keys(parse("", "", "").errors), ["day", "month", "year"]);
});

test("rejects impossible, non-numeric and future dates", () => {
  assert.ok(parse("29", "2", "2023").errors.day);
  assert.ok(parse("31", "4", "2000").errors.day);
  assert.ok(parse("0", "1", "2000").errors.day);
  assert.ok(parse("1", "0", "2000").errors.month);
  assert.ok(parse("-1", "1", "2000").errors.day);
  assert.ok(parse("abc", "1", "2000").errors.day);
  assert.ok(parse("1", "1", "90").errors.year);
  assert.ok(parse("1", "1", "2027").errors.year);
  assert.ok(parse("21", "12", "2026").errors.day);
});
