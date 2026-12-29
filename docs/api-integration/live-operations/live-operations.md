# Live Operations & Dispatch: API Integration

**Status:** ✅ Done: incidents and SOS both live and tested on the real backend (lists, details, assign/dispatch, resolve, guard list, Agora audio join) + real Leaflet/OpenStreetMap map · **Last updated:** 2026-12-29
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Incidents › Community/Admin`, `Incidents`, `SOS` and `Guards`. Screenshots in [`assets/live-operations/`](../assets/live-operations/).

> In the backend and Postman, this module's data is called **"Incidents"** and **"SOS" (panic alerts)**. Both feed the Priority Alert Queue.

---

## 0. Module rules (from the user, after talking with UX)

These rules override the mockups in `design-pic/` for this module.

1. **The Live Operations design is a concept, not a pixel spec.** The final UI follows **our API and our data**. When the real response arrives, change or extend the UI to fit it (fields, labels, counts, states), rather than forcing the data into the mockup. AGENTS.md §2.7 "match the design exactly" does **not** apply to this module.
2. **Grid first, details on click.**
   - On open, the page shows only the **Priority Alert Queue as a full-width grid** of alert cards (1 / 2 / 3 / 4 columns by screen width). No map, no dossier.
   - Clicking a card (or its "Dispatch Unit →") **animates** the layout: the cards slide into a **list column on the left**, and the details slide in. **SOS:** map (middle) + SOS details (right). **Incident:** no map; the incident details take the full remaining width.
   - "All alerts" (top-right of the queue) animates back to the grid.
   - Clicking another card while details are open just switches the selected alert (no layout animation).
3. **The queue only has SOS and Incident.** Tabs: **ALL · SOS · INCIDENT** (default ALL). Alert `type` is `"RESIDENT SOS"` or `"INCIDENT"`. Guard Panic, Failed Vigilance and Overdue Tour are not separate categories here. The map legend is Guard On-Duty · Resident SOS · Incident.
4. Card accent colour follows the alert's `severity` (`critical` = red, otherwise amber), not its type.

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Alert grid → detail layout | `/admin/live-operations` | `pages/LiveOperations/LiveOperationsPage.tsx` | SOS list + incident list (overview + per tab, polled every 30 s) | ✅ |
| Priority Alert Queue (grid / list, ALL·SOS·INCIDENT tabs, per-tab status chips, incident search, per-tab pager) | same | `Components/Dashboard/LiveOperations/PriorityAlertQueue.tsx` | — | ✅ |
| API → card mapping | — | `Components/Dashboard/LiveOperations/alertMappers.ts` (`incidentToAlert`, `sosToAlert`) | — | ✅ |
| Incident details | same, right column | `IncidentDetailPanel.tsx` | incident detail | ✅ |
| SOS details (resident, GPS, live audio, response unit, timeline) | same, right column | `SosDetailPanel.tsx` | SOS detail, audio stream token | ✅ |
| Live audio (Agora, listen-only) | inside SOS details | `hooks/useSosAudio.ts` | audio stream token + Agora | ✅ join verified (see §6) |
| Assign guard (incident) / Dispatch patrol unit (SOS) modal | same | `AssignGuardModal.tsx` (`mode: "incident" \| "sos"`) | guard list, assign guard, dispatch SOS | ✅ |
| Mark as Completed / Mark as Resolved confirm | same | `ConfirmModal` in the page | resolve incident, resolve SOS | ✅ |
| Tactical map (Leaflet + OpenStreetMap, Esri satellite) | same, middle | `TacticalGeofenceMap.tsx` | SOS `latitude/longitude` from the queue | ✅ real map, shown only for SOS |

Removed (dummy-only, replaced by real data): `ActiveIncidentDossier`, `AvailableRespondersList`, `DispatcherTacticalLog`, `EmergencySignoffModal`, `DirectCallModal`, `mockData.ts`, their types and schemas.

---

## 2. Endpoints

All paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`). Auth on every row: `Authorization: Bearer <admin access token>`. Bodies are form-data (`utils/toFormData.ts`). Hooks: `redux/features/liveOperations/liveOperationsApi.ts`, `redux/features/guard/guardApi.ts`. Types: `types/incident.type.ts`, `types/sos.type.ts`, `types/guard.type.ts`, `ILaravelPage<T>` in `types/Auth.type.ts`.

