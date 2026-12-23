# Live Operations & Dispatch: API Integration

**Status:** 🔶 Incidents ✅ live (list, detail, assign guard, resolve, guard list, all tested on the real backend) · SOS ⏳ dummy (no endpoint yet) · **Last updated:** 2026-12-23
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Incidents › Community/Admin`, `Incidents` and `Guards`. Screenshots in [`assets/live-operations/`](../assets/live-operations/).

> In the backend and Postman, this module's data is called **"Incidents"**. "Incident" APIs = Live Operations.

---

## 0. Module rules (from the user, after talking with UX)

These rules override the mockups in `design-pic/` for this module.

1. **The Live Operations design is a concept, not a pixel spec.** The final UI follows **our API and our data**. When the real response arrives, change or extend the UI to fit it (fields, labels, counts, states), rather than forcing the data into the mockup. AGENTS.md §2.7 "match the design exactly" does **not** apply to this module.
2. **Grid first, details on click.**
   - On open, the page shows only the **Priority Alert Queue as a full-width grid** of alert cards (1 / 2 / 3 / 4 columns by screen width). No map, no dossier.
   - Clicking a card (or its "Dispatch Unit →") **animates** the layout: the cards slide into a **list column on the left**, and the **map (middle)** and **incident details (right)** slide in.
   - "All alerts" (top-right of the queue) animates back to the grid.
   - Clicking another card while details are open just switches the selected alert (no layout animation).
3. **The queue only has SOS and Incident.** Tabs: **ALL · SOS · INCIDENT** (default ALL). Alert `type` is `"RESIDENT SOS"` or `"INCIDENT"`. Guard Panic, Failed Vigilance and Overdue Tour are not separate categories here. The map legend is Guard On-Duty · Resident SOS · Incident.
4. Card accent colour follows the alert's `severity` (`critical` = red, otherwise amber), not its type.

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Alert grid → detail layout | `/admin/live-operations` | `pages/LiveOperations/LiveOperationsPage.tsx` | incident list (polled every 30 s) | ✅ incidents · ⏳ SOS dummy |
| Priority Alert Queue (grid / list, type tabs, status chips, search, pager) | same | `Components/Dashboard/LiveOperations/PriorityAlertQueue.tsx` | incident list | ✅ |
| Incident → card mapping | — | `Components/Dashboard/LiveOperations/incidentAlert.ts` | — | ✅ |
| Incident details (report, attachments, reporter, response unit, timeline) | same, right column | `Components/Dashboard/LiveOperations/IncidentDetailPanel.tsx` | incident detail | ✅ |
| Assign / reassign guard modal | same | `Components/Dashboard/LiveOperations/AssignGuardModal.tsx` | guard list, assign guard | ✅ |
| Mark as Completed confirm | same | `ConfirmModal` in the page | resolve incident | ✅ |
| Tactical map (callout = alert location, responder label = assigned officer) | same, middle | `TacticalGeofenceMap.tsx` | — (no coordinates in the API) | ✅ data-driven labels |
| SOS dossier, responders, dispatcher log, sign-off, direct call | same, right column (SOS only) | `ActiveIncidentDossier.tsx`, `AvailableRespondersList.tsx`, `DispatcherTacticalLog.tsx`, `EmergencySignoffModal.tsx`, `DirectCallModal.tsx` | none yet | ⏳ dummy (`mockData.ts` → `DUMMY_SOS_ALERTS`, `DUMMY_SOS_DOSSIER`) |

---

## 2. Endpoints

All paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`). Auth on every row: `Authorization: Bearer <admin access token>`. Bodies are form-data (`utils/toFormData.ts`). Hooks: `redux/features/liveOperations/liveOperationsApi.ts` and `redux/features/guard/guardApi.ts`. Types: `types/incident.type.ts`, `types/guard.type.ts`, `ILaravelPage<T>` in `types/Auth.type.ts`.

