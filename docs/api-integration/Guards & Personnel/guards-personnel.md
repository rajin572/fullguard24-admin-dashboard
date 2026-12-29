# Guards & Personnel: API Integration

**Status:** ✅ List, search, details, edit, device update and qualifications live on the real API · ✅ Community guard list works (backend fixed) · ⏳ Enrol and community add/remove wired, not run from the dashboard on the real backend since the fix · ⏳ Performance has no API yet · **Last updated:** 2026-12-29
**API notes:** [Guards & Personnel api.md](Guards%20%26%20Personnel%20api.md)

## 0. Module rules (from the user)

1. Never use the name "Phoenix Park Village" anywhere, even where a design shows it. Dummy data uses "Palm Grove Village 1".
2. The guard list API is not final: use what it returns now, more fields will come.
3. The Performance tab has no API yet. Leave it for later.
4. Every field the add guard API takes is on the Enrol form, in the design's style.

## 1. Pages covered

Route: `/admin/guards-personnel`. Components are in `src/Components/Dashboard/GuardsPersonnel/`.

| Screen | File | APIs (§2) | Status |
|---|---|---|---|
| Header, search, officer table | `GuardsHeader.tsx`, `GuardsFilters.tsx`, `GuardsTable.tsx` | 1 | ✅ |
| Enrol / Edit Officer modal | `OfficerFormModal.tsx`, `officerFormMapper.ts` | 3, 5, 6 | ✅ Edit live. Enrol tested with intercepted requests |
| Officer details: Overview | `OfficerDetailModal/OfficerOverviewTab.tsx` | 2 | ✅ |
| Officer details: Device | `OfficerDetailModal/OfficerDeviceTab.tsx` | 2, 4 | ✅ |
| Officer details: Qualifications | `OfficerDetailModal/OfficerQualificationsTab.tsx`, `CredentialForm.tsx` | 2, 9–13 | ✅ List, add, edit, delete. The transcript button is disabled (no API) |
| Officer details: Performance | `OfficerDetailModal/OfficerPerformanceTab.tsx` | none | ⏳ waiting for the API |
| Community Guards tab (Sites & Fleet) | `SitesFleet/SiteDrillDownModal/SiteGuardsTab.tsx`, `AddCommunityGuardForm.tsx` | 1, 6, 7, 8 | ✅ List live. Add and remove wired, not re-run since the backend fix |

`OfficerTranscriptModal.tsx` is kept but not used until a transcript API arrives.

## 2. Endpoints

Hooks are in `src/redux/features/guard/guardApi.ts`. All need `Authorization: Bearer <access_token>`; bodies are form-data.

| # | API | Method + URL | Params / body | Screenshot |
|---|---|---|---|---|
| 1 | Guard list | `GET /v1/guard` | Query: `page`, `per_page`, `search` | [01](../assets/guards-personnel/01-get-guard-list.png) |
| 2 | Guard details | `GET /v1/guard/{id}` | none | [02](../assets/guards-personnel/02-get-guard-details.png) |
| 3 | Add guard | `POST /v1/guard/add` | See below | [03](../assets/guards-personnel/03-add-guard.png) |
| 4 | Update device | `POST /v1/guard/{id}/device` | `_method=PUT`, `assigned_device_model`\*, `assigned_device_id`\*, `assigned_device_imei` | [04](../assets/guards-personnel/04-update-guard-device.png) |
| 5 | Update info | `POST /v1/guard/{id}` | `_method=PUT` + see below | [05](../assets/guards-personnel/05-update-guard-info.png) |
| 6 | Add guard to community | `POST /v1/communities/guards/add` | `community_id`\*, `guard_id`\*, `designation`\*, `assigned_tactical_post`\* | [06](../assets/guards-personnel/06-add-guard-to-community.png) |
| 7 | Remove guard from community | `DELETE /v1/communities/guards/remove` | Query: `guard_id`\*, `community_id`\* | [07](../assets/guards-personnel/07-remove-guard-from-community.png) |
| 8 | Community guard list | `GET /v1/communities/guards/list` | Query: `community_id`\*, `page`, `per_page` | none, URL found by testing |
| 9 | Guard qualifications | `GET /v1/guard-qualification` | Query: `guard_id`\* | [08](../assets/guards-personnel/08-get-guard-qualifications.png) |
| 10 | Qualification details | `GET /v1/guard-qualification/{id}` | none | [09](../assets/guards-personnel/09-get-qualification-details.png) |
| 11 | Add qualification | `POST /v1/guard-qualification` | `guard_id`\*, `qualification_name`, `certifying_institution`, `certificate_number`, `expires_at` (`YYYY-MM-DD`) | [10](../assets/guards-personnel/10-add-qualification.png) |
| 12 | Update qualification | `POST /v1/guard-qualification/{id}` | `_method=PUT` + the same fields without `guard_id` | [11](../assets/guards-personnel/11-update-qualification.png) |
| 13 | Delete qualification | `DELETE /v1/guard-qualification/{id}` | none | [12](../assets/guards-personnel/12-delete-qualification.png) |

\* required.

**Add guard body.** Required: `first_name`, `last_name`, `email`, `phone`, `password`, `psra_number`, `psra_expires_at` (`YYYY-MM-DD`), `base_salary`, `face_verification_image` (file). Optional: `operational_role`, `police_clearance`, `assigned_device_model`, `assigned_device_id`, `assigned_device_imei`, `emergency_contact`, `endorsements[]`.

**Update info body.** The same fields without email, password and device. `first_name` and `last_name` must always be sent.

