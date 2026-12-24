# AGENTS.md — AI Agent Operating Manual

> This file is the **primary working contract** for any AI agent (Claude, GPT, Gemini, Cursor, Copilot, etc.) assigned to this project.
> Read this entirely before touching any file.

---

## 1. What This Project Is

**FullGuard Admin Dashboard** — a React + TypeScript single-page application for platform administrators.

- **Stack:** React 19, TypeScript (strict), Vite, Tailwind v4, Redux Toolkit + RTK Query, react-hook-form + Zod, react-router-dom v7, shadcn/ui (Radix), sonner (toasts), dayjs (dates)
- **`@` alias** resolves to `./src` in all imports
- See `PROJECT_GUIDE.md` for full technical reference
- See `docs/api-integration/` (README + one file per module) for which APIs are live, which modules are still dummy, and all open backend questions. **Update it at the end of every task.**

---

## 2. The Golden Rules

These rules are **non-negotiable**. Follow them without exception.

### 2.1 Type Everything
- Every API response must have an interface in `src/types/`.
- Use `I` prefix for interfaces (`IClient`, `IBooking`).
- Export all types from `src/types/index.ts`.
- Never use `any`. If you must, justify with `// eslint-disable-next-line @typescript-eslint/no-explicit-any`.

### 2.2 Always Use tryCatchWrapper for Mutations
```ts
const res = await tryCatchWrapper(
  mutationTrigger,
  { body?: payload, params?: { id } },
  { toastLoadingMessage: "Saving..." }
);
if (res?.success) {
  closeModal();
}
```
Never call `.unwrap()` or use try/catch directly. `tryCatchWrapper` handles loading toasts, success toasts, error toasts, and error normalization.

### 2.3 Never Write Dummy Data
All pages must use real API data. If the API doesn't exist yet, leave commented-out integration stubs — do NOT write dummy arrays.

**Exception:** during an explicit *design-only* task (see §2.8), a local static array is used so the page has something to render — but only alongside real, verified, then-commented-out integration code, never as a permanent substitute for it.

### 2.4 Follow the Standard Page Pattern
Every list/management page must follow this exact structure:
```tsx
<PageWraper title="Page Title" description="Page subtitle">
  <ReuseSearchInput ... />
  {isFetching ? <SpinLoader /> : <ReusableTable ... />}
  <DetailModal ... />
  <ConfirmModal ... />
</PageWraper>
```

### 2.5 Never Add Unused Code
- No commented-out code blocks in final output
- No `console.log` (except inside `tryCatchWrapper` which is shared utility)
- No dead imports
- TypeScript strict mode will catch `noUnusedLocals` and `noUnusedParameters`

### 2.6 Use Existing Components — Never Reinvent
Before creating any UI, check these first:
- `ReusableTable` — all tables
- `ReusableModal` / `ReusableSheet` — all modals/drawers
- `ConfirmModal` — all confirmations (delete, block, approve, reject)
- `ReuseSearchInput` — all search inputs
- `ReuseFilterSelect` — all filter dropdowns
- `Tag` (`ReuseTag`) — all status badges
- `SpinLoader` — all loading states within pages
- `PageWraper` — all page wrappers
- `FormInput`, `FormSelect`, `FormTextarea`, `FormUpload`, `FormDatePicker` — all form fields

### 2.7 Match Provided Designs Exactly
When the user gives a screenshot/mockup, treat it as the spec — match colors, spacing, alignment, and which elements appear (or don't) precisely, not "close enough."
- Reusing a shared component (§2.6) is still mandatory, but its *default* look is not sacred — override via props/`className` (e.g. `<Tag className="bg-green-500 text-white">` for a solid badge) when the design differs from the component's out-of-the-box theme.
- If a shared component's default rendering conflicts with the design in a way that will recur (e.g. an icon that shouldn't always show), make the relevant piece optional/configurable in the component itself rather than fighting it with overrides on every call site.
- Don't approximate spacing/alignment from memory of "similar" patterns elsewhere in the app — re-check the actual screenshot.
- Verify visually before calling it done — start the dev server, drive to the actual screen, and screenshot it next to the attachment. Don't declare a match from reading the code.

### 2.8 Design-Only Phase Workflow
If the user says the work is **design only** (no real backend to hit yet), that does not mean skip the API layer — it means build it for real, verify it, then park it. Follow this exact sequence; it supersedes §2.3 for this phase only:

1. **Match the attachment 100%** — see §2.7. This is non-negotiable even in design-only mode.
2. **Write the real integration first.** Define the type, add the real endpoint to `<feature>Api.ts` (real URL, method, params/body), and wire the real hook into the page/modal — not a stub, the actual call.
3. **Live-verify it before touching anything else.** Run the dev server, drive the real UI control (type in the search box, pick a filter option, submit the form/modal), and confirm via network inspection that the request fires with the exact shape expected:
   - Search input → the query param is always `searchParams` (never `searchTerm` or `search`).
   - Filter dropdowns → the param name matches the filter itself (a "Status" filter sends `status`, a "Category" filter sends `category`, a "Type" filter sends `type` — never a generic `filter` key).
   - Mutations (create/update/delete/toggle/approve/etc.) → confirm method, URL, and body match exactly what the form/modal collects.
4. **Comment the verified call back out** — the hook import, the hook invocation, and the `tryCatchWrapper` block — rather than deleting it. Leave a `// TODO: wire to use<X>Query/Mutation once the endpoint exists.` marker directly above the fallback.
5. **Fall back to a local static array** (`const DUMMY_X: IX[] = [...]`) so the page renders. Search/filter state still drives the visible controls (so the UI looks and feels real), but it does not need to actually filter the dummy array — the dummy set exists for visual review, not a filtering demo.
6. When the real backend is ready later: uncomment the query/mutation, delete the dummy array and the `TODO`, done.

Worked examples in this codebase: `src/pages/UserManagement/UserManagementPage.tsx`, `src/pages/OwnerManagement/OwnerManagementPage.tsx`, `src/pages/Listings/ListingsPage.tsx`, `src/pages/Advertisements/AdvertisementsPage.tsx`, `src/pages/PaymentsPayouts/PaymentsPayoutsPage.tsx`, `src/pages/ReviewsRatings/ReviewsRatingsPage.tsx`, `src/pages/BookingsDisputes/BookingsDisputesPage.tsx`.

---

## 3. Standard Workflow for a New Page

Follow these steps in order:

### Step 1 — Define Types
Create or update `src/types/<feature>.type.ts`:
```ts
import { IMeta } from "./promoCode.type"; // IMeta lives here

export interface IFeatureItem {
  _id: string;
  // ... all fields from API response
}

export interface IGetFeatureListResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IFeatureItem[];
    meta: IMeta;
  };
}
```
Then export from `src/types/index.ts`:
```ts
export * from "./feature.type";
```

### Step 2 — Create/Update the API File
File: `src/redux/features/<feature>/<feature>Api.ts`
```ts
import { IGetFeatureListResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const featureApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFeatureList: builder.query<IGetFeatureListResponse, GetFeatureArgs>({
      query: ({ page, limit, searchTerm }) => ({
        url: "/admin/feature",
        method: "GET",
        params: { page, limit, searchTerm },
      }),
      providesTags: [tagTypes.featureTag],
    }),
    createFeature: builder.mutation({
      query: (req) => ({
        url: "/admin/feature",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.featureTag],
    }),
  }),
});

export const { useGetFeatureListQuery, useCreateFeatureMutation } = featureApi;
export default featureApi;
```

### Step 3 — Write the Page Component
```tsx
import { useState } from "react";
import PageWraper from "@/Components/ui/CustomUi/PageWraper";
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
import Tag from "@/Components/ui/CustomUi/ReuseTag";
import { Button } from "@/Components/ui/button";
import { IFeatureItem } from "@/types";
import { useGetFeatureListQuery } from "@/redux/features/feature/featureApi";
import { formatDate } from "@/utils/dateFormet";

const FeaturePage = () => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const { data, isFetching } = useGetFeatureListQuery(
    { page: currentPage, limit, searchTerm: search.length > 0 ? search : undefined },
    { refetchOnMountOrArgChange: true }
  );

  const items = data?.data?.data ?? [];
  const total = data?.data?.meta?.total ?? 0;

  const columns: Column<IFeatureItem>[] = [
    {
      header: "#",
      accessorKey: "_id",
      render: (_, __, index) => (
        <span className="text-sm font-medium">
          {(currentPage - 1) * limit + index + 1}
        </span>
      ),
    },
    // ... other columns
    {
      header: "Action",
      accessorKey: "_id",
      render: (_, row) => (
        <Button variant="secondary" size="sm" className="text-xs py-1 h-auto"
          onClick={() => { setSelectedId(row._id); setIsDetailOpen(true); }}>
          View Details
        </Button>
      ),
    },
  ];

  return (
    <PageWraper title="Feature" description="Manage features">
      <ReuseSearchInput className="min-w-64" placeholder="Search..." setSearch={setSearch} setPage={setCurrentPage} />
      {isFetching ? (
        <div className="py-20 flex justify-center"><SpinLoader /></div>
      ) : (
        <ReusableTable data={items} columns={columns} pagination
          currentPage={currentPage} setCurrentPage={setCurrentPage} limit={limit} total={total} />
      )}
      {/* Modals here */}
    </PageWraper>
  );
};

export default FeaturePage;
```