| # | Hook | Method & URL (as sent) | Params / body | Status | Screenshot |
|---|---|---|---|---|---|
| 1 | `useGetAdminIncidentsQuery` | `GET /v1/admin/incident` | `page`, `per_page` (12), `status` (`pending` \| `in_progress` \| `completed`, omitted for All), `search` (omitted when empty); `community_id` supported in the type, not used by the UI | ✅ live | [01](../assets/live-operations/01-get-admin-incident-list.png) |
| 2 | `useGetIncidentDetailQuery` | `GET /v1/incident/{id}` | — | ✅ live | [02](../assets/live-operations/02-get-incident-details.png) |
| 3 | `useAssignIncidentGuardMutation` | `POST /v1/admin/{incidentId}/assign` | form-data: `guard_id`, `assigned_unit`, `assigned_officer`, `assigned_officer_number`, `_method=PUT` | ✅ live | [03](../assets/live-operations/03-assign-guard.png) |
| 4 | `useGetGuardsQuery` | `GET /v1/guard` | `per_page` (100 for the select), `search` | ✅ live | [04](../assets/live-operations/04-get-guard-list.png) |
| 5 | `useResolveIncidentMutation` | `POST /v1/incident/{id}/resolve` | form-data: `_method=PUT` only (user decision: no body) | ✅ live | [05](../assets/live-operations/05-resolve-incident.png) |
| 6 | — | get all SOS list | ? | ⏳ not received | — |

Cache: the list provides `LiveOperations`; the detail provides `{LiveOperations, id}`; assign and resolve invalidate `LiveOperations`, so both the list and the open detail refetch. The guard list provides `Guard`.

### 2.1 Response shapes (sample data anonymised)

**1. Incident list:** `data.counts` for the tab badges + a Laravel paginator in `data.reports`:

```json
{
  "success": true, "status_code": 200,
  "message": "Community incident reports retrieved successfully.",
  "data": {
    "counts": { "all": 0, "pending": 0, "in_progress": 0, "completed": 0 },
    "reports": {
      "current_page": 1,
      "data": [
        {
          "id": 12, "community_id": 1, "resident_id": 19, "guard_id": null, "user_id": 36,
          "classification": "Suspicious Person",
          "category": "low",
          "details": "…",
          "location_details": "259R+42X, Molynes Rd, Kingston, …",
          "attachments": null,
          "status": "pending",
          "assigned_unit": null, "assigned_officer": null, "assigned_officer_number": null,
          "created_at": "2026-12-21T21:07:19.000000Z", "updated_at": "2026-12-21T21:07:19.000000Z",
          "resident": { "id": 19, "user_id": 36, "community_id": 1, "lot_number": "23" },
          "user": { "id": 36, "first_name": "<first>", "last_name": "<last>", "phone": "<phone>" }
        }
      ],
      "from": 1, "last_page": 2, "per_page": 10, "to": 10, "total": 12,
      "first_page_url": "…?page=1", "last_page_url": "…?page=2", "next_page_url": "…", "prev_page_url": null,
      "path": "http://34.51.74.47/api/v1/admin/incident", "links": [ … ]
    }
  }
}
```

Seen values: `classification`: Suspicious Person, Suspicious Vehicle, Street Lighting, Property Damage, Trespassing. `category`: low, medium, high. `status`: pending, completed (in_progress per params). `attachments`: `null` or an array of absolute URLs.

**2. Incident detail:** same fields as a list item, plus `community`, `user.email` and a `logs` timeline:

```json
{
  "success": true, "status_code": 200,
  "message": "Incident report details retrieved successfully.",
  "data": {
    "id": 12, "…": "same fields as the list item",
    "community": { "id": 1, "name": "Phoenix Village Park 1" },
    "resident": { "id": 19, "user_id": 36, "community_id": 1, "lot_number": "23" },
    "user": { "id": 36, "first_name": "<first>", "last_name": "<last>", "phone": "<phone>", "email": "<email>" },
    "logs": [
      {
        "id": 19, "incident_id": 12, "actor_id": 36,
        "title": "Ticket Created", "subtitle": "Reported by resident",
        "occurred_at": "2026-12-21T21:07:19.000000Z",
        "created_at": "…", "updated_at": "…",
        "actor": { "id": 36, "first_name": "<first>", "last_name": "<last>" }
      }
    ]
  }
}
```

**3. Assign guard** and **5. Resolve:** `{ success, status_code, message }`. The app doesn't read their data; it refetches the list and the detail instead.

**4. Guard list:** Laravel paginator in `data`:

```json
{
  "success": true, "status_code": 200, "message": "Guards retrieved successfully.",
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 1, "user_id": 6, "created_by": null, "name": "Guard 1",
        "operational_role": null, "psra_number": null, "psra_expires_at": null, "police_clearance": null,
        "assigned_device_model": null, "assigned_device_id": null, "assigned_device_imei": null, "device_assigned_at": null,
        "emergency_contact": null, "face_verification_image": null, "endorsements": null,
        "guard_emp_id": null, "base_salary": null,
        "created_at": "…", "updated_at": "…",
        "user": {
          "id": 6, "role_id": 4, "first_name": "Security", "last_name": "Guard",
          "email": "<email>", "phone": null, "avatar": "http://34.51.74.47/default_avatar.png",
          "role": { "id": 4, "name": "Guard" }
        },
        "shift_assignments": []
      }
    ],
    "from": 1, "last_page": 1, "per_page": 10, "to": 1, "total": 1,
    "path": "http://34.51.74.47/api/v1/guard", "links": [ … ]
  }
}
```

