import { addDays, addMinutes, differenceInHours, endOfDay, format, isSameDay, isWithinInterval, startOfDay } from "date-fns";
import { IOvertimeRequest, IRosterShift, ShiftType } from "@/types";
import { parseApiDate, parseSiteDateTime } from "@/utils/dateFormet";
import { personName } from "@/utils/personName";

/** Roster weeks run Saturday to Friday. */
export const ROSTER_WEEK = { weekStartsOn: 6 } as const;

/** Nights in a row from which an officer is shown as a fatigue risk. */
export const NIGHT_LIMIT = 4;

export const SHIFT_TYPE_OPTIONS: { value: ShiftType; label: string; startTime: string; endTime: string }[] = [
  { value: "day", label: "Day", startTime: "06:00", endTime: "18:00" },
  { value: "night", label: "Night", startTime: "18:00", endTime: "06:00" },
  { value: "evening", label: "Evening", startTime: "14:00", endTime: "22:00" },
  { value: "swing", label: "Swing", startTime: "12:00", endTime: "20:00" },
];

export const POST_ROLE_OPTIONS = ["primary", "secondary", "relief"];

export const shiftStart = (shift: IRosterShift) => parseSiteDateTime(shift.shift_starts_at);
export const shiftEnd = (shift: IRosterShift) => parseSiteDateTime(shift.shift_ends_at);

/** One record that runs for more than a day, e.g. 17 to 30 December. */
export const isLongShift = (shift: IRosterShift) => differenceInHours(shiftEnd(shift), shiftStart(shift)) > 24;

/** A night shift belongs to the day it starts on; a long shift covers each of its days. */
export const coversDay = (shift: IRosterShift, day: Date) =>
  isLongShift(shift)
    ? isWithinInterval(day, { start: startOfDay(shiftStart(shift)), end: endOfDay(shiftEnd(shift)) })
    : isSameDay(shiftStart(shift), day);

/** True when any part of the shift falls on these days, including the morning after a night shift. */
export const overlapsDays = (shift: IRosterShift, start: Date, end: Date) =>
  shiftStart(shift) < endOfDay(end) && shiftEnd(shift) > startOfDay(start);

export const isCancelled = (shift: IRosterShift) => shift.status === "cancelled";
export const isUnfilled = (shift: IRosterShift) => !shift.user_id && !isCancelled(shift);

export const shiftCount = (count: number) => `${count} ${count === 1 ? "shift" : "shifts"}`;

/** Row name for shifts saved without a post. */
export const NO_POST = "No post";
export const postName = (shift: IRosterShift) => shift.assigned_tactical_post || NO_POST;

/** An empty box in the week view. */
export interface RosterSlot {
  post: string;
  day: Date;
}

/** What is ticked in "Select Shifts" mode. */
export interface RosterSelection {
  ids: number[];
  slots: RosterSlot[];
}

export const isSameSlot = (a: RosterSlot, b: RosterSlot) => a.post === b.post && isSameDay(a.day, b.day);
export const officerName = (shift: IRosterShift) => personName(shift.user) || `User #${shift.user_id}`;
export const shiftTypeLabel = (shift: IRosterShift) =>
  SHIFT_TYPE_OPTIONS.find((option) => option.value === shift.shift_type)?.label ?? shift.shift_type ?? "-";
export const shiftHours = (shift: IRosterShift) =>
  `${format(shiftStart(shift), "HH:mm")} - ${format(shiftEnd(shift), "HH:mm")}`;

export const periodText = (start: Date, end: Date) =>
  isSameDay(start, end) ? format(start, "EEE, MMM d") : `${format(start, "MMM d")} – ${format(end, "MMM d")}`;

export const shiftDaysText = (shift: IRosterShift) =>
  periodText(shiftStart(shift), isLongShift(shift) ? shiftEnd(shift) : shiftStart(shift));

/** Shift id → how many nights in a row the officer has worked, counting that shift. */
export const getNightStreaks = (shifts: IRosterShift[]) => {
  const key = (userId: number, day: Date) => `${userId}|${format(day, "yyyy-MM-dd")}`;
  const nights = shifts.filter(
    (shift) => shift.shift_type === "night" && shift.user_id && !isLongShift(shift) && !isCancelled(shift)
  );
  const worked = new Set(nights.map((shift) => key(shift.user_id!, shiftStart(shift))));

  return new Map(
    nights.map((shift) => {
      let streak = 1;
      while (worked.has(key(shift.user_id!, addDays(shiftStart(shift), -streak)))) streak++;
      return [shift.id, streak];
    })
  );
};

/** Warns about the first night past the consecutive night limit, or returns null. */
export const fatigueText = (dates: Date[]) => {
  let streak = 0;
  for (let i = 0; i < dates.length; i++) {
    streak = i > 0 && isSameDay(addDays(dates[i - 1], 1), dates[i]) ? streak + 1 : 1;
    if (streak > NIGHT_LIMIT) {
      return `Night ${streak} (${format(dates[i], "EEE d")}) exceeds the ${NIGHT_LIMIT} consecutive night limit. Consider a relief officer for ${format(dates[i], "MMM d")}.`;
    }
  }
  return null;
};

export const overtimeHours = (request: IOvertimeRequest) =>
  [request.preferred_time, request.end_time]
    .filter(Boolean)
    .map((time) => time!.slice(0, 5))
    .join(" - ");

export const formatHours = (hours: string) => {
  const value = Number(hours);
  return `${value} ${value === 1 ? "hr" : "hrs"}`;
};

/** An approved request that the roster has to be changed for. */
export interface RosterFocus {
  kind: "leave" | "overtime";
  userId: number;
  officer: string;
  /** First and last day, both included. */
  start: Date;
  end: Date;
  communityId?: number;
  overtime?: { hours: string; total: string; startsAt: Date; endsAt: Date };
}

/** The overtime overlaps the shift, or starts or ends right where the shift does. */
export const touchesOvertime = (shift: IRosterShift, { startsAt, endsAt }: NonNullable<RosterFocus["overtime"]>) =>
  shiftStart(shift) <= endsAt && shiftEnd(shift) >= startsAt;

/** The shift's hours already include all of the overtime. */
export const includesOvertime = (shift: IRosterShift, { startsAt, endsAt }: NonNullable<RosterFocus["overtime"]>) =>
  !isLongShift(shift) && shiftStart(shift) <= startsAt && shiftEnd(shift) >= endsAt;

export const isFocusShift = (shift: IRosterShift, focus?: RosterFocus | null) => {
  if (!focus || shift.user_id !== focus.userId || isCancelled(shift)) return false;
  return focus.overtime
    ? touchesOvertime(shift, focus.overtime) || coversDay(shift, focus.start)
    : overlapsDays(shift, focus.start, focus.end);
};

export const overtimeFocus = (request: IOvertimeRequest): RosterFocus => {
  const day = request.preferred_date.slice(0, 10);
  const startsAt = parseSiteDateTime(`${day}T${request.preferred_time}`);
  const endsAt = request.end_time
    ? parseSiteDateTime(`${day}T${request.end_time}`)
    : addMinutes(startsAt, Number(request.estimated_hours) * 60);

  return {
    kind: "overtime",
    userId: request.user_id,
    officer: personName(request.user) || `User #${request.user_id}`,
    start: parseApiDate(request.preferred_date),
    end: parseApiDate(request.preferred_date),
    communityId: request.community_id,
    overtime: {
      hours: overtimeHours(request),
      total: formatHours(request.estimated_hours),
      startsAt,
      endsAt: endsAt < startsAt ? addDays(endsAt, 1) : endsAt,
    },
  };
};
