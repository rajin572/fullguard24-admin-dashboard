# Reminders

Things that are waiting on someone or on a later stage. When one is done, tick it and add the date.

| | Reminder | Module | Waiting on | When it matters | Added |
|---|---|---|---|---|---|
| [ ] | **Incidents need GPS.** Save `latitude` / `longitude` when a resident reports an incident, so incidents can be pinned on the map like SOS. Until then the map shows "No GPS for this incident". | Live Operations | Backend + resident app | Before incidents can appear on the map | 2026-12-24 |
| [ ] | **SOS audio token expires after 0 seconds.** The backend must give the Agora token a real lifetime, e.g. 3600 seconds. Until then "Listen Live" depends on retries and can still fail on slow connections. Details in [live-operations.md §7](live-operations/live-operations.md). | Live Operations | Backend | **Before SOS audio is used for real** | 2026-12-27 |
| [ ] | **Guard locations.** The API has no live location for guards, so they can't appear on the map. | Live Operations | Backend + guard app | Before guards can appear on the map | 2026-12-24 |
| [ ] | **Production map tiles.** OpenStreetMap's free tile servers are fine for development but discourage heavy production traffic. Choose a tile provider (most have a free tier with an API key) and change the tile URL in `src/utils/mapTiles.ts` (`MAP_TILES.vector`), which every map uses. The same applies to the area search (`src/utils/areaBoundary.ts`), which uses OpenStreetMap's free Nominatim service, and to the street shapes (`src/utils/streetShape.ts`), which use OpenFreeMap's free public tiles. | Live Operations, Sites & Fleet | Us: choose a provider and get a key | **Before going to production** | 2026-12-24 |
| [ ] | **Enrolling an officer fails.** `POST /v1/guard/add` returns 400 because the `guards` table needs a `name` value that the API never sets. Details in [guards-personnel.md §7](Guards%20%26%20Personnel/guards-personnel.md). | Guards & Personnel | Backend | Now: no officer can be added | 2026-12-28 |
| [ ] | **Community guard API errors.** The dashboard is wired, but the backend fails: adding a guard returns 400 (`community_id` column missing in the `guards` table) and the community guard list returns 500 (ambiguous `community_id`). Details in [guards-personnel.md §7](Guards%20%26%20Personnel/guards-personnel.md). | Guards & Personnel, Sites & Fleet | Backend | Before guards can be assigned to a community | 2026-12-24 |
| [ ] | **Guard qualifications and performance.** "Add Credential", the transcript and the Performance tab wait for their APIs. The guard list also needs site, post, duty status and scores. | Guards & Personnel | Backend | Before those tabs and columns can show data | 2026-12-24 |
| [ ] | **Community list is incomplete.** `/v1/community-list` only returns name, phases and gatehouses. Tier, guards, SLA, incidents, head of security and contract status columns, plus the tier/status filters, come back when the API sends them. | Sites & Fleet | Backend | When the list API is extended | 2026-12-24 |

Module details and smaller open questions stay in each module's "Open items" section, e.g. [live-operations.md §7](live-operations/live-operations.md).
