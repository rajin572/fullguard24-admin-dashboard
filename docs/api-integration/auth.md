# Auth: API Integration

**Status:** ✅ Done (contract-mock tested; one manual login on the real backend pending) · **Last updated:** 2026-12-23
**Source of truth for endpoints:** Postman collection "Gemini Secure" → `Auth`

---

## 1. Pages covered

| Page / screen | Route | File | APIs used | Status |
|---|---|---|---|---|
| Sign In | `/sign-in` | `pages/Auth/SignIn.tsx` | login | ✅ |
| Forgot Password | `/forgot-password` | `pages/Auth/ForgetPassword.tsx` | forgot-password | ✅ |
| Forgot OTP | `/forgot-password/otp-verify` | `pages/Auth/OtpPage.tsx` | verify-otp (`reset_password`), forgot-password (Resend) | ✅ |
| Set New Password | `/update-password` | `pages/Auth/UpdatePassword.tsx` | reset-password | ✅ |
| Sidebar user card + Sign out | all `/admin/*` | `Components/Shared/nav-user.tsx`, `app-sidebar.tsx`, `hooks/useLogout.ts` | me, logout | ✅ |
| Change Password modal | sidebar user menu | `Components/Shared/ChangePasswordModal.tsx` | change-password | ✅ |
| Route guard | `/admin/*` | `Routes/ProtectedRoute.tsx`, `Routes/Routes.tsx` | me | ✅ |
| Silent token refresh | every request | `redux/api/baseApi.ts` | refresh | ✅ |

---

## 2. Endpoints

All paths are relative to `VITE_PUBLIC_SERVER_URL` (`.../api`). All bodies are **form-data**. Hooks live in `redux/features/auth/authApi.ts`; types in `types/Auth.type.ts`.

| Hook | Method & URL | Auth | Body | Response used |
|---|---|---|---|---|
| `useLoginMutation` | `POST /v1/auth/login` | — | `email`, `password` | `data.access_token`, `data.refresh_token`, `data.user.role.name` |
| `useGetMeQuery` | `GET /v1/auth/me` | Bearer access | — | `first_name`, `last_name`, `email`, `avatar`, `role.name` |
| `useLogoutMutation` | `POST /v1/auth/logout` | Bearer access | — | — (result ignored) |
| `useForgotPasswordMutation` | `POST /v1/auth/forgot-password` | — | `email` | `success` |
| `useVerifyOtpMutation` | `POST /v1/auth/verify-otp` | — | `email`, `otp`, `action=reset_password` | `data.reset_token` |
| `useResetPasswordMutation` | `POST /v1/auth/reset-password` | — | `email`, `password`, `password_confirmation`, `reset_token` | `success` |
| `useChangePasswordMutation` | `POST /v1/auth/change-password` | Bearer access | `current_password`, `password`, `password_confirmation` | `success` |
| (inside `baseApi`) | `POST /v1/auth/refresh` | Bearer **refresh** | — | new token pair |

Real admin `/me` / login user object: `role.name: "Admin"`, `user_type: "super_admin"`, `community_id: null`, `avatar` is an absolute URL, no `resident` key.

`action=verify_email` (resident registration) is intentionally not used. This dashboard is for admins only.

---

## 3. How each flow works

**Login** → `tryCatchWrapper(login)` → reject with "Access denied. Admin accounts only." unless `user.role.name` is `Admin` (nothing stored) → clear any leftover reset-flow cookies → `setAuthTokens(data, rememberMe)` → `navigate("/")` → `AuthRedirect` → `/admin/command-centre` → `ProtectedRoute` calls `/auth/me`.

**Route guard** (`ProtectedRoute`) → no access cookie → `/sign-in`. `/me` returns 401/403 or a non-admin role → clear cookies + RTK cache → `/sign-in`. Any other error → "Retry" screen, so a network blip doesn't log the admin out. While loading → full-screen `<Loading />`.

**Auth pages** → `/sign-in` and `/forgot-password` send an already-logged-in admin to `/`.

**Forgot password** → forgot-password stores the email in cookie `gemini_secure_admin_forgetEmail` (1h) → OTP page sends verify-otp with `action=reset_password` and stores `reset_token` in `gemini_secure_admin_resetToken` (1h). "Resend OTP" calls forgot-password again → Update Password sends reset-password → both cookies cleared → `/sign-in`. The OTP and Update pages bounce to `/forgot-password` if their cookie is missing (read once, when the page opens).

**Logout** (`hooks/useLogout.ts`) → POST logout (no toast) → always clears cookies + RTK cache → `/sign-in`.

**Refresh** → a 401 on a request that was sent *with* an access token triggers one `POST /v1/auth/refresh` using the refresh token. A shared promise means parallel 401s refresh only once; each request is then retried. If the token already rotated while the request was in flight, it just retries. If refresh fails: clear cookies + RTK cache → hard redirect to `/sign-in`. Login/refresh/forgot/verify/reset 401s (bad credentials) never trigger it.

**Change password** → sidebar user menu → "Change password" → modal (current, new, confirm; new must have a letter + a number, ≥8 chars, differ from current) → change-password → modal closes on success; a 422 message stays in a toast and the modal stays open.

---

## 4. Technical decisions

