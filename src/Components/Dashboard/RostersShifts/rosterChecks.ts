import { addDays, format, isSameDay, isWithinInterval, parseISO } from "date-fns";
import { IRosterGuard, IRosterPost } from "@/types";
import { DUMMY_LEAVES, DUMMY_TODAY, getDummyPlan, NIGHT_SHIFT } from "./mockData";

const NIGHT_LIMIT = 4;

export const lastName = (guard: IRosterGuard) => guard.name.split(" ").slice(-1)[0];
export const shortName = (guard: IRosterGuard) => `${guard.name[0]}. ${lastName(guard)}`;
export const guardLabel = (guard: IRosterGuard) => `Officer ${guard.name} (${guard.employeeId})`;

/** The first reason the guard can't take the post on these days, or null. */
export const findConflict = (guard: IRosterGuard, post: IRosterPost, dates: Date[], shiftType: string) => {
  for (const day of dates) {
    const label = format(day, "EEE, MMM d");
    const onLeave = DUMMY_LEAVES.some(
      (leave) =>
        leave.guardName === `Officer ${guard.name}` &&
        leave.status === "APPROVED" &&
        isWithinInterval(day, { start: parseISO(leave.startDate), end: parseISO(leave.endDate) })
    );
    if (onLeave) return `Officer ${lastName(guard)} is on approved leave on ${label}.`;

    const other = getDummyPlan(day).find(
      (shift) => shift.guard?._id === guard._id && shift.post._id !== post._id && shift.shiftType === shiftType
    );
    if (other) return `Officer ${lastName(guard)} is already assigned to ${other.post.name} on ${label}.`;
  }
  return null;
};

export const availabilityText = (guard: IRosterGuard, dates: Date[]) => {
  const first = format(dates[0], "MMM d");
  const last = format(dates[dates.length - 1], "MMM d");
  const period = dates.length > 1 ? `between ${first} – ${last}` : `on ${first}`;
  return `No overlapping shift or approved leave for Officer ${lastName(guard)} ${period}.`;
};

export const reassignText = (guard: IRosterGuard, dates: Date[]) => {
  if (dates.length > 1) return availabilityText(guard, dates);
  return isSameDay(dates[0], DUMMY_TODAY)
    ? `Officer ${lastName(guard)} has no shift tonight. Rest since last shift: ${guard.restHours} hrs.`
    : `Officer ${lastName(guard)} has no shift on ${format(dates[0], "EEE, MMM d")}.`;
};

/** Warns about the first night past the consecutive night limit, or returns null. */
export const fatigueText = (dates: Date[], shiftType: string) => {
  if (shiftType !== NIGHT_SHIFT) return null;
  let streak = 0;
  for (let i = 0; i < dates.length; i++) {
    streak = i > 0 && isSameDay(addDays(dates[i - 1], 1), dates[i]) ? streak + 1 : 1;
    if (streak > NIGHT_LIMIT) {
      return `Night ${streak} (${format(dates[i], "EEE d")}) exceeds the ${NIGHT_LIMIT} consecutive night limit. Consider a relief officer for ${format(dates[i], "MMM d")}.`;
    }
  }
  return null;
};
