import { WeekOffsetEnum } from "@/types/date";

export const toDateString = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const getWeekDateTimes = (daysOfWeek: number[]): string[] => {
  // Start of the week (Sunday) for the reference date
  const { startOfWeek } = getWeekRange();

  return daysOfWeek.map((day) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + day);
    return toDateString(date);
  });
};
// weekStartsOn: 0 = Sunday
export const getStartOfWeek = (date: string | Date, weekStartsOn = 0) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const diff = (d.getDay() - weekStartsOn + 7) % 7;
  d.setDate(d.getDate() - diff);
  return d;
};

export const getWeekRange = () => {
  const today = new Date();
  const SATURDAY_DAY_ID = 6;

  const startOfWeek = getStartOfWeek(today);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + SATURDAY_DAY_ID);

  return {
    startOfWeek,
    endOfWeek,
  };
};

/**
 * Serialize a list of weekdays (0-6) into a JSON string.
 * Validates, removes duplicates, and sorts so equal sets always
 * produce the same string.
 */
export const serializeWeekdays = (days: number[]) => {
  if (!Array.isArray(days)) {
    throw new TypeError("days must be an array");
  }
  if (!days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6)) {
    throw new RangeError("each day must be an integer between 0 and 6");
  }
  return JSON.stringify([...new Set(days)].sort((a, b) => a - b));
};

/**
 * Deserialize a JSON string back into a sorted array of weekdays.
 * Returns an empty array if the value is null/empty.
 */
export const deserializeWeekdays = (json: string) => {
  const days = JSON.parse(json);
  if (
    !Array.isArray(days) ||
    !days.every((d) => Number.isInteger(d) && d >= 0 && d <= 6)
  ) {
    throw new Error(`Invalid weekdays value: ${json}`);
  }
  return days;
};

export function getWeekOffset(
  date: string,
  now = new Date(),
  weekStartsOn = 1,
) {
  const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;
  const diff =
    getStartOfWeek(date, weekStartsOn).getTime() -
    getStartOfWeek(now, weekStartsOn).getTime();
  const offset = Math.round(diff / MS_PER_WEEK); // round absorbs DST shifts
  switch (offset) {
    case WeekOffsetEnum.THIS_WEEK:
      return WeekOffsetEnum.THIS_WEEK;
    case WeekOffsetEnum.NEXT_WEEK:
      return WeekOffsetEnum.NEXT_WEEK;
    case WeekOffsetEnum.LAST_WEEK:
      return WeekOffsetEnum.LAST_WEEK;
    default:
      return null; // more than one week away
  }
}