### Incidents

| # | Hook | Method & URL (as sent) | Params / body | Status | Screenshot |
|---|---|---|---|---|---|
| 1 | `useGetAdminIncidentsQuery` | `GET /v1/admin/incident` | `page`, `per_page` (12), `status` (`pending` \| `in_progress` \| `completed`, omitted for All), `search` | ✅ live | [01](../assets/live-operations/01-get-admin-incident-list.png) |
| 2 | `useGetIncidentDetailQuery` | `GET /v1/incident/{id}` | — | ✅ live | [02](../assets/live-operations/02-get-incident-details.png) |
| 3 | `useAssignIncidentGuardMutation` | `POST /v1/admin/{incidentId}/assign` | `guard_id`, `assigned_unit`, `assigned_officer`, `assigned_officer_number`, `_method=PUT` | ✅ live | [03](../assets/live-operations/03-assign-guard.png) |
| 4 | `useGetGuardsQuery` | `GET /v1/guard` | `per_page` (100 for the select), `search` | ✅ live | [04](../assets/live-operations/04-get-guard-list.png) |
| 5 | `useResolveIncidentMutation` | `POST /v1/incident/{id}/resolve` | `_method=PUT` only | ✅ live | [05](../assets/live-operations/05-resolve-incident.png) |

### SOS (panic alerts)

| # | Hook | Method & URL (as sent) | Params / body | Status | Screenshot |
|---|---|---|---|---|---|
| 6 | `useGetPanicAlertsQuery` | `GET /v1/panic-alerts` | `page`, `per_page` (12), `status` (`active` \| `dispatched` \| `resolved` \| `cancelled`, omitted for All); `community_id` in the type, unused | ✅ live | [06](../assets/live-operations/06-get-sos-list.png) |
| 7 | `useGetPanicAlertQuery` | `GET /v1/panic-alerts/{id}` | — | ✅ live | [07](../assets/live-operations/07-get-sos-details.png) |
| 8 | `useLazyGetSosAudioTokenQuery` | `GET /v1/panic-alerts/{id}/audio-stream-token` | — (fetched fresh on every "Listen Live" and on token renewal) | ✅ live | [08](../assets/live-operations/08-get-sos-audio-stream-token.png) (token redacted) |
| 9 | `useDispatchSosMutation` | `POST /v1/panic-alerts/{id}/dispatch` | `responding_officer`, `patrol_unit`, `patrol_phone`, `eta_minutes`, `_method=PUT` | ✅ live | [09](../assets/live-operations/09-dispatch-sos-patrol-unit.png) |
| 10 | `useResolveSosMutation` | `POST /v1/panic-alerts/{id}/resolve` | `_method=PUT` only | ✅ live | [10](../assets/live-operations/10-resolve-sos.png) |

Not used by the admin dashboard (resident/app side): `trigger sos`, `update telemetry`, `get currently active SOS`, `cancel SOS`.

Cache: incidents use the `LiveOperations` tag, SOS the `Sos` tag, guards the `Guard` tag. Details are tagged `{type, id}`; each mutation invalidates its own tag, so the list and the open detail refetch.

### 2.1 Incident response shapes (sample data anonymised)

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

### 2.2 SOS response shapes (sample data anonymised)

**6. SOS list:** a Laravel paginator directly in `data` (no `counts`):

```json
{
  "success": true, "status_code": 200, "message": "Community panic alerts fetched successfully.",
  "data": {
    "current_page": 1,
    "data": [
      {
        "id": 11, "alert_code": "SOS-QDR8CW", "community_id": 1, "resident_id": 19, "guard_id": null, "user_id": 36,
        "lot_number": "23", "latitude": 23.8249165, "longitude": 90.3740605,
        "status": "active",
        "responding_officer": null, "patrol_unit": null, "patrol_phone": null, "eta_minutes": null,
        "is_audio_streaming": true, "is_audio_muted": false, "audio_channel": "sos_channel_sos-qdr8cw",
        "triggered_at": "2026-12-21T01:22:15.000000Z", "dispatched_at": null, "resolved_at": null, "cancelled_at": null,
        "created_at": "…", "updated_at": "…",
        "user": { "id": 36, "first_name": "<first>", "last_name": "<last>", "phone": "<phone>", "email": "<email>" },
        "resident": { "id": 19, "user_id": 36, "community_id": 1, "lot_number": "23" }
      }
    ],
    "from": 1, "last_page": 1, "per_page": 10, "to": 7, "total": 7, "path": "http://34.51.74.47/api/v1/panic-alerts", "links": [ … ]
  }
}
```

