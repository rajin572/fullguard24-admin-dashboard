# Rosters & Duty Shifts: API Integration

**Status:** 🎨 Design done for all screens, still on dummy data · **Last updated:** 2026-12-24
**API notes:** [Rosters & Duty Shifts APi.md](Rosters%20%26%20Duty%20Shifts%20APi.md) (its last section lists the 23 screenshots, saved in [assets/rosters-duty-shifts/](../assets/rosters-duty-shifts/))

## 0. Module rules (from the user)

1. Never use the name "Phoenix Park Village", even where a design shows it. Dummy data uses "Palm Grove Village 1".
2. The add and update shift APIs handle one shift. With a user ID the shift is assigned at once; without it a blank shift is saved.
3. The bulk API creates shifts for at most 90 days at a time.

## 1. Pages covered

Route: `/admin/rosters-shifts`. Components are in `src/Components/Dashboard/RostersShifts/`.

| Screen | File | Status |
|---|---|---|
| Day view | `RosterGrid/RosterGridTable.tsx` | 🎨 Matches the design |
| Week view | `RosterGrid/RosterWeekTable.tsx` | 🎨 Matches the design |
| Month view | `RosterGrid/RosterMonthGrid.tsx` | 🎨 No design received; built in the same style |
| Assign Officer to Post | `AssignShiftModal.tsx` | 🎨 Matches the design, does not save |
| Reassign Post | `ReassignShiftModal.tsx` | 🎨 Matches the design, does not save |
| Publish Roster | `PublishBroadcastModal.tsx` | 🎨 Matches the design, does not send |
| Leave Board, Book Leave | `LeaveBoard/`, `BookLeaveModal.tsx` | 🎨 Matches the design, does not save |
| Overtime, Log Overtime | `AdditionalDuty/`, `LogOvertimeModal.tsx` | 🎨 Matches the design, does not save |

## 2. Endpoints

None live. The parked code in `rostersShiftsApi.ts` uses guessed `/admin/rosters-shifts` paths and must be replaced with the real shift APIs.

## 3. How each flow works

- **Day view:** Reassign opens the reassign modal; Fill Shift opens the assign modal.
- **Week view:** Prev / Next move one week. Clicking a shift reassigns it; clicking an empty slot fills it for that day.
- **Month view:** each day shows filled, unfilled and unpublished counts. Clicking a day opens its week.
- **Assign:** without an end date it covers one day. "Repeat on" switches weekdays off inside the date range, up to 90 days.
- **Checks:** once an officer is chosen, the modal shows whether they have another shift or approved leave, and warns after 4 nights in a row. These are warnings only; they don't block saving.

## 4. Technical decisions

- Roster weeks run Saturday to Friday, as in the design.
- "Today" is fixed at 3 October 2026 (`DUMMY_TODAY`) so the dummy data matches the design.
- The availability and fatigue checks (`rosterChecks.ts`) read dummy data. The backend should do them when the API is wired.
- Marine Gate is unfilled in the day view but assigned in the week view, as in the designs: the officer is planned but missed check-in.
- Shared changes: `ReusableTable` headers accept any React node, and `FormDatePicker` has an optional `defaultMonth`.

## 5. Design changes

- Example values in the designs are placeholders, so they can't be saved by accident.
- Dates use a date picker. Required fields the designs did not mark now have an asterisk.
- "FullGuard" is written as "Gemini Secure", as in the rest of the app.

## 6. Verification done (2026-12-24)

Checked in a browser with a mocked login: every screen next to its design, validation in all forms, week and month navigation, officer conflicts, leave conflicts and the fatigue warning. Tables fit at 1440 px and scroll sideways on phones.

## 7. Open items

- [x] API screenshots received for shifts, leave and overtime (23).
- [ ] Confirm the shift paths with the backend: some use `roster`, others `roaster`, and update shift (`/v1/roster/{id}`) and bulk assign (`/v1/bulk-assign`) have no `communities` part.
- [ ] Body of update leave request: the screenshot shows the empty Params tab.
- [ ] APIs still needed: publish, payroll sync, availability check.
- [ ] Items 5 to 7 in the API notes are guard APIs copied from the Guards & Personnel notes; confirm or remove them.
- [ ] Confirm the month view, since no design was sent for it.

## 8. Discussion log

- **2026-12-24:** New designs received for the roster, leave and overtime screens.
