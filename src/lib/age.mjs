// Dates here are plain { year, month (1-12), day } objects. Day counts go
// through Date.UTC so daylight-saving changes can't shift them.

export const MIN_YEAR = 1900;

const DAY_MS = 24 * 60 * 60 * 1000;

const toUTC = ({ year, month, day }) => Date.UTC(year, month - 1, day);

const daysBetween = (from, to) => Math.round((toUTC(to) - toUTC(from)) / DAY_MS);

export const daysInMonth = (year, month) =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();

// Moves a date by whole months, falling back to the last day of shorter
// months (31 Jan + 1 month = 28/29 Feb).
function addMonths({ year, month, day }, count) {
  const index = year * 12 + (month - 1) + count;
  const y = Math.floor(index / 12);
  const m = (index % 12) + 1;
  return { year: y, month: m, day: Math.min(day, daysInMonth(y, m)) };
}

export function getToday(now = new Date()) {
  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

/**
 * Validates the raw text of the three fields.
 * Returns { errors } when something is wrong, otherwise { errors: {}, date }.
 */
export function parseBirthDate(values, today = getToday()) {
  const errors = {};
  const date = {};

  for (const field of ["day", "month", "year"]) {
    const text = values[field].trim();
    if (!text) {
      errors[field] = `${field[0].toUpperCase()}${field.slice(1)} is required`;
    } else if (!/^\d+$/.test(text)) {
      errors[field] = "Must be a number";
    } else {
      date[field] = Number(text);
    }
  }

  const { day, month, year } = date;

  if (year > today.year) {
    errors.year = "Must be in the past";
  } else if (year < MIN_YEAR) {
    errors.year = `Must be ${MIN_YEAR} or later`;
  }
  if (month < 1 || month > 12) {
    errors.month = "Must be a valid month";
  }
  if (day < 1 || day > 31) {
    errors.day = "Must be a valid day";
  }

  if (Object.keys(errors).length === 0) {
    if (day > daysInMonth(year, month)) {
      errors.day = "Must be a valid day";
    } else if (daysBetween(date, today) < 0) {
      const field = month > today.month ? "month" : "day";
      errors[field] = "Must be in the past";
    }
  }

  return Object.keys(errors).length > 0 ? { errors } : { errors, date };
}

/** Weekday, and optionally the full date, in English: "Saturday". */
export const formatDate = (date, options = { weekday: "long" }) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(
    toUTC(date)
  );

/**
 * Exact calendar age, total days lived and the next birthday.
 * monthProgress is how far (0-1) today is through the current month of age.
 */
export function calculateAge(birth, today = getToday()) {
  let months = (today.year - birth.year) * 12 + (today.month - birth.month);
  if (daysBetween(addMonths(birth, months), today) < 0) {
    months -= 1;
  }

  const years = Math.floor(months / 12);
  const monthStart = addMonths(birth, months);
  const days = daysBetween(monthStart, today);
  const nextBirthday = addMonths(birth, (years + 1) * 12);

  return {
    years,
    months: months % 12,
    days,
    monthProgress: days / daysBetween(monthStart, addMonths(birth, months + 1)),
    totalDays: daysBetween(birth, today),
    isBirthday: years > 0 && months % 12 === 0 && days === 0,
    nextBirthday,
    daysToBirthday: daysBetween(today, nextBirthday),
    weekdayBorn: formatDate(birth),
  };
}
