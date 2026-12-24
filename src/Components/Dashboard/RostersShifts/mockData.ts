import { addDays, format, isSameDay, parseISO } from "date-fns";
import { ILeaveRecord, IOvertimeRecord, IRosterGuard, IRosterPost, IRosterShiftItem } from "@/types";

export const DUMMY_TODAY = parseISO("2026-10-03");

export const NIGHT_SHIFT = "Night (18:00 - 06:00)";
export const SHIFT_TYPES = [NIGHT_SHIFT, "Day (06:00 - 18:00)"];
export const SITES = ["Palm Grove Village 1", "St. Catherine Palms Estate", "Ocean Ridge Heights Estate"];

const guard = (id: number, name: string, restHours: number): IRosterGuard => ({
  _id: `guard-${id}`,
  name,
  employeeId: `FG-${id}`,
  restHours,
});

const STERLING = guard(1048, "Jerome Sterling", 12);
const CAMPBELL = guard(1052, "Dave Campbell", 12);
const TAYLOR = guard(1065, "Beverley Taylor", 12);
const POWELL = guard(1077, "Christopher Powell", 12);
const DAWKINS = guard(1081, "Natalie Dawkins", 12);
const BLAKE = guard(1094, "Rohan Blake", 26);
const FARQUHARSON = guard(1104, "Omar Farquharson", 36);
const DRUMMOND = guard(1112, "Troy Drummond", 24);
const BLAIR = guard(1118, "Marlon Blair", 48);
const BENNETT = guard(1121, "Marcus Bennett", 30);

export const DUMMY_ROSTER_GUARDS = [
  STERLING, CAMPBELL, TAYLOR, POWELL, DAWKINS, BLAKE, FARQUHARSON, DRUMMOND, BLAIR, BENNETT,
];

const post = (id: string, name: string, site: string, postType: string, isArmed = false): IRosterPost => ({
  _id: id,
  name,
  site,
  postType,
  postRole: "Primary Post",
  standingOrders: "v4.2 (Signed)",
  isArmed,
});

const MARINE_GATE = post("post-5", "Marine Gate Post", SITES[2], "Gate Security", true);

/** Saturday to Friday. */
const WEEK_PATTERN: { post: IRosterPost; guards: (IRosterGuard | null)[] }[] = [
  {
    post: post("post-1", "Main Gate 1 (Bravo) Controller", SITES[0], "Gate Security"),
    guards: [CAMPBELL, CAMPBELL, CAMPBELL, CAMPBELL, CAMPBELL, BLAKE, BLAKE],
  },
  {
    post: post("post-2", "Mobile Armed Response Alpha", SITES[0], "Mobile Patrol", true),
    guards: [STERLING, DRUMMOND, DRUMMOND, DRUMMOND, STERLING, STERLING, STERLING],
  },
  {
    post: post("post-3", "Operations Supervisor", SITES[0], "Supervision"),
    guards: [TAYLOR, TAYLOR, TAYLOR, TAYLOR, TAYLOR, BLAIR, BLAIR],
  },
  {
    post: post("post-4", "Gate 2 Commercial Entry", SITES[0], "Gate Security"),
    guards: [POWELL, POWELL, POWELL, POWELL, POWELL, POWELL, null],
  },
  {
    post: MARINE_GATE,
    guards: [FARQUHARSON, FARQUHARSON, FARQUHARSON, FARQUHARSON, FARQUHARSON, null, null],
  },
  {
    post: post("post-6", "Main Gate Spanish Town", SITES[1], "Gate Security"),
    guards: [DAWKINS, DAWKINS, DAWKINS, DAWKINS, DAWKINS, DAWKINS, DAWKINS],
  },
];

export const DUMMY_POSTS = WEEK_PATTERN.map((row) => row.post);

/** The planned roster for one day, one shift per post. */
export const getDummyPlan = (day: Date): IRosterShiftItem[] =>
  WEEK_PATTERN.map((row) => {
    const date = format(day, "yyyy-MM-dd");
    const assigned = row.guards[(day.getDay() + 1) % 7];
    const isToday = isSameDay(day, DUMMY_TODAY);
    const isThisWeek = day >= DUMMY_TODAY && day < addDays(DUMMY_TODAY, 7);
    return {
      _id: `${row.post._id}-${date}`,
      post: row.post,
      date,
      guard: assigned,
      shiftType: NIGHT_SHIFT,
      shiftHours: "18:00 - 06:00",
      status: !assigned ? "UNFILLED" : day <= DUMMY_TODAY ? "CHECKED_IN" : "SCHEDULED",
      isPublished: day < DUMMY_TODAY || (isThisWeek && row.post !== MARINE_GATE),
      consecutiveNights: isToday && assigned === STERLING ? 4 : undefined,
    };
  });

/** Today as it is running: the Marine Gate officer never checked in, so the post counts as unfilled. */
export const DUMMY_TODAY_SHIFTS: IRosterShiftItem[] = getDummyPlan(DUMMY_TODAY).map((shift) =>
  shift.post === MARINE_GATE ? { ...shift, guard: null, status: "UNFILLED" } : shift
);

export const DUMMY_LEAVES: ILeaveRecord[] = [
  {
    _id: "leave-1",
    guardName: "Officer Marcus Bennett",
    site: "Palm Grove Village 1",
    leaveType: "Vacation",
    startDate: "2026-10-05",
    endDate: "2026-10-19",
    days: 14,
    rosterImpact: "Coverage Arranged",
    approver: "Operations Manager H. Sterling",
    status: "APPROVED",
  },
  {
    _id: "leave-2",
    guardName: "Officer Sean Higgins",
    site: "St. Catherine Palms Estate",
    leaveType: "Sick",
    startDate: "2026-10-02",
    endDate: "2026-10-04",
    days: 3,
    rosterImpact: "Overtime Needed",
    approver: "Head of Security Lt. M. Sterling",
    status: "APPROVED",
  },
  {
    _id: "leave-3",
    guardName: "Officer Tanesha Hall",
    site: "Ocean Ridge Heights Estate",
    leaveType: "Maternity",
    startDate: "2026-10-01",
    endDate: "2026-12-24",
    days: 84,
    rosterImpact: "Coverage Arranged",
    approver: "HR Director K. Reynolds",
    status: "APPROVED",
  },
];

export const DUMMY_OVERTIME: IOvertimeRecord[] = [
  {
    _id: "ot-1",
    guardName: "Officer Jerome Sterling",
    site: "Palm Grove Village 1",
    date: "2026-10-02",
    scheduledShift: "18:00 - 06:00 (12 hrs)",
    extraHours: "+4 hrs",
    justification: "Emergency response holding perimeter during suspicious activity.",
    payrollSync: "QUEUED_FOR_PAYROLL",
    approval: "APPROVED",
  },
  {
    _id: "ot-2",
    guardName: "Officer Natalie Dawkins",
    site: "St. Catherine Palms Estate",
    date: "2026-10-01",
    scheduledShift: "06:00 - 18:00 (12 hrs)",
    extraHours: "+3 hrs",
    justification: "Relief guard delay due to road construction on Spanish Town bypass.",
    payrollSync: "QUEUED_FOR_PAYROLL",
    approval: "APPROVED",
  },
];

export const DUMMY_FATIGUE_ALERT =
  "1 post at Ocean Ridge Heights (Marine Gate) is unfilled due to missing check-in. Officer Jerome Sterling is on a 4th consecutive night shift (Fatigue Rule triggered).";