### Step 4 — Write the Detail/Action Modal
Modals fetch their own data internally when given a `userId` or record ID:
```tsx
const FeatureDetailModal = ({ open, onClose, itemId }: Props) => {
  const { data, isFetching } = useGetFeatureDetailsQuery(itemId ?? "", {
    skip: !open || !itemId,
    refetchOnMountOrArgChange: true,
  });

  const item = data?.data;
  // render...
};
```

### Step 5 — Wire Confirm Actions
```tsx
<ConfirmModal<IFeatureItem>
  open={confirmOpen}
  onCancel={() => setConfirmOpen(false)}
  currentRecord={selectedRecord}
  onConfirm={handleConfirmAction}
  title="Delete Feature"
  description={`Are you sure you want to delete ${selectedRecord?.name}?`}
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
  iconPreset="delete"
/>
```

---

## 4. API Integration Rules

### URL Convention
- All API calls use paths relative to `VITE_PUBLIC_SERVER_URL`
- Image paths: prepend `getImageUrl()` from `@/helpers/config/envConfig`
  ```ts
  const src = item.profileImage ? `${getImageUrl()}${item.profileImage}` : undefined;
  ```

### Pagination Parameters
All list endpoints use these query params (always pass `searchTerm`, not `search`):
```ts
params: { page, limit, searchTerm }
```

### Search Param Rule
Only pass `searchTerm` when it has content:
```ts
searchTerm: search.length > 0 ? search : undefined
```

### RTK Query Skip Pattern
Skip queries when modal is closed or ID is missing:
```ts
{ skip: !open || !userId, refetchOnMountOrArgChange: true }
```

### Tag Invalidation
When a mutation should refresh multiple pages, invalidate all relevant tags:
```ts
invalidatesTags: [tagTypes.proUser, tagTypes.client]
```

### FormData Upload
```ts
const formData = new FormData();
formData.append("data", JSON.stringify({ fieldName: value }));
formData.append("image", file);
await tryCatchWrapper(createMutation, { body: formData });
```

---

## 5. Design System Rules

### Colors — Use CSS Tokens, Never Hex
| Token | Usage |
|---|---|
| `text-base-color` | Primary dark text |
| `text-secondbase-color` | Secondary/muted text |
| `bg-secondary-color` | Brand purple backgrounds |
| `text-secondary-color` | Brand purple text |
| `bg-background-color` | Page/card background grey |
| `bg-primary-color` | White |

Never use raw hex like `#8b48fb` or Tailwind generic colours like `text-gray-500` for content text.

### Status Tags — Always Use `<Tag>`
```tsx
<Tag theme="success">Active</Tag>
<Tag theme="error">Blocked</Tag>
<Tag theme="warning">Pending</Tag>
<Tag theme="blue">N/A</Tag>
```
Available themes: `success`, `error`, `warning`, `blue`, `purple`, `orange`

### Dates — Always Use `formatDate`
```ts
import { formatDate } from "@/utils/dateFormet";
// formatDate(value) → "Jan 15 2026"
// formatDateTime(value) → relative ("5 minutes ago", "Jun 15 2026")
```

### Spinner — Use `<SpinLoader>` Inside Pages
```tsx
{isFetching ? (
  <div className="py-20 flex justify-center"><SpinLoader /></div>
) : (
  <ReusableTable ... />
)}
```
Use `<Loading />` only for full-screen route-level loading.

### Empty States — Use Simple Text
```tsx
<div className="py-10 text-center text-secondbase-color text-sm">
  No items found.
</div>
```

---

## 6. Form Rules