**7. SOS detail:** the same fields plus `community: { id, name }`. There's no `logs` array, so the UI builds the timeline from `triggered_at` / `dispatched_at` / `resolved_at` / `cancelled_at`.

**8. Audio stream token:** `data: { alert_id, alert_code, app_id, channel_name, uid, token, role: "subscriber", is_audio_streaming, is_audio_muted }`.

**9. Dispatch** and **10. Resolve:** `{ success, status_code, message }`.

### 2.3 How the data maps to the UI

| UI | Incident | SOS |
|---|---|---|
| Card badge | `INCIDENT` | `RESIDENT SOS` |
| Card title | `classification` | resident name (`user.first_name last_name`), else `alert_code` |
| Card subtitle | `Lot {resident.lot_number} • {location_details}` | `Lot {lot_number} • {alert_code}` |
| Card description | `details` | `Responding: officer • unit • ETA n min`, or "Awaiting dispatch. Live audio available.", or "Cancelled/Resolved without dispatch." |
| Card colour | `category` high/critical → red, else amber | `active` → red, `dispatched` → amber, closed → amber |
| Status | Pending / In Progress / Completed | Active / Dispatched / Resolved / Cancelled |
| Closed (green status, no action) | `completed` | `resolved`, `cancelled` |
| Card action | Assign Guard → / Reassign Guard → | Dispatch Unit → / Update Dispatch → |
| Time | `created_at` | `triggered_at` |
| Map top bar | no map | `latitude, longitude` → "23.8249° N, 90.3741° E" |
| Map marker | no map | marker at `latitude/longitude` (selected = pulsing red + pinned label, open = red dot, closed = grey dot) |
| Marker label | — | resident name, lot + code, `Responding: officer • unit` when dispatched |
| Details timeline | `logs[]` | timestamps |
| Header "Active Incidents" | `counts.pending + in_progress` (fallback: open items on page 1) | open (active + dispatched) SOS on page 1 |

---

## 3. How the flow works

- **Queue data:** two overview queries (page 1, 12 each, no filters) always run and poll every 30 s. They feed the **ALL** tab and the header count. The **SOS** and **INCIDENT** tabs run their own query with the tab's status, page (and search for incidents). When the tab args equal the overview args, RTK reuses the same cache entry, so no duplicate request. Switching tabs resets the incident search and the pages.
- **ALL:** SOS cards first, then incidents; no filters or pager (use the tabs for those).
- **Open an alert:** the grid → left-list View Transition (rule 0.2). Incidents open `IncidentDetailPanel`, SOS opens `SosDetailPanel`. Both are keyed by id, so switching alerts remounts them (and leaves any audio channel).
- **Live audio (SOS, not closed, `is_audio_streaming`):** "Listen Live" → fresh token → `AgoraRTC.createClient({ mode: "live", role: "audience" })` → `join(app_id, channel_name, token, uid)` → every published audio track is subscribed and played. States: idle / connecting / listening ("Waiting for the resident's device…" until audio arrives, "Receiving audio…" once it does) / error (with "Try Again"). It also has local mute, "Stop Listening", token renewal on `token-privilege-will-expire`, and an auto-leave on unmount, alert switch or resolve.
- **Open SOS:** the selected SOS is fetched again every 5 s (`OPEN_SOS_POLL_MS`). The panel, its map marker and its queue row all use that response, so a new location, mute, stopped audio or resolve shows without a reload. An SOS that was already closed when opened isn't polled. If the resident stops the audio while the admin is connected, the panel says so and keeps "Stop Listening".
- **Map:** every SOS in the current queue with GPS gets a marker; clicking a marker opens that alert. When an SOS is selected the map flies to it (zoom 16). Incidents have no map, and the Vector/Satellite switch is hidden for them. Vector Dark = OpenStreetMap tiles darkened with a CSS filter; Satellite = Esri World Imagery. Polling doesn't move the map (the viewport only changes when the selection or the set of coordinates changes).
- **Assign / dispatch:** one modal. Incident mode requires the guard and sends `guard_id`. SOS mode adds a required **ETA (minutes)**, and its guard picker is optional (it only fills in the officer name and phone, because the SOS dispatch body has no `guard_id`).
- **Resolve:** a `ConfirmModal`, then resolve; the actions, the audio card and the card's action button disappear.

