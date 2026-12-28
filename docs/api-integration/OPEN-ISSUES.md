# Baki shomossha (Open Issues)

Dashboard-er shob baki error ar jhamela ek jaygay. Last update: **2026-12-28**.

Kono ta thik hole tar "Ekhon" line bodle ✅ ar tarikh likhte hobe.

| Mark | Mane |
|---|---|
| ❌ | Kaj kore na |
| ⚠️ | Kaj kore ba code ready, kintu kichu baki |
| ✅ | Dashboard-e problem nai |

| # | Shomossha | Ke thik korbe | Obostha |
|---|---|---|---|
| 1 | Officer add hoy na | Backend | ❌ |
| 2 | Community-r guard list ashe na | Backend | ❌ |
| 3 | Community-te guard add hoy na | Backend | ❌ |
| 4 | Listen Live-er token 0 second-e expire hoy | Backend | ⚠️ |
| 5 | Guard edit-e na pathano field khali hoye jay | Backend (confirm) | ✅ |
| 6 | Community edit-e SQL error | Backend | ✅ |
| 7 | Incident-er count shob somoy 0 | Backend | ⚠️ |
| 8 | Standing order delete-er por purono version theke jay | Backend | ⚠️ |
| 9 | Leave-er din gonay mil nai | Backend (confirm) | ⚠️ |
| 10 | Dispatch-er por SOS marker harae jeto | Dashboard | ⚠️ |
| 11 | Live Operations-er search icon kaj kore na | Dashboard | ❌ |

**Client test-er age 1, 2 ar 3 thik howa lagbe.**

## 🔴 Error ashe, kaj hoy na

### 1. Officer add
- **Page:** Guards & Personnel → "Enrol Officer"
- **Ki korle ki hoy:** form fill kore "Complete Enrolment" chaple **error ashe, officer add hoy na**
- **API:** `POST /v1/guard/add`
- **Problem:** server `guards` table-er `name` ghor ta fill kore na. Error: `Field 'name' doesn't have a default value` (400)
- **Ki kora hoyeche:** dashboard officer-er pura naam `name` hisebe pathay, kintu server seta ney na
- **Ekhon:** ❌ error ache (2026-12-28). Server thik korte hobe.

### 2. Community-r guard list
- **Page:** Sites & Fleet → community → "Guards" tab
- **Ki korle ki hoy:** "Guards" tab chaple loader ghure, tarpor **list ashe na**
- **API:** `GET /v1/communities/guards/list`
- **Problem:** server 500 error dey: `Column 'community_id' in where clause is ambiguous`
- **Ki kora hoyeche:** list ashle post ar designation thik moto dekhabe, seta ready
- **Ekhon:** ❌ error ache (2026-12-28). Server thik korte hobe.

### 3. Community-te guard add
- **Page:** Sites & Fleet → community → "Guards" tab → "+ Add Guard". Notun community add-er step 5 ar Enrol Officer-e site select korleo ei API lage.
- **Ki korle ki hoy:** guard select kore "Add Guard" chaple **error ashe, add hoy na**
- **API:** `POST /v1/communities/guards/add`
- **Problem:** `guards` table-e `community_id` column nai (400). 2 number-er karon-o khub shombhob eitai.
- **Ki kora hoyeche:** Enrol Officer-e server officer-er ID na dile dashboard email diye officer-ke khuje ney
- **Ekhon:** ❌ 2026-12-24-e error chilo, tarpor ar test hoy nai. Server thik korte hobe.

## 🟠 Kaj kore, kintu jhamela ache

### 4. Listen Live
- **Page:** Live Operations → SOS → "Listen Live"
- **Ki korle ki hoy:** "Listen Live" chaple connect hoy, kintu **net slow hole fail korte pare**
- **API:** `GET /v1/panic-alerts/{id}/audio-stream-token`
- **Problem:** token 0 second-e expire hoy. 3600 second dorkar.
- **Ki kora hoyeche:** fail korle dashboard nije nije 4 bar porjonto cheshta kore
- **Ekhon:** ⚠️ 2026-12-28-e connect hoyeche. Token-er somoy server-e barate hobe.

### 5. Guard edit
- **Page:** Guards & Personnel → officer edit → "Save Changes"
- **Ki korle ki hoy:** edit kore save korle **thik moto save hoy**
- **API:** `POST /v1/guard/{id}` (`_method=PUT`)
- **Problem:** je field pathano hoy na, server seta khali kore dey
- **Ki kora hoyeche:** dashboard fill kora shob field ekshathe pathay
- **Ekhon:** ✅ dashboard-e problem nai. Backend-er kache confirm korte hobe eta icche kore kina.