All forms use react-hook-form + Zod:
```tsx
const schema = z.object({ name: z.string().min(1, "Required") });
type FormValues = z.infer<typeof schema>;

const { handleSubmit, control, reset } = useForm<FormValues>({
  resolver: zodResolver(schema),
  defaultValues: { name: "" },
});

// In JSX:
<FormInput control={control} name="name" label="Name" placeholder="Enter name" />
```

When editing, populate with `reset(existingData)` inside a `useEffect` watching the record.

---

## 7. File & Folder Conventions

```
src/
├── Components/
│   ├── Dashboard/<Feature>/    # Feature-specific modals and components
│   ├── ui/CustomUi/            # All shared/reusable components
│   └── Shared/                 # Layout pieces (sidebar, topbar)
├── pages/<Feature>/            # Page components (one per route)
├── redux/
│   ├── api/baseApi.ts          # RTK Query base — DO NOT MODIFY
│   ├── features/<feature>/     # featureApi.ts + featureSlice.ts (if needed)
│   └── tagTypes.ts             # Cache tags — add new tags here
├── types/                      # All TypeScript interfaces
│   └── index.ts                # Re-export everything
├── utils/                      # Utility functions
├── hooks/                      # Custom React hooks
├── schemas/                    # Zod validation schemas
└── helpers/config/             # Env vars only
```

Naming:
- **Components & Pages:** PascalCase files (`ClientsPage.tsx`, `ClientDetailModal.tsx`)
- **Hooks:** camelCase with `use` prefix (`useUserData.ts`)
- **API files:** camelCase with `Api` suffix (`clientApi.ts`)
- **Type files:** camelCase with `.type.ts` suffix (`client.type.ts`)
- **Type interfaces:** `I` prefix (`IClient`, `IGetClientsResponse`)

---

## 8. What NOT To Do

| Wrong | Right |
|---|---|
| Use `any` types | Define proper interfaces |
| Call mutations with raw try/catch | Use `tryCatchWrapper` |
| Use hex colours in JSX | Use `text-base-color`, `bg-secondary-color` etc. |
| Create new table/modal components | Use existing `ReusableTable`, `ReusableModal` |
| Hardcode dummy data | Wire real API or leave empty stubs |
| Use `console.log` in pages | Remove before finalising |
| Import from deep paths when `@/` alias works | Always use `@/` |
| Forget to export types from `src/types/index.ts` | Always export |
| Pass `search` as param | Always pass as `searchTerm` |
| Use `<Loading />` inside a page | Use `<SpinLoader />` inside pages |
| Write multi-line comment blocks | Zero comments unless the WHY is non-obvious |
| Duplicate existing utility logic | Use `formatDate`, `tryCatchWrapper`, `cn()`, `getAvatar()` |

---

## 9. History of Completed Work

| Feature | Status | Notes |
|---|---|---|
| Auth (Login, Me, Refresh, Logout, Forgot/OTP/Reset, Change Password) | ✅ Complete | Bearer access token + auto refresh on 401; see PROJECT_GUIDE §8. Admin role = `role.name` "Admin". Pending backend confirmation: OTP length |
| Overview / Dashboard | ✅ Complete | Stats, charts, top stylists, action-needed |
| Pro Users — Pending | ✅ Complete | Approve/reject with reason modal |
| Pro Users — All | ✅ Complete | Block/unblock, full profile modal |
| Pro Users — Unverified | ✅ Complete | Block/unblock |
| Clients | ✅ Complete | List + detail modal (subscription, addresses, block/unblock) |
| Categories | ✅ Complete | CRUD with image upload |
| Subscription Earnings | ✅ Complete | Paginated table, transaction history modal |
| Promo Codes | ✅ Complete | List with filter; Add/Edit modal exists but not wired to page |
| Portfolio Management | ✅ Complete | Grid of unverified portfolios, approve/reject |
| Legal (Terms / Privacy) | ✅ Complete | RichTextEditor with WYSIWYG |
| Profile Settings | ✅ Complete | Edit profile + change password tabs |
| Bookings | 🔶 Partial | Page exists with dummy data; API endpoints exist |
| Booking Payments | 🔶 Partial | Page exists with dummy data; API endpoints exist |
| Inbox / Chat | 🔶 Partial | UI only; no API; socket disabled |
| Manage Subscription Plans | 🔴 Hidden | Component + API exist; route is commented out |