### 2.2 How the data maps to the UI (implemented)

| UI | Source |
|---|---|
| Card badge / INCIDENT tab | every item of the incident list (`type: "INCIDENT"`) |
| Card title | `classification` |
| Card subtitle / map callout | `Lot {resident.lot_number} • {location_details}` |
| Card description | `details` |
| Card colour | `category`: `high`/`critical` → red, `medium`/`low` → amber |
| Status | `status` → Pending / In Progress / Completed (completed = green, hides "Assign Guard") |
| Time | `created_at` → "Just now", "x minutes ago", "Yesterday", "Dec 20, 2026" |
| Status chips + counts | `status` query param; counts from `data.counts` (hidden while the API returns inconsistent counts, see §7) |
| Queue item count | SOS dummy count + `reports.total` |
| Header "Active Incidents" | SOS active + `counts.pending + counts.in_progress` (falls back to open incidents on the loaded page while counts are broken) |
| Detail timeline | `logs[]` → `title`, `subtitle • actor name`, `occurred_at` |
| Reporter | `user` (name, `tel:` phone, `mailto:` email) + `resident.lot_number` |
| Response unit + map responder label | `assigned_officer`, `assigned_unit`, `assigned_officer_number` |
| Attachments | `attachments[]` absolute URLs → thumbnails opening in a new tab |

---

## 3. How the flow works

- **Queue:** the page loads `GET /v1/admin/incident?page&per_page=12[&status][&search]` and polls it every 30 s. Incidents are mapped to cards (`incidentToAlert`) and shown after the dummy SOS card. Type tabs (ALL / SOS / INCIDENT) filter on the client. Status chips, search (debounced, resets to page 1) and the pager drive the server params, and are shown on the ALL and INCIDENT tabs. Loading uses `SpinLoader`; an error shows "Retry".
- **Open an alert:** the grid → left-list View Transition from rule 0.2. For an incident, the right column is `IncidentDetailPanel`, which calls `GET /v1/incident/{id}`; for the SOS card it's the old dummy dossier stack. The selected alert object is kept in state, so the details stay open even if a filter hides its card.
- **Assign:** the card's "Assign Guard →" (or the panel's "Assign/Reassign Guard") opens `AssignGuardModal`. The guard select is filled from `GET /v1/guard?per_page=100`. Picking a guard auto-fills the officer name, and the phone when the guard has one. Zod requires guard, unit, officer name and phone. Submitting sends the assign request → toast → modal closes → list and detail refetch.
- **Complete:** "Mark as Completed" → `ConfirmModal` (success variant) → resolve → list and detail refetch; the actions disappear for completed incidents.
- **Back:** "All alerts" returns to the grid.

---

## 4. Technical decisions

- **View Transitions API, no new dependency.** Browsers without support, and users with `prefers-reduced-motion`, get an instant switch. The timing lives in `src/index.css`.
- **Laravel method spoofing:** both mutations are sent as `POST` with `_method=PUT`, because PHP doesn't parse multipart form-data on a real `PUT`. Assign was already like that in Postman; resolve was changed to match, and it works.
- **Counts guard:** `data.counts` is only used when `counts.all >= reports.total`; otherwise the numbers are hidden. They come back automatically once the backend fixes them.
- **Polling 30 s** (`pollingInterval`) keeps the dispatch queue live; `currentData` is used so polling doesn't flash the spinner.
- `toFormData` moved from `utils/authSession.ts` to `utils/toFormData.ts` (now shared).
- The old guessed endpoints (`/admin/live-operations…`, `getLiveOperationsData`, `getActiveAlerts`, `getIncidentDossier`, `assignResponder`) and their types/schema were deleted. `signoffEmergency` and `addDispatcherLog` stubs stay for the SOS part.
- `IGetLiveIncidentResponse` is named that way because `security.type.ts` already exports `IGetIncidentDetailResponse`.
- `IPriorityAlert` is now the queue's view model: `status: string`, plus `incidentId`, `isClosed` and `assignedOfficer`; dummy-only `coordinates` was removed.

---

