# API Integration Log

One file per module. A module's file is created (or updated) as soon as any of its pages is wired to the real backend, or as soon as the user sets rules for that module. A module file's rules override the general design rules in AGENTS.md for that module.

| Module | File | Status |
|---|---|---|
| Auth | [auth.md](auth.md) | ✅ Done. Contract-mock tested end to end; one manual login on the real backend pending |
| Command Centre | — | ⏳ Not started (design-only, dummy data) |
| Live Operations (backend: Incidents + SOS/panic alerts) | [live-operations.md](live-operations/live-operations.md) | ✅ **Incidents and SOS live and tested on the real backend** (lists with filters/paging, details, assign guard / dispatch patrol, resolve, guard list, Agora live-audio join, real Leaflet/OpenStreetMap map with SOS GPS). Open: real audio test with a resident device, GPS for incidents, backend `counts` bug |
| Sites & Fleet Scope (backend: Communities + Standing Orders) | [sites-fleet.md](Sites%20%26%20Fleet%20Scope/sites-fleet.md) | ✅ **Communities, incidents tab and standing orders on the real API.** Tested live except add and delete community. Waiting on: fixes to the community guard API, more fields on the community list |
| Guards & Personnel | [guards-personnel.md](Guards%20%26%20Personnel/guards-personnel.md) | ✅ **List, search, details, edit, device update and qualifications live.** Community guard list works. ⏳ Enrol and community add/remove wired, to be run once from the dashboard; performance has no API |
| Rosters & Duty Shifts | [rosters-duty-shifts.md](Rosters%20%26%20Duty%20Shifts/rosters-duty-shifts.md) | ✅ **Shifts, leave review and overtime review live and tested on the real backend.** Open: small points to confirm with the backend |
| Security & Vigilance | — | ⏳ Not started (design-only, dummy data) |
| Clients & Communities | — | ⏳ Not started (design-only, dummy data) |
| Contracts & Invoicing | — | ⏳ Not started (design-only, dummy data) |
| Payroll & Jamaican Statutory | — | ⏳ Not started (design-only, dummy data) |
| Operator Finance (P&L) | — | ⏳ Not started (design-only, dummy data) |
| Reports & Analytics | — | ⏳ Not started (design-only, dummy data) |
| System Administration | — | ⏳ Not started (design-only, dummy data) |

"Design-only" means the page renders a local `DUMMY_*` array and its integration code is commented out under a `// TODO: wire ...` marker (AGENTS.md §2.8).

**Pending reminders:** see [REMINDERS.md](REMINDERS.md). **All open errors, page by page:** see [OPEN-ISSUES.md](OPEN-ISSUES.md).

## What every module file contains

1. **Pages covered**: page, route, file, APIs used, status.
2. **Endpoints**: hook, method + URL, auth, body/params, response fields used.
3. **How each flow works**: step by step, including redirects and cookies/state.
4. **Technical decisions**: anything non-obvious, and why.
5. **Design fixes done**: what was corrected against `design-pic/`.
6. **Verification done**: what was tested, and what was not (and why).
7. **Open items / needed from you or the backend**: checklist.
8. **Discussion log**: dated notes of requests, decisions and rules from the user.

---

## Backend conventions (apply to every module)

| Item | Value |
|---|---|
| Base URL | `VITE_PUBLIC_SERVER_URL` = `http://34.51.74.47/api`; every path starts with `/v1/...` |
| Image URL | `VITE_PUBLIC_IMAGE_URL` = `http://34.51.74.47` (avatars currently come back as absolute URLs) |
| Request body | **form-data** for every request, never JSON (`toFormData()` in `src/utils/toFormData.ts`). Arrays are sent as `phases[]`, lists of objects as `boundary_polygon[0][lat]` |
| Headers | `Accept: application/json`; protected routes `Authorization: Bearer <access_token>` (added by `baseApi`) |
| Success envelope | `{ success, status_code, message, data, meta? }` (`status_code`, **not** `statusCode`) |
| Validation error (422) | `{ message, errors: { field: ["..."] } }` |
| CORS | `Access-Control-Allow-Origin: *`, allows `authorization, accept`. Requests must **not** use `credentials: "include"` |
| Source of truth | Postman collection "Gemini Secure" |

---

## Cross-module open items

- [ ] **Commented-out stubs don't match the real backend.** The parked integration code in all 12 design-only modules assumes `/admin/...` paths (no `/v1`), JSON bodies, and a `statusCode` + `data.data`/`data.meta` envelope (33 type files). The real backend uses `/v1/...`, form-data, and `status_code` + top-level `meta`. The search param name is also inconsistent: `searchTerm` ×43 vs `searchParams` ×26, and AGENTS.md states both. **The real backend uses `search`** (seen on the incident and guard lists, with `per_page` for page size). → Re-check each module's stub against Postman before uncommenting it.
- [ ] **Unused API files** (nothing imports them): `amenity`, `dashboard`, `finance`, `governance`, `household`, `lot`, `maintenance`, `payroll`, `security`, `settings`, `verification`, `visitor` (`user` has 1 reference). Leftovers from an earlier template; delete once confirmed unneeded.
- [ ] **Stale reference docs.** `PROJECT_GUIDE.md` still has content from an older project (`beyond_main_*` cookies, `pianofesta` persist key, Pro Users/Clients endpoints), and AGENTS.md §9 lists features that don't exist here. Only the auth sections have been corrected.
- [ ] **`authSlice`** (persisted via redux-persist) is unused because tokens live in cookies. Left in place.
- Note: AGENTS.md says "`baseApi.ts` — DO NOT MODIFY", but the auth contract required Bearer + refresh there. The change was deliberate (see [auth.md §4](auth.md#4-technical-decisions)); don't revert it.