- `baseApi` sends `Authorization: Bearer <token>` and `Accept: application/json` and wraps `fetchBaseQuery` in `baseQueryWithReauth`. The old custom `token` header and the forget-token headers were removed. AGENTS.md says not to modify `baseApi`; this change was required by the backend contract.
- `credentials: "include"` was removed. The API answers CORS with `Allow-Origin: *`, which browsers reject for credentialed requests.
- All cookie logic lives in `utils/authSession.ts` (`setAuthTokens`, `clearAuthTokens`, `setForgotEmail`, `setResetToken`, `clearResetFlow`, `isAdminUser`, `ADMIN_ROLE_NAMES`, `toFormData`). Cookie prefix `gemini_secure_admin_`: `accessToken`, `refreshToken`, `remember`, `forgetEmail`, `resetToken`.
- Remember me: ticked = 30-day cookies; unticked = session cookies. The choice is stored in the `remember` cookie and reused when refresh rotates tokens.
- `useUserData()` now returns `/auth/me` data (`{ user, isLoading, error, refetch }`) instead of decoding the JWT. `IJwtPayload` was removed; the sidebar's hard-coded "Colin Sterling" fallback was removed.
- `ProtectedRoute` no longer takes a `role` prop; the admin check is `isAdminUser()`.
- Old fake endpoints (`forgot-password-otpByEmail`, `otp/resend-email-otp`, `forgot-password-otp-match`, `forgot-password-reset`, PATCH change-password) were replaced.
- The resident-only `resident` object was removed from `IAuthUser` (the admin `/me` doesn't return it).

---

## 5. Design fixes done on these pages

- No visual redesign; the auth pages look as before.
- Sign In "Remember me" checkbox is now functional (it was decorative).
- Submit buttons are disabled while their request is in flight.
- OTP page no longer shows the fake fallback email `admin@dashboard.com`.
- New "Change password" item in the sidebar user menu; its modal follows the existing dark modal style (`AmendTermsModal` pattern). There is no design for it in `design-pic/`.

---

## 6. Verification done

**Against a local contract mock** (reproduces this API and the real admin payloads), driving the real UI in the browser, 2026-12-23. All passed:

- Wrong password → server message in a toast, **no** refresh attempted.
- Resident account → "Access denied", nothing stored, `/admin/*` stays locked.
- Admin login → `/admin/command-centre`; `/me` sent with Bearer; sidebar shows "Super Admin · Admin"; avatar URL used as-is.
- Access token expired + 3 parallel requests → exactly **1** refresh call (with the refresh token), all 3 retried with the new token and succeeded.
- Refresh also fails → clean exit to `/sign-in`, no redirect loop.
- Page reload → session kept.
- Change password: wrong current → 422 toast, modal stays; correct → success, modal closes.
- Sign out → one `POST /logout` with Bearer, no stray requests afterwards, `/admin/*` locked.
- Forgot: unknown email → 422 toast; real email → OTP page shows it; Resend; wrong OTP → toast; right OTP → reset page; reset → `/sign-in`; reopening `/update-password` → `/forgot-password`; login with the new password works.
- Logged-in admin opening `/sign-in` or `/forgot-password` → back to the dashboard.
- Every request: form-data, `Accept: application/json`, field names exactly as in §2.

**Bug found and fixed:** after a successful reset the page went to `/forgot-password` instead of `/sign-in`. The reset cookies were cleared before navigation, and the page's guard re-ran and redirected. The OTP and Update pages now read their cookies once, when the page opens.

**Against the real backend:** CORS preflight only (OK: `authorization, accept` allowed).
**Not live-tested:** a real login, refresh, OTP or reset. These need real credentials and a real inbox, so they're left for a manual check (see §7).

---

## 7. Open items / needed from you or the backend

- [ ] **Manual login on the real backend** as the admin account (sign in, reload, sign out).
- [ ] **OTP length?** The UI renders 4 boxes (`OTP_LENGTH` in `schemas/otp.ts`).
- [ ] **Refresh token lifetime.** In the login response both tokens carry the same `exp` (iat + 14 days, decoded). Can an expired access token still be refreshed (jwt-auth `refresh_ttl` grace)? If not, refresh never helps and the admin is logged out after 14 days.
- [ ] **Does change-password invalidate existing tokens?** If yes, the admin should be logged out after changing it; currently the session is kept.
- [ ] **Non-admin logins** still receive a valid token pair from the server; we discard it client-side but don't revoke it. Could call `/logout` with it if the backend wants that.
- [ ] Other Auth endpoints in Postman not used by the admin dashboard: update/delete avatar, device token, location, resident registration/profile update, QR code, check token, verify location. Wire if an admin screen needs them.

---

## 8. Discussion log

- **2026-12-23**: User supplied the Auth contract (login, me, refresh, logout, forgot, verify-otp, reset, change-password) and Postman screenshots. The contract was written for the resident app, and the admin role name was unknown at first.
- User then supplied the real admin `/me` and login responses: role name is `Admin`. Rule from the user: this dashboard is **admin only**; resident-specific handling must not be used here.
- User asked for proper end-to-end testing so auth is bug-free → contract mock + browser test run (§6); one bug found and fixed.
- User asked for project docs updated after every task, in the same layout as the resident dashboard (`docs/api-integration/` with README + one file per module) → this file.
