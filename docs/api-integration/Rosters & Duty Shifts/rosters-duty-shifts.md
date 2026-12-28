# Rosters & Duty Shifts: API Integration

**Status:** ✅ Shifts, leave review and overtime review live and tested on the real backend · **Last updated:** 2026-12-28
**API notes:** [Rosters & Duty Shifts APi.md](Rosters%20%26%20Duty%20Shifts%20APi.md) (its last section lists the 23 screenshots, saved in [assets/rosters-duty-shifts/](../assets/rosters-duty-shifts/))

## 0. Module rules (from the user)

1. The API decides the UI: add what the API needs and remove what it doesn't have, even where the design shows it.
2. Never use the name "Phoenix Park Village", even where a design shows it.
3. The add and update shift APIs handle one shift. With a user ID the shift is assigned at once; without it a blank shift is saved.
4. The bulk API creates shifts for at most 90 days at a time.
5. `community_id` is always required for the shift list.
6. Adding, updating and deleting leave or overtime requests is **not** done in the admin dashboard. Admins only view and review them.
7. Approving **leave** opens the roster on those dates, outlines the officer's shifts and says they must be unassigned. Rejecting does nothing else.
8. Approving **overtime** opens the roster with a message to update that officer's shift. Rejecting does nothing else.

## 1. Pages covered

Route: `/admin/rosters-shifts` (`src/pages/RostersShifts/RostersShiftsPage.tsx`). Components are in `src/Components/Dashboard/RostersShifts/`.

| Screen | File | Status |
|---|---|---|
| Roster (site select, day / week / month, selection, confirms) | `RosterGrid/RosterBoard.tsx` | ✅ Live |
| Day, week and month views | `RosterGrid/RosterGridTable.tsx`, `RosterWeekTable.tsx`, `RosterMonthGrid.tsx` | ✅ Live |
| Message after an approval | `RosterGrid/RosterFocusBanner.tsx` | ✅ Live |
| Add / edit shift (single and repeated) | `ShiftFormModal.tsx` | ✅ Live |
| Assign / reassign officer | `AssignOfficerModal.tsx` | ✅ Live |
| Shift details | `ShiftDetailsModal.tsx` | ✅ Live |
| Leave Board | `LeaveBoard/LeaveBoard.tsx` | ✅ Live |
| Additional Duty / Overtime | `AdditionalDuty/OvertimeBoard.tsx` | ✅ Live |

## 2. Endpoints

All in `src/redux/features/rostersShifts/rostersShiftsApi.ts`, Bearer token, form-data bodies. The mix of `roster` and `roaster` is really how the backend routes are named (checked on 2026-12-27).

| Hook | Method + URL | Body / params |
|---|---|---|
| `useGetRosterQuery` | GET `/v1/communities/roster/list` | `community_id`, `from`, `to` (returns every shift that overlaps the range) |
| `useGetShiftQuery` | GET `/v1/communities/roaster/{id}` | - |
| `useCreateShiftMutation` | POST `/v1/communities/roster` | `community_id`, `designation`, `assigned_tactical_post`, `post_role`, `shift_type`, `shift_label`, `shift_starts_at`, `shift_ends_at`, optional `user_id` |
| `useCreateBulkShiftsMutation` | POST `/v1/communities/roster/bulk` | Same details plus `start_date`, `end_date`, `start_time`, `end_time` (`H:i`), `off_days[]` |
| `useUpdateShiftMutation` | POST `/v1/roster/{id}` + `_method=PUT` | Same details, `user_id` (empty removes the officer), `reassign_reason` |
| `useBulkAssignShiftsMutation` | POST `/v1/bulk-assign` | `shift_ids[]`, `user_id`, optional `reassign_reason` |
| `useUnassignShiftMutation` | PUT `/v1/communities/roaster/{id}/unassign` | - |
| `useBulkUnassignShiftsMutation` | PUT `/v1/communities/roaster/bulk-unassign` | Query: `shift_ids[]` |
| `useDeleteShiftMutation` | DELETE `/v1/communities/roaster/{id}` | - |
| `useGetLeaveRequestsQuery`, `useGetOvertimeRequestsQuery` | GET `/v1/leave-requests`, `/v1/overtime-requests` | `page`, `per_page`, `status` |
| `useGetLeaveRequestQuery`, `useGetOvertimeRequestQuery` | GET `/v1/leave-requests/{id}`, `/v1/overtime-requests/{id}` | - |
| `useGetPendingLeaveCountQuery`, `useGetPendingOvertimeCountQuery` | GET `.../pending-count` | - |
| `useReviewLeaveRequestMutation`, `useReviewOvertimeRequestMutation` | POST `.../{id}/review` + `_method=PUT` | `status` (approved, rejected), optional `review_note` |

Not used on purpose (rule 6): add, update and delete for leave and overtime requests.

### Backend behaviour found while testing

