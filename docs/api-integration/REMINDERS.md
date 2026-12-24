# Reminders

Things that are waiting on someone or on a later stage. When one is done, tick it and add the date.

| | Reminder | Module | Waiting on | When it matters | Added |
|---|---|---|---|---|---|
| [ ] | **Incidents need GPS.** Save `latitude` / `longitude` when a resident reports an incident, so incidents can be pinned on the map like SOS. Until then the map shows "No GPS for this incident". | Live Operations | Backend + resident app | Before incidents can appear on the map | 2026-12-24 |
| [ ] | **Guard locations.** The API has no live location for guards, so they can't appear on the map. | Live Operations | Backend + guard app | Before guards can appear on the map | 2026-12-24 |
| [ ] | **Production map tiles.** OpenStreetMap's free tile servers are fine for development but discourage heavy production traffic. Choose a tile provider (most have a free tier with an API key) and change the tile URL in `TacticalGeofenceMap.tsx` (`TILES.vector`). | Live Operations | Us: choose a provider and get a key | **Before going to production** | 2026-12-24 |

Module details and smaller open questions stay in each module's "Open items" section, e.g. [live-operations.md §7](live-operations/live-operations.md).
