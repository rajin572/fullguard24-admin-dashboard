import { eachDayOfInterval } from "date-fns";

export const MAX_SHIFT_RANGE_DAYS = 90;

/** Every day from start to end (inclusive), without the weekdays in `skippedDays` (0 = Sunday). */
export const getShiftDates = (start?: Date, end?: Date, skippedDays: number[] = []) => {
  if (!start) return [];
  const last = end ?? start;
  if (last < start) return [];
  return eachDayOfInterval({ start, end: last }).filter((day) => !skippedDays.includes(day.getDay()));
};
