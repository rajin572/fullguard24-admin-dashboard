# Sites & Fleet Scope: API Integration

**Status:** ✅ Communities, incidents tab and standing orders run on the real API · **Last updated:** 2026-12-24
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Communities`, `Standing Order`. Screenshots in [`assets/sites-fleet/`](../assets/sites-fleet/).

> The backend calls a site a **community**.

---

## 0. Module rules (from the user and UX comments)

1. The UI follows the API data. Columns and fields the API doesn't have are not shown with dummy values.
2. The community boundary is a real **polygon**, never a radius.
3. `version_label` is a number only (`1.2`), without a "v".
4. Subscription tiers are static for now.
5. No "Download SOP PDF" button.
6. The officer details modal belongs to Guards & Personnel, so it was removed from this page.

---

## 1. Pages covered

Route: `/admin/sites-fleet`. Files are under `src/Components/Dashboard/SitesFleet/`.

| Screen | File | APIs used | Status |
|---|---|---|---|
| Community table, search, edit, delete | `pages/SitesFleet/SitesFleetPage.tsx`, `SitesFleetTable.tsx` | 1, 5 | ✅ |
| Add / Edit wizard (6 steps) | `AddSiteCommunityModal/` | 2, 3, 4, guard list | ✅ |
| Boundary map (search, draw, read-only) | `shared/BoundaryMap.tsx`, `utils/areaBoundary.ts` | OpenStreetMap | ✅ |
| Overview, Contract tabs | `SiteDrillDownModal/` | 2, incident counts | ✅ |
| Guards tab | `SiteGuardsTab.tsx`, `AddCommunityGuardForm.tsx` | [guard APIs 1, 6, 7, 8](../Guards%20%26%20Personnel/guards-personnel.md#2-endpoints) | ⏳ wired, blocked by backend errors |
| Incidents tab | `SiteIncidentsTab.tsx` | `GET /v1/admin/incident?community_id=` | ✅ |
| Standing Orders tab | `SiteStandingOrdersTab.tsx`, `StandingOrderForm.tsx` | 6 to 10 | ✅ |

---

## 2. Endpoints

Hooks: `redux/features/sitesFleet/sitesFleetApi.ts`. Types: `types/sitesFleet.type.ts`. All use the admin Bearer token and form-data bodies.

| # | Hook | Method & URL (as sent) | Params / body | Tested live | Screenshot |
|---|---|---|---|---|---|
| 1 | `useGetCommunitiesQuery` | `GET /v1/community-list` | none; returns every community, no paging | ✅ | [01](../assets/sites-fleet/01-get-community-list.png) |
| 2 | `useGetCommunityQuery` | `GET /v1/communities/{id}` | none | ✅ | [02](../assets/sites-fleet/02-get-community-details.png) |
| 3 | `useCreateCommunityMutation` | `POST /v1/communities` | community body + `admin_email`, `admin_password` | ❌ payload checked only | [03](../assets/sites-fleet/03-add-community-part-1.png), [04](../assets/sites-fleet/04-add-community-part-2.png) |
| 4 | `useUpdateCommunityMutation` | `POST /v1/communities/{id}` | community body + `_method=PUT` | ✅ | [05](../assets/sites-fleet/05-update-community.png) |
| 5 | `useDeleteCommunityMutation` | `DELETE /v1/communities/{id}` | none | ❌ request checked only | [06](../assets/sites-fleet/06-delete-community.png) |
| 6 | `useCreateStandingOrderMutation` | `POST /v1/standing-orders` | `community_id`, `version_label`, `reviewer_name`, `title`, `instructions` | ✅ | [07](../assets/sites-fleet/07-add-standing-order.png) |
| 7 | `useUpdateStandingOrderMutation` | `POST /v1/standing-orders/{id}` | same as 6 + `_method=PUT` | ✅ | [08](../assets/sites-fleet/08-update-standing-order.png) |
| 8 | `useDeleteStandingOrderMutation` | `DELETE /v1/standing-orders/{id}` | none | ✅ | [09](../assets/sites-fleet/09-delete-standing-order.png) |
| 9 | `useGetStandingOrdersQuery` | `GET /v1/standing-orders` | `community_id`, `page`, `per_page` (10); `search` is supported but unused | ✅ | [10](../assets/sites-fleet/10-get-standing-order-list.png) |
| 10 | `useGetStandingOrderQuery` | `GET /v1/standing-orders/{id}` | none; fills the edit form | ✅ | [11](../assets/sites-fleet/11-get-standing-order-details.png) |

**Community body:** `admin_first_name`, `admin_last_name`, `admin_phone`, `community_name`, `legal_entity_name`, `classification_type`, `parish`, `city`, `street_address`, `official_email`, `office_phone`, `phases[]`, `total_lots`, `active_gatehouses[]`, `subscription_tier`, `contract_start`, `contract_end` (`YYYY-MM-DD`), `anti_sleep_time` (minutes), `minimum_guard_arming`, `boundary_polygon[i][lat]`, `boundary_polygon[i][lng]`.

---

## 3. How each flow works

- **Add community:** Basic Identity → Site Details → Admin Account → Plan & Contract → Security Fleet → Review. Each step is validated before the next opens.
- **Edit community:** same wizard filled from endpoint 2. The admin email is read-only and there is no password field.
- **Boundary:** the map opens on Jamaica (or on the saved boundary when editing). Click a place, or search an area and pick a result, to get a ready-made boundary, then adjust it. Drag a corner to move it, a small dot to bend a side, or the centre button to move the whole shape. Right-click a corner to remove it. A click outside the shape makes a new one there. Smaller, Larger, Undo and Clear are available. At least 3 points are required.
- **Add standing orders:** "+ Add Standing Order" adds more title/instruction pairs under one version and reviewer. The API takes one per request, so they are sent one after another. If one fails, only the unsaved ones stay in the form.

---

## 4. Technical decisions

- **Official outlines are simplified to 30 points or fewer, street shapes to 16,** so they can be dragged by hand. Each point is two form fields, and PHP drops fields after 1000 by default.
- **Area search runs only on the Search button**, never while typing, to respect Nominatim's usage policy. Only the typed text is sent.
- **A map click looks up the outline under that point** (Nominatim `/reverse`, sends the clicked coordinates). The map zoom decides the size: zoomed in gives a neighbourhood, zoomed out gives a city or parish.
- **Street shape** (`utils/streetShape.ts`): if there is no outline, or it is much larger than the view, the shape is built from the street blocks around the click, about half as tall as the map. This is common in Jamaica, where OpenStreetMap stores many towns as a single point. Roads, rivers and coastlines come from OpenFreeMap vector tiles (free, no key), read with `pbf` and `@mapbox/vector-tile`. Where no road closes a side, that side is rounded. A simple 8-corner shape is used only when the map data can't be loaded.
- **Contract dates** use only the date part of the API's UTC value, so they don't shift by a day in Jamaica.
- **Contract status** (Pending / Active / Expired) is worked out from the contract dates.
- **The SOP version badge** comes from the newest standing order, not `active_standing_order_version` (see §7).
- **Incident category and severity** are filtered in the browser on the latest 100 incidents, because the API only supports `search`. In the API, `category` is the severity and `classification` is the kind of incident.

---

## 5. Design changes

- Step 2: phases and gatehouses are tag inputs; boundary map added. Step 5: guard rows with designation and **assigned gate**, "+ Add Guard".
- Drill-down tabs: Overview, Guards ("+ Add Guard"), Incidents, Standing Orders, Contract.
- Removed because the API has no such data: site identifier, deployment features, monthly retainer, SLA target, hourly rates, average response SLA (replaced by Resolved), Qualifications tab, Log Field Incident, signature audit log.

---

## 6. Verification done (2026-12-24)

- **Real backend:** list, details, incidents (12, search, filters), standing order add / edit / delete, community save with unchanged values (no field changed).
- **Requests intercepted in the browser:** create payload matches the Postman keys; delete asks for confirmation; a standing order failing halfway keeps only the unsaved one.
- **Boundary map:** Dhaka District (55 points) and Portmore (48 points) loaded; draw, drag, remove, undo and clear work.
- **Click to create a boundary:** Dhaka neighbourhood (4 points), Dhaka city (43 points), Clarendon parish, May Pen (street shape). Dragging a corner, a side and the whole shape, removing a corner, undo, clicking inside and outside, a failed lookup and an edit made during a slow lookup also work.
- **Street shapes:** 12 places in Jamaica checked by eye; 210 clicks across six towns gave no empty and no self-crossing shape. Nothing was saved to the backend.
- **Not tested:** add and delete community on the real backend, paging with more than 10 rows.

---

## 7. Open items

- [ ] **Add community on the real backend:** needs one manual run, because it creates a real admin account.
- [ ] **Community guard API** is wired (Guards tab and wizard step 5) but returns errors (see [REMINDERS.md](../REMINDERS.md)).
- [ ] **Backend: `active_standing_order_version` is not reset on delete.** Phoenix Village Park 1 still says `1.3` after the v1.3 test order was deleted; the newest order is `1.2`.
- [ ] **Backend: update community fails with a raw SQL error (400)** when `admin_first_name` is missing. It should be a 422, and SQL text should not reach the client.
- [ ] **Backend: `GET /v1/communities` returns 500** (undefined relationship `admin` on `Community`). Not used by the dashboard.
- [ ] Command Centre still has its own dummy copy of the drill-down modal.

---

## 8. Discussion log

- **2026-12-24:** API notes, Postman screenshots and UX comments received. Boundary must be a polygon like a real area on a map. More community fields and the guard API will follow.
- **2026-12-24:** Clicking a place on the map should give a ready-made polygon in that place's shape, which the admin then adjusts.
- **2026-12-24:** The boundary map must be easier to use: no plain squares, and maps open on Jamaica by default. The Live Operations map now also opens on Jamaica when no alert has GPS.