### 6. Community edit
- **Page:** Sites & Fleet → community edit
- **Ki korle ki hoy:** edit kore save korle **thik moto save hoy**
- **API:** `POST /v1/communities/{id}` (`_method=PUT`)
- **Problem:** `admin_first_name` na pathale server SQL error dey, validation error na
- **Ki kora hoyeche:** dashboard admin-er naam shob somoy pathay
- **Ekhon:** ✅ dashboard-e problem nai. Server-e thik kora bhalo.

### 7. Incident-er count
- **Page:** Live Operations → INCIDENT
- **Ki korle ki hoy:** list ashe, kintu **kon status-e koyta, seta dekha jay na**
- **API:** `GET /v1/admin/incident`
- **Problem:** server `counts` shob somoy 0 pathay
- **Ki kora hoyeche:** vul 0 na dekhiye number ta lukiye rakha hoyeche
- **Ekhon:** ⚠️ server thik korte hobe

### 8. Standing order delete
- **Page:** Sites & Fleet → community → "Standing Orders" tab
- **Ki korle ki hoy:** order delete hoy, kintu **server-e purono version number theke jay**
- **API:** `DELETE /v1/standing-orders/{id}`
- **Problem:** server `active_standing_order_version` update kore na
- **Ki kora hoyeche:** dashboard order list dekhe nije thik version dekhay
- **Ekhon:** ⚠️ dashboard-e thik dekhay, server thik korte hobe

### 9. Leave-er din
- **Page:** Rosters & Duty Shifts → leave request list
- **Ki korle ki hoy:** 20–22 December-er leave-e **2 din lekha, kintu 3 din block hoy**
- **API:** `GET /v1/leave-requests`
- **Problem:** `total_days` ar block kora din-e mil nai
- **Ki kora hoyeche:** kichu kora hoy nai, konta thik seta jana nai
- **Ekhon:** ⚠️ backend-er kache confirm korte hobe

## 🟡 Dashboard-er kaj

### 10. SOS-er map
- **Page:** Live Operations → SOS → "Active"
- **Ki korle ki hoy:** "Dispatch Unit" diye guard pathale **age lal marker harae jeto**
- **API:** `POST /v1/panic-alerts/{id}/dispatch`, tarpor `GET /v1/panic-alerts`
- **Problem:** dashboard-er bug chilo
- **Ki kora hoyeche:** SOS khola thakle marker map-e theke jay
- **Ekhon:** ⚠️ code ready, asol SOS diye check baki

### 11. Search icon
- **Page:** Live Operations → search icon
- **Ki korle ki hoy:** icon chaple **shudhu ekta nokol message ashe**
- **API:** kono API nai
- **Problem:** icon ta asole kono kaj kore na
- **Ki kora hoyeche:** kichu kora hoy nai
- **Ekhon:** ❌ dashboard-e thik korte hobe

### Aro ja baki
- Command Centre ar je page-er API nai, oigula ekhono dummy data dekhay.
- `docs/`-er API note-e resident-der naam, phone ar email ache. Placeholder diye bodlate hobe.

## ⚪ Live server-e ekhono test hoy nai
- [ ] Password change, forgot password, sign out
- [ ] Notun officer add (1 number thik howar por)
- [ ] Community delete
- [ ] Leave ba overtime reject
- [ ] Asol phone theke Listen Live-er shobdo

## Backend developer-er jonno message

```text
Live server (http://34.51.74.47/api) issues, most urgent first:

1. POST /v1/guard/add -> 400 "Field 'name' doesn't have a default value".
   The insert never fills guards.name. Fill it from first_name + last_name, or make the column nullable.
2. POST /v1/communities/guards/add -> 400 "Unknown column 'community_id'" on the guards table (seen 24 Dec).
3. GET /v1/communities/guards/list -> 500 "Column 'community_id' in where clause is ambiguous".
   Most likely the same cause as 2: the guards table has no community_id column. Prefixing the table name alone would not fix it.
   For 1 to 3, please check for pending migrations on live (php artisan migrate:status).
4. GET /v1/panic-alerts/{id}/audio-stream-token -> the Agora token expires after 0 seconds. Please set the token and join privilege expiry to 3600.
5. POST /v1/guard/{id} (_method=PUT) clears fields that are not sent. Is this intended?
6. POST /v1/communities/{id} (_method=PUT) without admin_first_name returns a raw SQL error (400). It should be a 422 validation error.
7. GET /v1/admin/incident -> data.counts is always 0.
8. DELETE /v1/standing-orders/{id} does not reset the community's active_standing_order_version.
9. Leave total_days: 20 to 22 December returns 2, but the leave blocks 3 days. Which is correct?

Also, API errors return raw SQL text to the client (1, 2, 3 and 6). Please hide it on the live server.
```