- Shift `status` is one of `unfilled`, `published`, `draft`, `completed`, `cancelled`. Assigning an officer sets `published`; unassigning sets `unfilled`.
- **Bulk assign answers 200 even when it assigns nothing.** Skipped shifts are in `skipped_conflicts` and `skipped_leaves`, each with a `reason`.
- Add, bulk add and update return 422 when the officer has an overlapping shift. Adding also returns 422 when they are on approved leave.
- A bulk shift whose end time is before its start time ends on the next day.
- Bulk unassign also answers 200 when it skips checked-in shifts (`skipped_count`).
- Creating a leave request as admin returns 403 (only the guard app may), which matches rule 6.
- Shift times are marked as UTC (`...Z`) but are the clock times that were sent.

## 3. How each flow works

- **Views:** Prev, Today and Next move by day, week or month. Clicking a day in the month opens its week.
- **Add:** "Add Shift", or "+ Add" in an empty slot, which fills in the post and day. "Repeat until" creates one shift per day; "Repeat on" switches weekdays off.
- **Click a shift:** opens its details with Assign / Reassign, Edit, Unassign and Delete.
- **Assign / reassign:** for this shift or the rest of the week (same post, type and officer). Reassigning needs a reason. Shifts the backend skipped are named with the reason.
- **Select Shifts:** pick several shifts, then assign or unassign them together. In the week view, empty slots can be picked too: "Add N Shifts" adds one shift to each, with the same hours and officer. The API adds shifts for one post at a time, so one request is sent per post; slots that fail stay selected.
- A shift that runs for several days is one record. Its boxes are labelled "One shift, Dec 17 – Dec 30" and are always selected together.
- Cancelled shifts are greyed out and labelled "Cancelled". They don't count as cover, fatigue, or shifts to unassign.
- **Leave approved:** the roster opens on the leave (month view if it crosses a week). The officer's shifts get a dashed amber border, and the message offers "Unassign All" or "Reassign to Another Officer". It turns green when nothing is left. Other sites with shifts are offered as buttons.
- **Overtime approved:** the roster opens on that day at that site. "Update Shift" opens the shift with the overtime already added to its hours when the two touch; "Add Overtime Shift" opens a new shift with the officer, day and time filled in. Once a shift covers the overtime hours, the message turns green and the "update" outline goes away.
- "View on Roster" in a request's details opens the same view again later.

## 4. Technical decisions

- Roster weeks run Saturday to Friday, as in the design.
- Shift times are read without a time zone (`parseSiteDateTime`), so every admin sees the site's own times.
- A night shift belongs to the day it starts on. A record longer than 24 hours is shown on each of its days.
- A night shift that ends on the first morning of a leave counts as a clash. The backend uses the same rule.
- The API has no fatigue data. Nights in a row are counted from the loaded shifts, including six days before the ones on screen, for the selected site only.
- `shift_assignments` in `/v1/guard` gives an officer's shifts at every site. It feeds "Roster Impact" and the other-site buttons.
- Post is a text field with suggestions (gatehouses and posts already in use), because posts are not always gates.

## 5. Design changes

- **Added:** site select, Add Shift, shift details, multi-select, unassign, delete, review buttons, request details, status tabs.
- **Removed, no API:** Publish Roster (assigning publishes), Sync to Payroll, notify checkboxes, post type, standing orders and arming facts, and the "Availability Check" shown before saving (the backend checks when saving).
- **Removed, rule 6:** Book Leave and Log Overtime.

## 6. Verification done (2026-12-27)

On the real backend, through the UI: all three views, details, add, bulk add with an off day, add to several empty slots, edit (times, date, officer, long shift), assign for the rest of the week, a conflicting assign and edit, reassign with a reason, unassign, assigning and unassigning several shifts together, delete, approve overtime #1 and update the shift, approve leave #1 and unassign all. All test shifts were deleted.

With faked responses, because the backend has only one site, one guard and no pending requests: reject, leave longer than a week, more than one site, more than one page of requests, status tabs, attachments, overtime after a night shift, checked-in, completed and cancelled shifts, partly skipped assign and unassign, server errors, and empty states. Form validation and a 390 px wide screen were checked too.

Bugs found and fixed: a long shift could not be shortened to one day; two quick clicks on "Repeat on" counted as one; skipped shifts in a bulk unassign were not reported; a cancelled shift with an officer looked like a covered one.

Not tested: a real reject, and a real guard check-in.

## 7. Open items

- [ ] Default hours for Evening (14:00 to 22:00) and Swing (12:00 to 20:00), and the post roles besides "primary" (secondary, relief), are our guesses. Confirm them.
- [ ] Shifts 2 and 3 (North Gate) are single records running for weeks, so they look like one shift per day. Delete them or recreate them with "Repeat until".
- [ ] "Guard shift list by guard id" is in Postman but was not shared.
- [ ] No API for roster publishing or payroll sync. Say if they are needed.
- [ ] `total_days` for 20 to 22 December is 2, although the leave blocks 3 days. Ask the backend which is right.

## 8. Discussion log

- **2026-12-24:** New designs received for the roster, leave and overtime screens.
- **2026-12-27:** API responses and rules 1 and 5 to 8 received; integration done. The user agreed to approve leave #1 and overtime #1 for real.
- **2026-12-27:** The user could not select more than one empty box with Select Shifts. Empty slots can now be selected, and multi-day shifts are labelled as one shift.
- **2026-12-28:** Checked again with demo data for the client video. Fixed: after saving the overtime hours, the message still asked to update the shift.
