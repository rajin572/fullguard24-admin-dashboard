# PROJECT_GUIDE.md — FullGuard Community Dashboard

> Comprehensive technical reference for developers and AI agents.
> For the AI agent operating contract (rules, workflow, dos/don'ts), see `AGENTS.md`.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Environment Setup](#3-environment-setup)
4. [Folder Structure](#4-folder-structure)
5. [Architecture](#5-architecture)
6. [Routing](#6-routing)
7. [State Management & API Layer](#7-state-management--api-layer)
8. [Authentication Flow](#8-authentication-flow)
9. [Design System](#9-design-system)
10. [Reusable Component Library](#10-reusable-component-library)
11. [Form System](#11-form-system)
12. [API Integration Guide](#12-api-integration-guide)
13. [All API Endpoints](#13-all-api-endpoints)
14. [TypeScript Types Reference](#14-typescript-types-reference)
15. [Page Inventory](#15-page-inventory)
16. [Feature Components](#16-feature-components)
17. [Utilities Reference](#17-utilities-reference)
18. [Best Practices](#18-best-practices)
19. [Known Quirks & Gotchas](#19-known-quirks--gotchas)
20. [Work History & Status](#20-work-history--status)

---

## 1. Project Overview

**Yatos Admin Dashboard** is the internal control panel for the Yatos platform — a marketplace connecting customers to owners of premium boats, aircraft, and vehicles for rental/charter bookings.

**Admin capabilities:**
- Manage platform users (view, suspend, ban)
- Verify owner accounts and documents; manage each verified owner's fleet and booking history
- Manage listings across transport categories (boat, air, land) — create, edit, feature
- Monitor bookings, resolve customer disputes, and process cancellations
- Track transactions and payouts; process refunds
- Moderate reviews and ratings, including flagging fraudulent content
- Create and manage sponsored advertisements and featured listings
- Reports & Analytics, Admin Team, and Legal Documents pages exist as scaffolded stubs (not yet built out)

**Internal package name:** `mino-dashboard` (legacy; do not rely on this)

---

## 2. Tech Stack

| Category | Library | Version | Notes |
|---|---|---|---|
| Framework | React | 19 | Concurrent features enabled |
| Language | TypeScript | 5+ | Strict mode: `noUnusedLocals`, `noUnusedParameters` |
| Bundler | Vite | Latest | `@` alias → `./src` |
| Styling | Tailwind CSS | v4 | No config file — all via `src/index.css @theme {}` |
| UI Primitives | shadcn/ui + Radix UI | Latest | Style: `new-york`, color: `neutral` |
| Routing | react-router-dom | v7 | `createBrowserRouter`, `Outlet`-based layouts |
| State | Redux Toolkit | v2 | RTK Query for all API calls |
| Persistence | redux-persist | v6 | Only `auth` slice; key: `"pianofesta"` |
| Data Fetching | RTK Query | (within RTK) | `injectEndpoints` pattern on shared `baseApi` |
| Forms | react-hook-form | v7 | Always paired with Zod resolver |
| Validation | Zod | v4 | Schemas in `src/schemas/` |
| Icons | lucide-react + react-icons | - | lucide is primary |
| Date utilities | dayjs | - | All formatting via `src/utils/dateFormet.ts` |
| Toasts | sonner | - | Used exclusively via `tryCatchWrapper` |
| Auth cookies | js-cookie | - | Reads/writes 3 specific cookies |
| JWT decoding | jwt-decode | - | Via `src/utils/jwt.ts` wrapper |
| Charts | recharts | v2 | AreaChart, BarChart |
| Image preview | react-photo-view | - | Full-screen lightbox |
| Rich text | Custom (no library) | - | `contentEditable` + `document.execCommand` |
| WebSocket | socket.io-client | v4 | Configured but disabled in `Main.tsx` |

---

## 3. Environment Setup

### Required `.env` file (place at project root)
```
VITE_PUBLIC_SERVER_URL=https://your-api-server.com/api/v1
VITE_PUBLIC_IMAGE_URL=https://your-image-server.com
VITE_PUBLIC_SOCKET_API=http://your-socket-server.com
```

### Current dev environment values
```
VITE_PUBLIC_SERVER_URL= https://nj3lnpq3-9876.inc1.devtunnels.ms/api/v1
VITE_PUBLIC_IMAGE_URL= https://nj3lnpq3-9876.inc1.devtunnels.ms
VITE_PUBLIC_SOCKET_API= http://10.10.10.31:6789
```

### Access helpers
```ts
import { getBaseUrl, getImageUrl } from "@/helpers/config/envConfig";
import { getSocketUrl } from "@/helpers/config/socket-config";
```

### Commands
```bash
npm run dev       # Start dev server
npm run build     # Production build (no source maps)
npm run lint      # ESLint check
npm run preview   # Preview production build
```

---

## 4. Folder Structure

```
src/
├── assets/
│   ├── AllImages.ts            # Centralized image/icon paths
│   └── video/notFound.mp4
├── Components/
│   ├── Charts/                 # recharts wrappers (AreaChart, BarChart)
│   ├── Dashboard/              # Feature-specific modals & sub-components
│   │   ├── BookingPayments/
│   │   ├── Bookings/
│   │   ├── Categories/
│   │   ├── Clients/
│   │   ├── Overview/
│   │   ├── ProfileSettings/
│   │   ├── PromoCodes/
│   │   ├── ProUsers/
│   │   ├── Subscription/
│   │   └── Subscriptions/
│   ├── Layout/                 # App shell: Main, DashboardLayout, Topbar
│   ├── Shared/                 # Sidebar, NavGroup, NavUser, etc.
│   └── ui/
│       ├── CustomUi/           # All reusable shared components (see §10)
│       └── [shadcn components] # button, avatar, dialog, etc.
├── context/
│   ├── socket-context.ts
│   └── SocketProvider.tsx
├── helpers/
│   └── config/
│       ├── envConfig.ts
│       └── socket-config.ts
├── hooks/
│   ├── useUserData.ts
│   ├── use-mobile.ts
│   └── useInfiniteScroll.ts
├── lib/
│   └── utils.ts                # cn() utility (clsx + tailwind-merge)
├── pages/                      # Page-level components (one per route)
│   ├── Auth/
│   ├── Bookings/
│   ├── Categories/
│   ├── Clients/
│   ├── Inbox/
│   ├── Overview/
│   ├── PortfolioManagement/
│   ├── PromoCodes/
│   ├── ProUsers/
│   ├── Settings/
│   └── Subscriptions/
├── redux/
│   ├── api/
│   │   └── baseApi.ts          # Shared RTK Query base — DO NOT MODIFY
│   ├── features/
│   │   ├── auth/               # authApi.ts + authSlice.ts
│   │   ├── booking/            # bookingApi.ts
│   │   ├── bookingPayment/     # bookingPaymentApi.ts
│   │   ├── category/           # categoryApi.ts
│   │   ├── client/             # clientApi.ts
│   │   ├── dashboard/          # dashboardApi.ts
│   │   ├── legal/              # legalApi.ts
│   │   ├── portfolio/          # portfolioApi.ts
│   │   ├── profile/            # profileApi.ts
│   │   ├── promoCode/          # promoCo​deApi.ts (has zero-width space in filename!)
│   │   ├── setting/            # settingApi.ts
│   │   ├── subscription/       # subscriptionApi.ts
│   │   └── user/               # userApi.ts
│   ├── hooks.ts                # useAppDispatch, useAppSelector
│   ├── store.ts                # Redux store + persistor
│   └── tagTypes.ts             # All cache invalidation tags
├── Routes/
│   ├── Routes.tsx              # createBrowserRouter root
│   └── admin.route.tsx         # Admin page route definitions
├── schemas/
│   ├── auth.ts                 # changePasswordSchema, profileSchema
│   └── confirmReason.ts        # confirmReasonSchema (factory)
├── types/
│   ├── Auth.type.ts
│   ├── client.type.ts
│   ├── category.type.ts
│   ├── legal.type.ts
│   ├── portfolio.type.ts
│   ├── promoCode.type.ts       # Also houses shared IMeta interface
│   ├── proUser.ts              # Legacy UI-only types (Client, Plan, etc.)
│   ├── proUser.type.ts         # API response types for pro users
│   ├── subscription.type.ts
│   └── index.ts                # Re-exports all types
├── utils/
│   ├── dateFormet.ts           # formatDate, formatDateTime, formetTime
│   ├── getAvatar.ts            # Initials from full name
│   ├── ImagePreviewer.tsx      # Image/file viewer component
│   ├── jwt.ts                  # decodedToken wrapper
│   ├── localStorage.ts         # Safe localStorage helpers
│   ├── routesGenerator.ts      # Route config array → RouteObject[]
│   └── tryCatchWrapper.ts      # Universal mutation handler with toasts
├── App.tsx
├── main.tsx
└── index.css                   # Tailwind v4 @theme{} + Google Fonts
```

---

## 5. Architecture

### High-Level Architecture
```
Browser
  └── React App (SPA)
        ├── Redux Store (RTK Query + auth slice + redux-persist)
        ├── react-router-dom (createBrowserRouter)
        │     ├── Public routes (Sign In, Forgot Password, OTP, Reset)
        │     └── Protected routes (all /admin/* paths)
        │           └── DashboardLayout (Sidebar + Topbar + Outlet)
        │                 └── Page components
        │                       └── RTK Query hooks → HTTP calls → API server
        └── sonner <Toaster /> (toast notifications)
```

### Data Flow
```
User action
  → Component calls RTK Query mutation hook
  → tryCatchWrapper orchestrates the call
  → RTK Query sends HTTP request with auth token header
  → API responds
  → RTK Query updates cache & invalidates tags
  → UI re-renders from updated cache
  → Toast shows success/error
```

### Component Architecture (per page)
```
Page Component (smart)
├── State: search, currentPage, selectedId, modal flags
├── RTK Query hooks (data fetching)
├── PageWraper (layout shell)
│   ├── ReuseSearchInput / ReuseFilterSelect
│   ├── SpinLoader OR ReusableTable
│   ├── Feature-specific Detail Modal
│   │   ├── Internal query (skip when closed)
│   │   └── Internal mutations via tryCatchWrapper
│   └── ConfirmModal (block/delete/approve etc.)
```

---

## 6. Routing

### Route Configuration

**Root entry:** `src/Routes/Routes.tsx` using `createBrowserRouter`

```
/                    → AuthRedirect (→ /admin/overview or /sign-in)
/sign-in             → SignIn
/forgot-password     → ForgotPassword
/forgot-password/otp-verify → OTPVerify
/update-password     → UpdatePassword
/admin/*             → ProtectedRoute → DashboardLayout → Outlet
*                    → NotFound
```

**ProtectedRoute logic:** Checks `useUserData()` hook. If no valid JWT or `role !== "admin"`, redirects to `/sign-in`.

### Admin Routes (`src/Routes/admin.route.tsx`)

All prefixed with `/admin/`:

| Route path | Page | Description |
|---|---|---|
| `overview` | `OverviewPage` | Dashboard home with KPIs and charts |
| `pro/pending` | `PendingUsersPage` | Pending pro user approvals |
| `pro/all-users` | `ProAllUsersPage` | All verified pro users |
| `pro/unverified` | `UnverifiedUsersPage` | Unverified pro users |
| `clients` | `ClientsPage` | Client management |
| `bookings` | `BookingsPage` | Booking management |
| `bookings/payments` | `BookingPaymentsPage` | Payment management |
| `inbox` | `MessagePage` | Admin inbox/chat |
| `categories` | `CategoriesPage` | Service category CRUD |
| `subscription/earnings` | `SubscriptionEarningsPage` | Subscription revenue |
| `portfolio-management` | `PortfolioManagement` | Portfolio review queue |
| `promo-codes` | `PromoCodesPage` | Promo code management |
| `settings/profile` | `ProfileSettingsPage` | Admin profile + password |
| `subscription/terms-and-conditions` | `TermsOfService` | Legal content editor |
| `subscription/privacy-policy` | `PrivacyPolicy` | Legal content editor |

**Adding a new route:** Add an entry to `admin.route.tsx`. The `routeGenerator()` utility converts the array to React Router `RouteObject[]` automatically.

---

## 7. State Management & API Layer

### Redux Store (`src/redux/store.ts`)
- Persist key: `"pianofesta"` (legacy name — do not change)
- Persisted slices: `["auth"]`
- Blacklisted: `baseApi` (RTK Query cache is never persisted)
- Storage: `localStorage` (with SSR-safe noop fallback)

### Base API (`src/redux/api/baseApi.ts`)
**Do not modify this file** unless adding global middleware.

- Base URL: `VITE_PUBLIC_SERVER_URL` (ends in `/api`; every path starts with `/v1/...`)
- Headers: `Accept: application/json`, plus `Authorization: Bearer <access_token>` when the access cookie exists
- No `credentials: "include"`: the API answers CORS with `Access-Control-Allow-Origin: *`, which browsers reject for credentialed requests. Auth is carried only by the Bearer header.
- `baseQueryWithReauth`: if a request that was sent with an access token gets a 401, it refreshes once (`POST /v1/auth/refresh` with `Bearer <refresh_token>`) and retries. Parallel 401s share one refresh promise. If refresh fails, cookies and RTK cache are cleared and the browser goes to `/sign-in`. Login/refresh/forgot/verify-otp/reset never trigger a refresh (a 401 there means bad credentials).

### Creating a New API Slice
```ts
// src/redux/features/myFeature/myFeatureApi.ts
import { IGetMyItemsResponse } from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const myFeatureApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyItems: builder.query<IGetMyItemsResponse, { page?: number; limit?: number; searchTerm?: string }>({
      query: ({ page, limit, searchTerm }) => ({
        url: "/admin/my-items",
        method: "GET",
        params: { page, limit, searchTerm },
      }),
      providesTags: [tagTypes.myFeatureTag],
    }),
    createMyItem: builder.mutation({
      query: (req) => ({
        url: "/admin/my-items",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.myFeatureTag],
    }),
    updateMyItem: builder.mutation({
      query: (req) => ({
        url: `/admin/my-items/${req.params.id}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.myFeatureTag],
    }),
    deleteMyItem: builder.mutation({
      query: (req) => ({
        url: `/admin/my-items/${req.params.id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.myFeatureTag],
    }),
  }),
});

export const {
  useGetMyItemsQuery,
  useCreateMyItemMutation,
  useUpdateMyItemMutation,
  useDeleteMyItemMutation,
} = myFeatureApi;

export default myFeatureApi;
```

### Tag Types (`src/redux/tagTypes.ts`)
When adding a new feature, add its tag here:
```ts
export const tagTypes = {
  // ...existing tags
  myFeature: "MyFeature",
};
```
And add to `tagTypesList` array too.

---

## 8. Authentication Flow

Backend contract: every request body is **form-data** (`toFormData()` in `src/utils/authSession.ts`); the response envelope is `{ success, status_code, message, data, meta? }` (`status_code`, not `statusCode`); 422 validation errors have the shape `{ message, errors }`.

All cookie/session logic lives in `src/utils/authSession.ts`. Use its helpers rather than calling `js-cookie` directly.

### Login (`pages/Auth/SignIn.tsx`)
1. `POST /v1/auth/login` with `email`, `password`
2. If `isAdminUser(res.data.user)` is false, the login is rejected with "Access denied"
3. `setAuthTokens(res.data, remember)`: "Remember me" sets 30-day cookies; otherwise they are session cookies. The choice is kept across refreshes.
4. Redirect to `/` (then `/admin/command-centre`)

**Admin role name:** `ADMIN_ROLE_NAMES` in `authSession.ts` = `["admin"]`, matched case-insensitively against `user.role.name`. Confirmed from `/v1/auth/me`: the admin account has `role.name: "Admin"` and `user_type: "super_admin"`. `avatar` comes back as an absolute URL, which `NavUser` uses as-is.

### Session
- `useUserData()` returns `{ user, isLoading, error, refetch, ... }` from `GET /v1/auth/me` (skipped if there is no access cookie)
- `ProtectedRoute`: no token → `/sign-in`; 401/403 or a non-admin role → clear session and redirect to `/sign-in`; any other error → Retry screen
- Sidebar name, role, email and avatar come from `/me` (`first_name`, `last_name`, `role.name`, `avatar`)
- Auth pages redirect to `/` if an access cookie exists

### Logout (`hooks/useLogout.ts`)
`POST /v1/auth/logout` (result ignored), then clear cookies, reset RTK cache, and go to `/sign-in`.

### Forgot Password Flow
| Step | Endpoint | Stored |
|---|---|---|
| Submit email | `POST /v1/auth/forgot-password` (`email`) | `forgetEmail` cookie (1h) |
| Resend OTP | same endpoint again | — |
| Verify OTP | `POST /v1/auth/verify-otp` (`email`, `otp`, `action=reset_password`) | `resetToken` cookie (1h) |
| Reset | `POST /v1/auth/reset-password` (`email`, `password`, `password_confirmation`, `reset_token`) | clears both → `/sign-in` |

The OTP and reset pages redirect to `/forgot-password` when their cookie is missing. OTP length is `OTP_LENGTH` in `schemas/otp.ts` (4). **Not yet confirmed with the backend.**

### Change Password
"Change password" in the sidebar user menu opens `Components/Shared/ChangePasswordModal.tsx` → `POST /v1/auth/change-password` (`current_password`, `password`, `password_confirmation`).

### Cookie Names (prefix `gemini_secure_admin_`)
| Cookie | Purpose |
|---|---|
| `accessToken` / `refreshToken` | Session token pair |
| `remember` | "Remember me" choice, reused when tokens rotate |
| `forgetEmail` / `resetToken` | Forgot-password flow |

---

## 9. Design System

### Tailwind v4 — No Config File
All design tokens are defined in `src/index.css` using `@theme {}`. There is no `tailwind.config.js` or `tailwind.config.ts`.

### Color Tokens
| CSS Variable | Tailwind Class | Value | Usage |
|---|---|---|---|
| `--color-primary-color` | `bg-primary-color` | `#ffffff` | White backgrounds |
| `--color-background-color` | `bg-background-color` | `#f3f3f3` | Page/card grey |
| `--color-secondary-color` | `bg-secondary-color`, `text-secondary-color` | `#8b48fb` | Brand purple |
| `--color-base-color` | `text-base-color` | `#313233` | Primary dark text |
| `--color-secondbase-color` | `text-secondbase-color` | `#28314e` | Secondary/muted text |
| `--color-error` | `text-error` | `#e53935` | Error red |
| `--color-success` | `text-success` | `#11c186` | Success green |
| `--color-warning` | `text-warning` | `#ffa500` | Warning orange |

**Rule:** Never use raw hex values or generic Tailwind color names (`text-gray-500`, `bg-purple-500`) for semantic content. Always use the token classes above.

### Typography
- **Font:** Figtree (Google Fonts, weights 300–900) — applied globally
- **Sizes:** Use Tailwind's `text-xs`, `text-sm`, `text-base`, `text-lg`, etc.
- **Headings in pages:** Handled by `PageWraper` component
- **Modal titles:** Handled by `ReusableModal`

### Spacing
- Page padding: `p-10` (handled by `PageWraper`)
- Component gaps: `gap-3`, `gap-4`, `gap-5` (flex/grid)
- Section internal spacing: `space-y-2`, `space-y-3`

### Border Radius
- Standard: `rounded-md`
- Tags/pills: `rounded-full`

### `cn()` Utility
Always use `cn()` from `@/lib/utils` for conditional class merging:
```ts
import { cn } from "@/lib/utils";
className={cn("base-classes", condition && "conditional-class")}
```

---

## 10. Reusable Component Library

All in `src/Components/ui/CustomUi/`. **Always use these — never create equivalents.**

### PageWraper
```tsx
<PageWraper title="Clients" description="Manage client accounts">
  {/* page content */}
</PageWraper>
```
Renders a `<section>` with `space-y-5 min-h-screen p-10` and a heading section.

### ReusableTable
```tsx
import ReusableTable, { Column } from "@/Components/ui/CustomUi/ReuseableTable";

const columns: Column<IItem>[] = [
  {
    header: "#",
    accessorKey: "_id",
    render: (_, __, index) => <span>{(currentPage - 1) * limit + index + 1}</span>,
  },
  {
    header: "Name",
    accessorKey: "fullName",
  },
  {
    header: "Status",
    accessorKey: "isBlocked",
    render: (value: boolean) => <Tag theme={value ? "error" : "success"}>{value ? "Blocked" : "Active"}</Tag>,
  },
];

<ReusableTable
  data={items}
  columns={columns}
  pagination
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
  limit={limit}
  total={total}
/>
```

**`Column<T>` render signature:** `render?: (value: T[keyof T], row: T, index: number) => ReactNode`

### ReusableModal
```tsx
import ReusableModal from "@/Components/ui/CustomUi/ReuseableModal";

<ReusableModal
  open={open}
  onOpenChange={(v) => !v && onClose()}
  title="Modal Title"
  maxWidth="sm:max-w-md"    // default is sm:max-w-lg
  footer={<Button onClick={onClose}>Close</Button>}
>
  {/* content */}
</ReusableModal>
```

### ConfirmModal
```tsx
import ConfirmModal from "@/Components/ui/CustomUi/Modal/ConfirmModal";

<ConfirmModal<IRecord>
  open={open}
  onCancel={() => setOpen(false)}
  currentRecord={record}
  onConfirm={handleConfirm}  // receives (record, reason?) => void | Promise<void>
  title="Block User"
  description="Are you sure you want to block this user?"
  confirmText="Block"
  cancelText="Cancel"
  variant="danger"           // "danger" | "warning" | "success" | "info"
  iconPreset="block"         // "delete" | "block" | "unblock" | "decline" | "accept" | "approve" | "cancel"
  withReason                 // optional: adds textarea for reason input
  reasonLabel="Reason"       // label for reason field
  reasonRequired             // makes reason required
  loading={isLoading}        // shows spinner on confirm button
/>
```

### Tag (ReuseTag)
```tsx
import Tag from "@/Components/ui/CustomUi/ReuseTag";
// themes: "success" | "error" | "warning" | "blue" | "purple" | "orange"
<Tag theme="success">Active</Tag>
<Tag theme="error">Blocked</Tag>
<Tag theme="warning">Pending</Tag>
```

### SpinLoader
```tsx
import SpinLoader from "@/Components/ui/CustomUi/SpinLoader";
// Cyan shield with a scan line inside a spinning ring (ShieldLoader, same as the community dashboard)
{isFetching ? (
  <div className="py-20 flex justify-center"><SpinLoader /></div>
) : (
  <ReusableTable ... />
)}
```

### ReuseSearchInput
```tsx
import ReuseSearchInput from "@/Components/ui/CustomUi/ReuseForm/ReuseSearchInput";
// Debounced (500ms default); auto-resets page to 1 on search
<ReuseSearchInput
  className="min-w-64"
  placeholder="Search..."
  setSearch={setSearch}
  setPage={setCurrentPage}
/>
```

### ReuseFilterSelect
```tsx
import ReuseFilterSelect from "@/Components/ui/CustomUi/ReuseForm/ReuseFilterSelect";
<ReuseFilterSelect
  options={[
    { label: "All", value: "" },
    { label: "Active", value: "active" },
  ]}
  value={filter}
  onChange={setFilter}
  placeholder="Filter by status"
  allowClear
/>
```

### Avatar (for profiles)
```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@/Components/ui/avatar";
import { getImageUrl } from "@/helpers/config/envConfig";

const src = user.profileImage ? `${getImageUrl()}${user.profileImage}` : undefined;
const initials = user.fullName?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase() ?? "U";

<Avatar className="size-12">
  <AvatarImage src={src} alt={user.fullName} />
  <AvatarFallback className="bg-base-color text-white font-bold">{initials}</AvatarFallback>
</Avatar>
```

---

## 11. Form System

All forms use `react-hook-form` + Zod.

### Basic Form Setup
```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormInput, FormSelect, FormTextarea } from "@/Components/ui/CustomUi/ReuseForm/Form";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  type: z.string().min(1, "Type is required"),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

// In component:
const { handleSubmit, control, reset } = useForm<FormValues>({
  resolver: zodResolver(schema),
  defaultValues: { name: "", type: "", description: "" },
});

// Populate form for editing:
useEffect(() => {
  if (record) reset({ name: record.name, type: record.type });
}, [record, reset]);

const onSubmit = async (values: FormValues) => {
  const res = await tryCatchWrapper(
    createMutation,
    { body: values },
    { toastLoadingMessage: "Saving..." }
  );
  if (res?.success) { reset(); onClose(); }
};

// JSX:
<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
  <FormInput control={control} name="name" label="Name" placeholder="Enter name" />
  <FormSelect control={control} name="type" label="Type"
    options={[{ label: "Option A", value: "a" }]} />
  <FormTextarea control={control} name="description" label="Description" />
  <Button type="submit">Save</Button>
</form>
```

### File Upload Form
```tsx
const onSubmit = async (values: FormValues) => {
  const formData = new FormData();
  formData.append("data", JSON.stringify({ name: values.name }));
  if (values.image?.[0]) formData.append("image", values.image[0]);
  await tryCatchWrapper(createMutation, { body: formData });
};
```

### Form Components Available
| Component | Props |
|---|---|
| `FormInput` | `control`, `name`, `label?`, `placeholder?`, `type?`, `prefix?`, `suffix?`, `disabled?` |
| `FormPassword` | Same as FormInput (auto toggle show/hide) |
| `FormTextarea` | `control`, `name`, `label?`, `placeholder?`, `rows?` |
| `FormSelect` | `control`, `name`, `label?`, `options: { label, value }[]`, `placeholder?` |
| `FormMultiSelect` | `control`, `name`, `label?`, `options`, `placeholder?` |
| `FormCheckbox` | `control`, `name`, `label?` |
| `FormUpload` | `control`, `name`, `label?`, `maxFiles?`, `accept?` |
| `FormDatePicker` | `control`, `name`, `label?`, `disablePast?`, `disableFuture?` |

---

## 12. API Integration Guide

### Design-Only Phase Workflow (read this first if there's no backend yet)

When the task is explicitly **design only** — building or polishing a page's UI before a real backend exists — that is *not* an excuse to skip the API layer or hand-wave it. It means: build the real integration, prove it works, then park it behind a comment so the page can still render without a live server. This is the standard process behind every dummy-data page in this project.

1. **Match whatever screenshot/attachment the user gave 100%** — exact colors, spacing, icons, which buttons/badges exist. Don't approximate from memory of a similar page elsewhere in the app.
2. **Write the real integration first, not last.** Define the type in `src/types/`, add a real endpoint to `src/redux/features/<feature>/<feature>Api.ts` (real URL, method, params/body — see §13 conventions), and wire the actual hook into the page or modal.
3. **Live-verify it before moving on.** Start `npm run dev`, actually drive the UI (type in the search box, pick a filter, submit the modal), and confirm via the browser's network tab (or an automated request-interception check) that the request fires with the exact shape expected:
   - Search box → query param is always `searchParams` (never `searchTerm`, never `search`).
   - Filter dropdowns → param name matches the filter itself: a "Status" filter sends `status`, a "Category" filter sends `category`, a "Type" filter sends `type`. Never a generic `filter` key.
   - Mutations → method, URL, and body must match exactly what the form/modal collects.
4. **Comment the verified call back out** — the hook import, the hook invocation, and the `tryCatchWrapper` block — rather than deleting it. Leave a marker directly above the fallback:
   ```ts
   // const { data } = useGetFeatureListQuery({ page, limit, searchParams, status }, { refetchOnMountOrArgChange: true });
   // const items = data?.data?.data ?? [];
   // const total = data?.data?.meta?.total ?? 0;
   const items = DUMMY_FEATURE_ITEMS; // TODO: replace with real API data once the endpoint exists.
   const total = DUMMY_FEATURE_ITEMS.length;
   ```
5. **Fall back to a local static array** for the page to render against. Keep the search/filter state wired to the visible controls (so the UI behaves like the real thing), but the dummy array does not need to actually be filtered by them — it exists for visual review, not a filtering demo.
6. **When the real backend is ready:** uncomment the query/mutation block, delete the dummy array and the `TODO`, done — no restructuring needed.

Worked examples: `src/pages/UserManagement/UserManagementPage.tsx`, `src/pages/OwnerManagement/OwnerManagementPage.tsx`, `src/pages/Listings/ListingsPage.tsx`, `src/pages/Advertisements/AdvertisementsPage.tsx`, `src/pages/PaymentsPayouts/PaymentsPayoutsPage.tsx`, `src/pages/ReviewsRatings/ReviewsRatingsPage.tsx`, `src/pages/BookingsDisputes/BookingsDisputesPage.tsx` — every list endpoint, and every mutation (create/update/toggle/approve/refund/resolve/etc.), was live-verified this way before being commented out.

### Step-by-Step Integration for Any New Endpoint

**1. Define the response type** in `src/types/<feature>.type.ts`:
```ts
export interface IMyItem {
  _id: string;
  name: string;
  // all fields from the API response
}

export interface IGetMyItemsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IMyItem[];
    meta: IMeta; // from promoCode.type.ts
  };
}
```

**2. Export it** from `src/types/index.ts`:
```ts
export * from "./myFeature.type";
```

**3. Add the endpoint** to `src/redux/features/<feature>/<feature>Api.ts`:
```ts
getMyItems: builder.query<IGetMyItemsResponse, { page?: number; limit?: number; searchTerm?: string }>({
  query: ({ page, limit, searchTerm }) => ({
    url: "/admin/my-items",
    method: "GET",
    params: { page, limit, searchTerm },
  }),
  providesTags: [tagTypes.myFeature],
}),
```

**4. Use in component**:
```ts
const { data, isFetching } = useGetMyItemsQuery(
  { page: currentPage, limit, searchTerm: search.length > 0 ? search : undefined },
  { refetchOnMountOrArgChange: true }
);
const items = data?.data?.data ?? [];
const total = data?.data?.meta?.total ?? 0;
```

**5. Call mutations via tryCatchWrapper**:
```ts
const [createMyItem] = useCreateMyItemMutation();

const handleCreate = async (values: FormValues) => {
  const res = await tryCatchWrapper(
    createMyItem,
    { body: values },
    { toastLoadingMessage: "Creating..." }
  );
  if (res?.success) {
    reset();
    setModalOpen(false);
  }
};
```

### tryCatchWrapper Signature
```ts
tryCatchWrapper(
  mutationTrigger: Function,
  reqData?: { body?: any; params?: any },
  config?: {
    showToast?: boolean;             // default: true
    toastLoadingMessage?: string;    // default: "Processing..."
    toastSuccessMessage?: string;    // default: uses res.message from API
    toastErrorMessage?: string;      // default: "Something went wrong!"
    setLoading?: (v: boolean) => void;
    setError?: (v: string | null) => void;
  }
): Promise<{ success: boolean; [key: string]: any } | { success: false; message: string }>
```

### Image URL Construction
Server stores relative paths. Always prepend `getImageUrl()`:
```ts
const avatarSrc = user.profileImage
  ? `${getImageUrl()}${user.profileImage}`
  : undefined;
```

### Pagination Parameters
Consistent across all list endpoints:
```ts
params: { page: number, limit: number, searchTerm?: string }
```

### Skip Pattern (Modal queries)
```ts
const { data, isFetching } = useGetDetailsQuery(id ?? "", {
  skip: !isOpen || !id,
  refetchOnMountOrArgChange: true,
});
```

---

## 13. All API Endpoints

Base URL: `VITE_PUBLIC_SERVER_URL` (currently `https://nj3lnpq3-9876.inc1.devtunnels.ms/api/v1`)

### Auth — `/auth`
| Hook | Method | Path | Body/Params |
|---|---|---|---|
| `useLoginMutation` | POST | `/v1/auth/login` | `email, password` |
| `useGetMeQuery` | GET | `/v1/auth/me` | - |
| `useLogoutMutation` | POST | `/v1/auth/logout` | - |
| `useForgotPasswordMutation` | POST | `/v1/auth/forgot-password` | `email` (also used for resend) |
| `useVerifyOtpMutation` | POST | `/v1/auth/verify-otp` | `email, otp, action` |
| `useResetPasswordMutation` | POST | `/v1/auth/reset-password` | `email, password, password_confirmation, reset_token` |
| `useChangePasswordMutation` | POST | `/v1/auth/change-password` | `current_password, password, password_confirmation` |
| (baseApi) | POST | `/v1/auth/refresh` | `Bearer <refresh_token>`, no body |

### Pro Users — `/admin`
| Hook | Method | Path | Params/Body |
|---|---|---|---|
| `useGetProUsersQuery` | GET | `/admin/pro-users/:status` | `{ page, limit, searchTerm }` |
| `useGetUserProfileDataQuery` | GET | `/admin/user-profile-data/:userId` | - |
| `useAcceptOrRejectUserMutation` | PATCH | `/admin/accept-or-reject-user/:id` | `{ action: "accept"\|"reject", reason?: string }` |
| `useBlockUnblockUserMutation` | PATCH | `/admin/block/:id` | - (toggle) |

### Clients — `/admin`
| Hook | Method | Path | Params |
|---|---|---|---|
| `useGetAllClientsQuery` | GET | `/admin/all-users` | `{ page, limit, searchTerm }` |
| `useGetClientDetailsQuery` | GET | `/admin/user-details/:userId` | - |

### Bookings — `/booking`
| Hook | Method | Path | Params/Body |
|---|---|---|---|
| `useGetBookingsQuery` | GET | `/booking` | `{ page, limit, search }` |
| `useGetBookingDetailsQuery` | GET | `/booking/:id` | - |
| `useCancelBookingMutation` | PATCH | `/booking/:id/cancel` | - |

### Booking Payments — `/booking-payment`
| Hook | Method | Path | Params |
|---|---|---|---|
| `useGetBookingPaymentsQuery` | GET | `/booking-payment` | `{ page, limit, search }` |
| `useProcessPaymentMutation` | PATCH | `/booking-payment/:id/process` | - |

### Categories — `/categories`
| Hook | Method | Path | Params/Body |
|---|---|---|---|
| `useGetCategoriesQuery` | GET | `/categories` | `{ page, limit, searchTerm }` |
| `useGetCategoryDetailsQuery` | GET | `/categories/:id` | - |
| `useCreateCategoryMutation` | POST | `/categories/create` | `FormData { data: JSON, image: File }` |
| `useUpdateCategoryMutation` | PATCH | `/categories/:id` | `FormData { data: JSON, image?: File }` |
| `useDeleteCategoryMutation` | DELETE | `/categories/:id` | - |

### Subscriptions — `/subscriptions`
| Hook | Method | Path | Params/Body |
|---|---|---|---|
| `useGetPlansQuery` | GET | `/subscriptions/plans` | - |
| `useUpdatePlanMutation` | PATCH | `/subscriptions/plans/:id` | plan data |
| `useGetUniqueSubscribersQuery` | GET | `/subscriptions/unique-subscriber-users` | `{ page, limit, searchTerm }` |
| `useGetSubscriberHistoryQuery` | GET | `/subscriptions/unique-subscriber-users-details/:userId` | - |

### Promo Codes — `/promo-codes`
| Hook | Method | Path | Params/Body |
|---|---|---|---|
| `useGetPromoCodesQuery` | GET | `/promo-codes` | `{ page, limit, searchTerm, status }` |
| `useGetPromoCodeDetailsQuery` | GET | `/promo-codes/:id` | - |
| `useCreatePromoCodeMutation` | POST | `/promo-codes` | promo code data |
| `useUpdatePromoCodeMutation` | PATCH | `/promo-codes/:id` | promo code data |
| `useDeletePromoCodeMutation` | DELETE | `/promo-codes/:id` | - |

### Dashboard — `/dashboard`
| Hook | Method | Path | Params |
|---|---|---|---|
| `useGetOverviewStatsQuery` | GET | `/dashboard/overview-stats` | - |
| `useGetUserOverviewDataQuery` | GET | `/dashboard/user-overview` | `{ year }` |
| `useGetEarningOverviewDataQuery` | GET | `/dashboard/earning-overview` | `{ year }` |
| `useGetTopStylistsQuery` | GET | `/dashboard/top-stylists` | - |
| `useGetActionNeededQuery` | GET | `/dashboard/action-needed` | - |

### Portfolio — `/profile`
| Hook | Method | Path | Params |
|---|---|---|---|
| `useGetNotVerifiedPortfoliosQuery` | GET | `/profile/not-verified-portfolios` | `{ page, limit }` |
| `useVerifyPortfolioMutation` | PATCH | `/profile/admin/verify-portfolio/:id` | `?status=accept\|reject` |

### Legal — `/legal`
| Hook | Method | Path | Params/Body |
|---|---|---|---|
| `useGetLegalQuery` | GET | `/legal` | `?type=privacyPolicy\|termsCondition` |
| `useCreateOrUpdateLegalMutation` | PUT | `/legal/create-or-update` | `{ type, content }` |

### Profile — `/users`
| Hook | Method | Path | Body |
|---|---|---|---|
| `useGetProfileQuery` | GET | `/users/my-profile` | - |
| `useUpdateProfileMutation` | PATCH | `/users/update-my-profile` | `FormData { data: JSON, avatar?: File }` |

---

## 14. TypeScript Types Reference

### Shared
```ts
// src/types/promoCode.type.ts
interface IMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}
```

### Pro Users (`src/types/proUser.type.ts`)
```ts
type ProUserStatus = "pending" | "verified" | "unverified";

interface IProUser {
  _id: string; email: string; role: string; fullName: string;
  gender: string; phone: string; profileImage: string; coverPhoto: string;
  isBlocked: boolean; isVerifiedByAdmin: boolean; isDeleted: boolean;
  loginWth: string; fcmToken: string | null; hasSubscription: boolean;
  subscriptionExpiresAt: string | null; hasPortfolio: boolean;
  createdAt: string; updatedAt: string;
}

interface IGetProUsersResponse {
  success: boolean; statusCode: number; message: string;
  data: { data: IProUser[]; meta: IMeta };
}

interface IUserProfileData {
  user: IProUser;
  businessDetails: IBusinessDetails | null;
  portfolios: IPortfolio[];
  wallet: IWallet | null;
  availability: IAvailability | null;
}
```

### Clients (`src/types/client.type.ts`)
```ts
interface IClient {
  _id: string; email: string; role: string; fullName: string;
  gender: string; phone: string; profileImage: string; coverPhoto: string;
  isBlocked: boolean; isVerifiedByAdmin: boolean; fcmToken: string | null;
  createdAt: string; updatedAt: string;
}

interface IUserAddress {
  _id: string; userId: string; type: string; address: string;
  country: string; city: string; postalCode: string;
  isDefault: boolean; createdAt: string; updatedAt: string;
}

interface IClientDetail extends IClient {
  hasPortfolio: boolean; subscriptionType: string;
  stripeCustomerId: string | null; stripeSubscriptionId: string | null;
  isTrialUsed: boolean; subscriptionEndDate: string | null;
  isAutoRenewActive: boolean; subscriptionStatus: string;
  userAddress: IUserAddress[]; totalBookings: number;
}
```

### Subscriptions (`src/types/subscription.type.ts`)
```ts
interface IUniqueSubscriber {
  userId: string; userName: string; businessName?: string;
  totalAmount: number; subscriptionType?: string;
  subscriptionEndDate?: string; isAutoRenewActive?: boolean;
  subscriptionStatus: string; currency?: string;
}

interface ISubscriberHistoryTxn {
  _id: string; userId: string; type: string;
  subscriptionType?: string; amount: number; currency: string;
  status: string; createdAt: string; updatedAt: string;
}
```

### Auth (`src/types/Auth.type.ts`)
`IApiResponse<T>` (envelope), `IAuthUser` (+ `IAuthRole`, `IAuthResident`), `IAuthTokens`, `ILoginData`, `ILoginResponse`, `IMeResponse`, `IRefreshResponse`, `IVerifyOtpResponse`, `IMessageResponse`, and the request types (`ILoginRequest`, `IVerifyOtpRequest`, `IResetPasswordRequest`, `IChangePasswordRequest`, ...).

---

## 15. Page Inventory

| Page | File | API Integrated | Notes |
|---|---|---|---|
| Overview | `pages/Overview/Overview.tsx` | ✅ | Stats + charts + top stylists |
| Pending Pro Users | `pages/ProUsers/PendingUsersPage.tsx` | ✅ | Approve/reject with reason |
| All Pro Users | `pages/ProUsers/ProAllUsersPage.tsx` | ✅ | Full profile, block/unblock |
| Unverified Pro Users | `pages/ProUsers/UnverifiedUsersPage.tsx` | ✅ | Block/unblock |
| Clients | `pages/Clients/ClientsPage.tsx` | ✅ | Detail modal, block/unblock |
| Bookings | `pages/Bookings/BookingsPage.tsx` | ❌ | Dummy data; API exists |
| Booking Payments | `pages/Bookings/BookingPaymentsPage.tsx` | ❌ | Dummy data; API exists |
| Inbox | `pages/Inbox/MessagePage.tsx` | ❌ | UI only; no API; socket disabled |
| Categories | `pages/Categories/CategoriesPage.tsx` | ✅ | Full CRUD + image upload |
| Subscription Earnings | `pages/Subscriptions/SubscriptionEarningsPage.tsx` | ✅ | History modal |
| Portfolio Management | `pages/PortfolioManagement/PortfolioManagement.tsx` | ✅ | Approve/reject |
| Promo Codes | `pages/PromoCodes/PromoCodesPage.tsx` | ✅ | Add/Edit modal not wired yet |
| Profile Settings | `pages/Settings/ProfileSettings.tsx` | ✅ | Two tabs |
| Terms of Service | `pages/Settings/TermsOfService.tsx` | ✅ | Rich text editor |
| Privacy Policy | `pages/Settings/PrivacyPolicy.tsx` | ✅ | Rich text editor |
| Sign In | `pages/Auth/SignIn.tsx` | ✅ | |
| Forgot Password | `pages/Auth/ForgetPassword.tsx` | ✅ | |
| OTP Verify | `pages/Auth/OtpPage.tsx` | ✅ | |
| Update Password | `pages/Auth/UpdatePassword.tsx` | ✅ | |
| Manage Plans | (commented out in route) | — | Component + API exist |

---

## 16. Feature Components

### Pro Users
- `ProUsersList.tsx` — reusable list component powering all three Pro Users pages. `mode` prop controls actions:
  - `"pending"` → Approve / Reject with reason
  - `"all"` / `"unverified"` → Block / Unblock
- `UserDetailModal.tsx` — full profile modal with tabs for business details, portfolio, wallet, availability, rating

### Clients
- `ClientDetailModal.tsx` — accepts `userId`, fetches internally; shows profile, subscription, addresses; Block/Unblock in footer

### Subscriptions
- `SubscriberHistoryModal.tsx` — accepts `userId`, fetches transaction history internally
- `EditPlanModal.tsx` — edit subscription plan pricing (wired to API but page is hidden)

### Bookings
- `BookingDetailModal.tsx` — booking details with cancel action
- `PaymentDetailsModal.tsx` — payment breakdown (30% advance, 70% remaining)

### Categories
- `AddEditCategoryModal.tsx` — handles both create and edit; image upload via FormData

### Promo Codes
- `AddEditPromoCodeModal.tsx` — handles both create and edit; styled date pickers, featured toggle

### Overview
- `OverviewStatCards.tsx` — KPI stat tiles
- `UserOverviewChart.tsx` — user growth area chart with year selector
- `EarningOverviewChart.tsx` — earnings area chart with year selector
- `TopStylistsTable.tsx` — top performers table
- `ActionNeededSection.tsx` — pending actions list

---

## 17. Utilities Reference

### `tryCatchWrapper` (`src/utils/tryCatchWrapper.ts`)
Universal mutation handler. See §12 for full docs.

### Date Utilities (`src/utils/dateFormet.ts`)
```ts
formatDate(date)          // → "Jun 22 2026"
formatDateTime(date)      // → relative: "5 minutes ago", "Jun 22 2026"
formetDateAndTime(date)   // → "Jun 22 2026 10:30 AM"
formetTime(date)          // → "10:30" (24h)
```
Note: The file is named `dateFormet.ts` (typo intentional — do not rename).

### `getAvatar` (`src/utils/getAvatar.ts`)
```ts
getAvatar("John Doe") // → "JD"
getAvatar("Alice")    // → "A"
```

### `cn` (`src/lib/utils.ts`)
```ts
cn("base-class", condition && "extra-class", "other-class")
// → "base-class extra-class other-class" (merges Tailwind safely)
```

### `useUserData` (`src/hooks/useUserData.ts`)
```ts
const user = useUserData(); // IJwtPayload | null
// user.userId, user.fullName, user.role, user.profileImage, etc.
```
Reactive to cookie changes via `useSyncExternalStore`.

### `useIsMobile` (`src/hooks/use-mobile.ts`)
```ts
const isMobile = useIsMobile(); // breakpoint: 768px
```

---

## 18. Best Practices

### Do
- ✅ One responsibility per component
- ✅ Type every API response with `I`-prefixed interfaces
- ✅ Export all types through `src/types/index.ts`
- ✅ Use `tryCatchWrapper` for all mutations — never raw try/catch
- ✅ Skip RTK Query when modal is closed: `{ skip: !open || !id }`
- ✅ Use `refetchOnMountOrArgChange: true` on detail queries
- ✅ Pass `searchTerm` as `undefined` (not empty string) when empty
- ✅ Use `??` and `?.` for safe access: `data?.data?.data ?? []`
- ✅ Use `<Tag>` for all status/badge indicators
- ✅ Use `formatDate()` for all date display
- ✅ Use `getImageUrl()` prefix for all server-stored images
- ✅ Use `cn()` for conditional class merging
- ✅ `invalidatesTags` for any mutation that changes visible data

### Don't
- ❌ Write or leave dummy data in pages
- ❌ Use `any` type without justification comment
- ❌ Use `console.log` in production code
- ❌ Create new modal/table/tag/spinner components — use existing ones
- ❌ Use raw hex colors or generic Tailwind color classes for content
- ❌ Use `<Loading />` inside pages (only for route-level loading)
- ❌ Add unnecessary comments — only comment non-obvious WHY
- ❌ Forget to export new types from `src/types/index.ts`
- ❌ Name search param anything other than `searchTerm`
- ❌ Call mutations directly — always use `tryCatchWrapper`
- ❌ Use `@tailwindcss/vite` v3 patterns (no `tailwind.config.js` exists)
- ❌ Import axios — use RTK Query's `fetchBaseQuery`

---

## 19. Known Quirks & Gotchas

1. **Redux persist key is `"pianofesta"`** — this is a leftover from a previous project the codebase was forked from. Do not change it; changing it will invalidate all persisted sessions.

2. **`promoCodeApi.ts` has a zero-width space in its filename** — the actual file is `promoCo​deApi.ts`. This imports correctly because Vite sees the real filename. If creating a new import, copy-paste the filename from the filesystem rather than typing it.

3. **Tailwind v4 — no config file** — there is no `tailwind.config.js` or `tailwind.config.ts`. All custom tokens live in `src/index.css @theme {}`. Do not create a config file.

4. **Token header is `"token"`, not `"Authorization: Bearer"`** — the API server expects `headers["token"] = accessToken`, not the standard Bearer format. This is handled automatically by `baseApi.ts`.

5. **`IUniqueSubscribersMeta` uses `totalPages`** (plural) not `totalPage` like the standard `IMeta`. This inconsistency exists in the API response — do not fix it by renaming.

6. **Socket is disabled** — `SocketProvider` exists but is commented out in `Main.tsx`. Do not enable it without understanding the inbox feature requirements.

7. **`ManageSubscriptionsPage` is hidden** — the component and API work, but the route is commented out in `admin.route.tsx`. The plan was to un-hide it when subscription plan management is ready.

8. **`jodit-react` is in dependencies but unused** — the project uses a custom `RichTextEditor` built with `contentEditable` and `document.execCommand`. Do not switch to jodit.

9. **`axios` is in dependencies but unused** — all HTTP calls go through RTK Query's `fetchBaseQuery`. Do not use axios directly.

10. **`AddEditPromoCodeModal` exists but is not wired** — the modal is built and tested but `PromoCodesPage` has no "Add" button or edit action connected to it yet.

11. **`SpinLoader` is the shield loader** (`ShieldLoader`, shared with the full-screen `Loading`). Always use it for in-page loading states.

12. **Image server vs API server are separate** — `VITE_PUBLIC_SERVER_URL` for API calls, `VITE_PUBLIC_IMAGE_URL` for image URLs. Both currently point to the same host but are configured independently.

---

## 20. Work History & Status

### Completed Integrations (Fully Wired)

| Feature | Key changes |
|---|---|
| **Auth system** | Cookie-based JWT chain; login → forgot → OTP → reset flow |
| **Dashboard overview** | KPI stats, user growth chart, earnings chart, top stylists, action-needed |
| **Pro Users (3 views)** | Pending/All/Unverified — approve, reject (with reason), block, unblock; full profile modal |
| **Clients** | List from `/admin/all-users`; detail from `/admin/user-details/:userId`; block/unblock with confirm |
| **Categories** | Full CRUD with FormData image upload |
| **Subscription Earnings** | Paginated subscriber list; per-user transaction history modal |
| **Portfolio Management** | Grid of unverified portfolios; approve/reject actions |
| **Promo Codes** | Paginated list with status filter; Add/Edit modal (not yet wired to page) |
| **Legal Content** | Terms & Privacy via RichTextEditor with WYSIWYG |
| **Profile Settings** | Edit profile (name, email, avatar) + change password |
| **Types** | Full TypeScript coverage: `IClient`, `IClientDetail`, `IUserAddress`, `IGetClientsResponse`, `IGetClientDetailResponse` added |

### Pending / Incomplete

| Feature | Status | What's needed |
|---|---|---|
| **Bookings page** | Dummy data | Uncomment API integration in `BookingsPage.tsx` |
| **Booking Payments page** | Dummy data | Uncomment API integration in `BookingPaymentsPage.tsx` |
| **Inbox / Chat** | UI only | Connect to backend socket; wire message API |
| **Promo Code add/edit** | Modal exists | Wire `AddEditPromoCodeModal` to `PromoCodesPage` |
| **Manage Plans** | Hidden | Un-comment route in `admin.route.tsx`; connect to `ManageSubscriptionsPage` |
| **Notifications** | Commented out | Topbar notification dropdown exists but is commented |
| **Socket / Real-time** | Disabled | Uncomment `<SocketProvider>` in `Main.tsx` |