**Guard fields returned (1, 2):** `id`, `user_id`, `guard_emp_id`, `operational_role`, `psra_number`, `psra_expires_at`, `police_clearance`, `assigned_device_*`, `device_assigned_at`, `emergency_contact`, `face_verification_image` (full URL), `endorsements` (list or `null`), `base_salary` (`"50.00"`), and `user` (name, email, phone, avatar).

**Qualification fields returned (9, 10):** `id`, `guard_id`, `qualification_name`, `certifying_institution`, `certificate_number`, `expires_at`, `created_at`, `updated_at`. API 9 returns a plain list, not a paginated one, newest first.

## 3. How each flow works

- **Search** goes to the API and matches the officer's first or last name only.
- **Enrol Officer:** creates the guard. If a site was chosen, it then calls API 6 with the new guard's `user_id`. If that second call fails, the officer stays enrolled and a message says to add them from the community's Guards tab.
- **Edit Info** opens the same form without email, password, device and site.
- **Update Device** is an inline form on the Device tab.
- **Qualifications tab:** API 9 fills the "Training Credentials" list. "Add Credential" and the pencil open the same inline form; edit loads the record with API 10. Delete asks for confirmation. A past date shows an "Expired" badge.
- **Community Guards tab:** add with guard, designation and gate; remove after a confirmation.
- **New community, step 5:** chosen guards are assigned one by one after the community is created. A message says how many failed.

## 4. Technical decisions

- **`guard_id` in APIs 6 and 7 is the guard's `user_id`, not `id`.** Every guard select that feeds them uses `user_id`.
- **`guard_id` in the qualification APIs is the guard's own `id`**, the opposite of APIs 6 and 7. Sending a `user_id` returns 422 (checked with two guards).
- All four credential fields are required in the form, as the design had them. Which ones the backend requires is not confirmed.
- **The edit form always sends every filled field.** Update info clears any field that is left out, except the photo and the device. Never send a partial update to it.
- `phone`, `psra_number`, `psra_expires_at` and `base_salary` are rejected as empty strings. The form requires them when enrolling, and in edit once they have a value.
- An empty `endorsements` value clears the list.
- Columns the API does not return yet (site and post, duty status, scores) show "—", as do shift and post in the details.
- Colours come from `SitesFleet/sitesFleetStyles.ts`; the design uses the same palette.

## 5. Design changes

- Enrol form: added email, temporary password, base salary, device model, IMEI and face photo; the full name is split into first and last name, as the API needs.
- Added without a design: "Edit Info", "Update Device", and the remove button in the community Guards tab.
- Removed: role and status filters, handheld battery, the three-field emergency section.
- "Phoenix Park" names were replaced in every module's dummy data, form options and placeholders.

## 6. Verification done (2026-12-24)

**Real backend (Guard 1):** list, search with a match and with none, details, edit (saved, then cleared again), device update.

**Intercepted requests (nothing sent):** enrol with validation, date, photo and site; enrol with a failed site assignment; add and remove in the community Guards tab with success and failure; new community with two guards, one failing. Enrolling creates a real login account, so it was not run live.

Type check and production build pass; no console errors.

## 7. Open items

Backend errors:

- [x] Fixed by the backend, seen on 2026-12-29: three new officers exist, created after the error below. **Add guard (enrol) returned 400, so no officer could be created.** `POST /v1/guard/add` with every required field (2026-12-28): `Field 'name' doesn't have a default value`. The insert into `guards` never sets the required `name` column. Sending `name` in the request doesn't help, because the API ignores it.
- [x] Fixed by the backend, seen on 2026-12-29: two guards are assigned to Phoenix Village Park 1. **Add guard to community** returned 400: `Unknown column 'community_id'` in the `guards` table. Looks like a missing migration.
- [x] Fixed by the backend (2026-12-29, 200). Designation and post come in `pivot`, which the tab already reads. **Community guard list** returned 500: `community_id` is ambiguous in the query. Most likely the same cause as the add error (no `community_id` column in `guards`), so prefixing the table name alone would not fix it. The response shape is unconfirmed until this works, so check the tab's fields then.
- [ ] Raw SQL text is returned to the client in these errors, and in update info when the names are missing.
- [ ] Update info clears fields that are left out. Confirm this is intended.

Missing APIs or fields:

- [ ] Performance API, transcript API, and the "guard requests" API seen in Postman.
- [ ] Site and post, shift, duty status and scores on the guard list and details.
- [ ] Success response of add guard is still unseen. The site assignment uses `data.user_id`, or finds the officer by email.

To do:

- [ ] Enrol one officer from the dashboard, with a site, on the real backend.
- [ ] Guard 1 has demo values from the 2026-12-28 video (role, PSRA number, salary, phones, device `GS-UNIT-13`) and a blank test face photo.

## 8. Discussion log

- **2026-12-24:** New list and Enrol Officer designs received, with the rule not to use "Phoenix Park Village" anywhere.
- **2026-12-24:** API notes and 7 Postman screenshots received. Decisions: all API fields go on the Enrol form; live tests on Guard 1 only, with no new account created.
- **2026-12-28:** Officer edit and device update recorded on the real backend for the client video; both saved. Enrolment failed with the 400 in §7.
- **2026-12-28:** Dashboard prepared for the backend fixes. Enrol now also sends `name` (full name; the live API still ignores it). If the add guard response has no `user_id`, the new officer is found by email in `/v1/guard` before the site assignment. The community Guards tab reads the designation and post from `pivot`, the row itself or `guard`. Enrol with a site, list, add and remove passed against a stand-in server with three response shapes; retest live once the backend errors in §7 are fixed.
- **2026-12-29:** Guard Qualifications API received with 5 Postman screenshots and integrated. List, add, edit and delete checked on the real backend with one "Crowd Control" credential on Security Guard, deleted afterwards. The BSC and MSC records were not touched.