---

## 4. Technical decisions

- **Agora Web SDK (`agora-rtc-sdk-ng` 4.24)**, official package by agora.io, loaded with a dynamic `import()` only when "Listen Live" is pressed. It builds as a separate 1.6 MB chunk, so the page itself stays light. `mode: "live"`, `role: "audience"` matches the backend's `role: "subscriber"` token (receive-only, never publishes the admin's mic). Log level is set to warnings.
- **Laravel method spoofing:** all mutations are `POST` + `_method=PUT` (PHP can't parse multipart on a real `PUT`).
- **Counts guard:** incident `counts` is only shown when `counts.all >= total` (the backend currently returns all zeros). SOS has no counts.
- `AssignGuardModal` is keyed by mode because react-hook-form fixes the zod resolver at creation. Its `defaults` are memoised in the page so the reset effect doesn't fire on every render.
- `alertMappers.ts` (renamed from `incidentAlert.ts`) holds both mappers and shared helpers (`personName`, `sosLot`, `gpsLabel`).
- **View Transitions** for the grid ↔ list animation (no dependency; skipped with `prefers-reduced-motion`).
- **Map: Leaflet 1.9 + react-leaflet 5**, no API key. Tiles: `tile.openstreetmap.org` (dark look via `invert + hue-rotate` on the tile pane only, so markers keep their colours) and Esri World Imagery for Satellite (OpenStreetMap has no satellite layer). Attribution stays visible, as both licences require. Markers are `L.divIcon` with Tailwind classes (no image assets). The map wrapper uses `isolate` so Leaflet's internal z-indexes (up to 1000) stay under dialogs. `minZoom 2` + `worldCopyJump` avoid empty space at world view.
- **No geocoding of incident addresses:** sending residents' addresses to a public geocoder (e.g. Nominatim) would share personal data with a third party and is unreliable for these addresses (plus codes, free text). Incidents need GPS from the app instead (see §7).

---

## 5. Design changes done (against the concept)

- 2026-12-23: tabs ALL/SOS/INCIDENT; grid-first with animated detail view; "All alerts" back button.
- 2026-12-23: incident status chips, search, pager; incident details panel (report, attachments, reporter, response unit, timeline).
- 2026-12-24: the static concept map drawing (fake streets, geofence ring, officer dots) was replaced by a real Leaflet map with real SOS positions, clickable markers, a no-GPS notice for incidents, and a legend for selected / open / closed SOS.
- 2026-12-24: SOS status chips + pager on the SOS tab; ALL becomes an overview with no filters. A new SOS details panel shaped around the SOS API: resident (phone, email, GPS → Google Maps), live audio card, response unit, ETA, timeline from timestamps. The dispatch modal shares the incident's assign modal (+ ETA). The map top bar shows real GPS for SOS. Card actions read "Update Dispatch →" / "Reassign Guard →" once assigned.

---

## 6. Verification done (real backend, logged in as the admin)

**Incidents (2026-12-23):** list/filters/search/paging, detail, assign guard and resolve on test incident **INC-12** (now in_progress → completed on the dev backend). Details in the previous revision of this section: all passed.

**SOS (2026-12-24):**
- `GET /v1/panic-alerts?page=1&per_page=12` → 200, 11 alerts; ALL shows 11 SOS + 12 incidents = 23.
- Status filter: active → 7, cancelled → 4, dispatched → 0, resolved → 0 (before the test), all → 11.
- Detail of **SOS-QDR8CW (id 11)**: resident, lot, community, GPS, status, the "SOS Triggered" timeline; map top bar `23.8249° N, 90.3741° E`.
- **Agora:** "Listen Live" fetched the token and **joined the channel successfully** (state CONNECTED, Agora stats endpoints 200). "Stop Listening" left it, and "Listen Live" again re-joined with a fresh token. No audio was received because no resident device is publishing on that channel (the SOS is from Dec 21).
- **Dispatch** on SOS-QDR8CW (officer "Security Guard", Unit 1, test phone, ETA 12): zod blocks empty unit/ETA/officer/phone; submit → status **dispatched**, response unit + "ETA 12 min" shown, timeline "Patrol Dispatched".
- **Resolve** on SOS-QDR8CW (no body) → status **resolved**, timeline "Resolved", audio card and actions hidden.
- **Real map:** 11 SOS markers placed at their API coordinates; selecting SOS-S6LR9Y flew to 23.7628, 90.4338 (Dhaka) with a pinned label; clicking another marker opened SOS-2JC6R3; Satellite loaded Esri tiles with attribution; selecting INC-3 showed the no-GPS notice and fit all markers; the dispatch modal overlay covers the map.
- Incident attachments: all 11 image URLs load (e.g. INC-3 Lot 143, 1320×990) and render as thumbnails.
- No console errors; `tsc -b` clean; `vite build` OK.
- **Side effect:** SOS-QDR8CW (test resident "evan 007") is now dispatched → resolved on the dev backend.
- **Not tested:** actually hearing audio (needs a resident device streaming live); the pager UI (fewer than 12 items per list); guard select on the SOS form (same code as the incident form, which was verified). Browser automation couldn't send keystrokes to the maximized window, so the SOS form was filled through DOM input events (the same React `onChange` path).

---

## 7. Open items / needed from you or the backend

- [ ] **Audio token expires immediately (backend bug).** `GET /v1/panic-alerts/{id}/audio-stream-token` builds the Agora token with an expiry of **0 seconds** (decoded from live tokens on 2026-12-27; the server clock is right). Agora then refuses any join slower than about a second: `CAN_NOT_GET_GATEWAY_SERVER ... dynamic key or token timeout`. The backend must set the token expiry (and the join privilege expiry) to a real lifetime, e.g. 3600 seconds. In Agora's AccessToken2 builders these values are seconds from now, not timestamps. The dashboard works around it: `useSosAudio` loads the SDK first, then retries up to 4 times with a new token. The resident app may hit the same error.
- [x] **Real audio test (web):** done 2026-12-28 with the resident web dashboard and a fake microphone tone: audio received, mute/unmute followed.
- [ ] **Mobile app audio:** confirm with the mobile team that the app publishes as a **host in a live-broadcast channel** (or a communication channel interoperable with it). The web listener joins as `live` + `audience`.
- [x] **Incidents have no GPS:** no longer needed. Incidents don't have a map (user decision, 2026-12-29).
- [ ] **SOS test coordinates are partly fake:** 3 alerts at 37.7858, -122.4064 (the iOS simulator default, San Francisco), one at 65.0, -111.3 (Canada) and one at -88.1, -11.1 (Antarctica). The map shows them exactly where the API says.
- [ ] **Tile usage for production:** `tile.openstreetmap.org` is fine for development and light use, but its usage policy discourages heavy production traffic. For production, consider a tile provider (e.g. MapTiler, Stadia, Thunderforest; usually a free tier + key) or self-hosted tiles.
- [ ] Guards/patrols have no live location in the API, so they can't be shown on the map yet.
- [ ] SOS dispatch has no `guard_id`: should the backend accept one so an SOS is linked to a guard record like incidents are?
- [ ] SOS list has no `search` and no `counts`; the header SOS count is from page 1 only.
- [ ] Incident `data.counts` is always 0 (backend bug, UI hides it).
- [ ] Postman shows the resolve calls as real `PUT`; the app's `POST` + `_method=PUT` works. Update Postman.
- [ ] Should "Cancel SOS" be an admin action too? (Not wired; it looks resident-side.)
- [ ] Guard select is capped at 100 guards; a searchable select is needed if there are more.
- [ ] Should the open alert be kept in the URL (`?alert=…`) for sharing/reload?

---

## 8. Discussion log

- **2026-12-23**: User: the queue should only have Incident and SOS. Asked whether "ALL" stays → user chose **ALL · SOS · INCIDENT**.
- **2026-12-23**: User (after talking with UX): the current design is only a concept; our design will change or update based on our API and data. The list (queue) comes first as a grid; clicking an item moves it to the left with animation and shows the middle (map) and right (details). User asked to record this as the Live Operations integration rule → §0.
- **2026-12-23**: User shared 5 Postman screenshots (admin incident list, incident details, assign guard, guard list, completed/resolve incident) to keep in the docs for later. Clarified that **"incident" = Live Operations**. Screenshots saved in `assets/live-operations/`; endpoints and responses documented in §2. The user's own working notes stay in `incident-api.md` (repo root, untracked). The 6th item (SOS list) hasn't been received yet.
- **2026-12-23**: User: "the incident part of live-operations is ready, integrate its API." Decisions asked: resolve body → **no body** (Mark as Completed only); testing → **user logs in, the incident APIs are tested live, and assign/resolve run on one test incident**. Integrated list/detail/assign/guard list/resolve; tested on INC-12. The user's docs were moved into `docs/api-integration/live-operations/`, so the screenshot links now point at `../assets/live-operations/`.
- **2026-12-24**: User: "integrate the SOS API" (Postman screenshots: SOS list, details, audio stream token, assign patrol unit, resolve; notes in `sos-api.md`, which stays untracked because its samples contain personal data). Asked where to test mutations → user chose **SOS-QDR8CW (id 11): dispatch, then resolve**. Agora tested "properly" as requested: the token and channel join are verified; actual audio needs a live resident stream.
- **2026-12-24**: User asked how the map works and why every location looks the same. Answer: it's a static concept drawing; only the labels change. Recorded in §7.
- **2026-12-24**: User: "make a real map with Leaflet + OpenStreetMap". Done: real SOS positions, Esri for Satellite, no geocoding of incident addresses (privacy), fake map decorations removed.
- **2026-12-27**: User reported the "token timeout" error on Listen Live. Cause: the backend token expires after 0 seconds. Added automatic retries in the dashboard; the backend still has to fix the expiry (§7).
- **2026-12-28**: Checked SOS dispatch with demo data for the client video. Fixed: the Dispatch and Assign Guard forms refused phone numbers with brackets, such as `+1 (876) 555-0143`; they now use the shared phone rule (`isValidPhone`).
- **2026-12-28**: Audio connection checked again on the real backend (read-only). "Listen Live" connected 9 out of 9 times in 1.3 to 4.4 seconds, on all 4 alerts marked as streaming; 2 of the 9 needed the automatic retry. Tokens still have a 0-second lifetime. No resident device was sending audio, so real sound is still untested (§7).
- **2026-12-28**: Fixed the grid → left-list animation: the queue panel's text was stretched for about 0.3 seconds while it shrank. The panel is now cropped instead of scaled (`::view-transition-old/new(alert-queue)` in `src/index.css`).
- **2026-12-28**: Real SOS audio test between the resident and admin dashboards passed. It reused and then resolved SOS-2JC6R3 (id 7), because the backend returns a resident's existing active alert, with its old location and time, instead of a new one.
- **2026-12-28**: User asked for the SOS details to refresh by themselves. Done and tested live with both dashboards (alerts 15 and 16, both created by the test and resolved): location, mute, stopped audio, and a half-typed dispatch form survives the refresh. The panel closing out on resolve was checked by replaying alert 16's status in the browser.
- **2026-12-28**: Fixed: after a dispatch or resolve from a status filter, the open alert left the filtered queue and its marker disappeared from the map. The map now always includes the open alert (`mapAlerts`). Not yet checked on a live SOS.
- **2026-12-29**: User: incidents must not have a map. Removed the map and its Vector/Satellite switch when an incident is open; the incident details now use the full width, with the timeline beside them on wide screens. SOS keeps the map. Checked on the real backend.