## 5. Design changes done (against the concept)

- 2026-12-23: Filter tabs cut to **ALL/SOS/INCIDENT**; legend and map dots merged into "Incident".
- 2026-12-23: Page opens as an alert grid; details open on click with an animated grid → left-list transition; "All alerts" back button.
- 2026-12-23 (integration): status chips + search + pager in the queue; incident cards say "Assign Guard →" (hidden when completed) and show a green status when completed. The right column is a new incident details panel shaped around the API: report, attachments, reporter, response unit + actions, activity timeline. The "Telemetry payload / mandatory workflow / responders ranked by distance" blocks are SOS-only because the incident API has no such data. The map callout is truncated to 300 px (full text on hover), and the responder label shows the real assigned officer or nothing.

---

## 6. Verification done (real backend, 2026-12-23, logged in as the admin)

- List: `GET /v1/admin/incident?page=1&per_page=12` → 200, 12 incidents with pending / in_progress / completed rendered correctly.
- `status=pending` → 6 items, all pending; `+ search=Vehicle` → 1 item (Suspicious Vehicle).
- `page=2&per_page=10` → page 2 of 2 with 2 items, so paging works on the backend.
- Detail of INC-12: location, community, priority, reporter (phone/email), report text, timeline "Ticket Created".
- Assign on test incident **INC-12** (Guard 1, Unit 10, test phone): zod blocks empty unit/phone; submit → backend set status **in_progress**, added log "Patrol / Response Assigned", and the panel, card and map label updated.
- Resolve on INC-12 with no body → status **completed**, log "Incident Resolved & Tested"; actions hidden; "Active Incidents" dropped by 1.
- No console errors; `tsc -b` clean; `vite build` OK.
- **Side effect:** INC-12 (resident test report "rrr") is now assigned to Guard 1 and completed on the dev backend.
- **Not tested:** pager UI with > 12 incidents (the backend only has 12; the param itself is verified); attachments thumbnails (INC-12 had none; other incidents have URLs).

---

## 7. Open items / needed from you or the backend

- [ ] **SOS list endpoint** (#6): URL, params and response. The SOS tab and SOS details are still dummy.
- [ ] **`data.counts` is always 0** (`all: 0` while `total: 12`). Backend bug: the UI hides the counts until they're consistent.
- [ ] Postman still shows resolve as `PUT` with a create-incident body. The app sends `POST` + `_method=PUT` with no body and it works; the Postman example should be updated.
- [ ] **Naming:** incident `category` = severity (low/medium/high), but Postman's resolve body used `category` for the type. Not used by the app anymore, just keep in mind.
- [ ] `community_id` filter: does the admin need a community picker in Live Operations?
- [ ] Guard list for the select is capped at `per_page=100`. If there will be more guards, a searchable select is needed.
- [ ] Incidents have no coordinates, so the map stays illustrative. Does the backend plan lat/lng for incidents and SOS?
- [ ] Should opening an alert be reflected in the URL (e.g. `?alert=<id>`) so it can be shared or survive a reload?

Resolved: assign URL `{id}` = incident id ✅ · assign uses `POST` + `_method=PUT` ✅ · resolve needs no body ✅ · search param is `search` ✅ · assign sets status to `in_progress` ✅.

---

## 8. Discussion log

- **2026-12-23**: User: the queue should only have Incident and SOS. Asked whether "ALL" stays → user chose **ALL · SOS · INCIDENT**.
- **2026-12-23**: User (after talking with UX): the current design is only a concept; our design will change or update based on our API and data. The list (queue) comes first as a grid; clicking an item moves it to the left with animation and shows the middle (map) and right (details). User asked to record this as the Live Operations integration rule → §0.
- **2026-12-23**: User shared 5 Postman screenshots (admin incident list, incident details, assign guard, guard list, completed/resolve incident) to keep in the docs for later. Clarified that **"incident" = Live Operations**. Screenshots saved in `assets/live-operations/`; endpoints and responses documented in §2. The user's own working notes stay in `incident-api.md` (repo root, untracked). The 6th item (SOS list) hasn't been received yet.
- **2026-12-23**: User: "the incident part of live-operations is ready, integrate its API." Decisions asked: resolve body → **no body** (Mark as Completed only); testing → **user logs in, the incident APIs are tested live, and assign/resolve run on one test incident**. Integrated list/detail/assign/guard list/resolve; tested on INC-12. The user's docs were moved into `docs/api-integration/live-operations/`, so the screenshot links now point at `../assets/live-operations/`.
