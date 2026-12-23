import Cookies from "js-cookie";
import { IAuthTokens, IAuthUser } from "@/types";

export const ADMIN_ROLE_NAMES = ["admin"];

const ACCESS_TOKEN = "gemini_secure_admin_accessToken";
const REFRESH_TOKEN = "gemini_secure_admin_refreshToken";
const REMEMBER = "gemini_secure_admin_remember";
const FORGOT_EMAIL = "gemini_secure_admin_forgetEmail";
const RESET_TOKEN = "gemini_secure_admin_resetToken";

const REMEMBER_DAYS = 30;
const RESET_FLOW_DAYS = 1 / 24;

export const isAdminUser = (user?: IAuthUser | null) =>
  !!user?.role?.name && ADMIN_ROLE_NAMES.includes(user.role.name.trim().toLowerCase());

export const getAccessToken = () => Cookies.get(ACCESS_TOKEN);
export const getRefreshToken = () => Cookies.get(REFRESH_TOKEN);

export const setAuthTokens = (tokens: IAuthTokens, remember?: boolean) => {
  const keep = remember ?? Cookies.get(REMEMBER) === "1";
  const options: Cookies.CookieAttributes = { path: "/", sameSite: "lax", ...(keep && { expires: REMEMBER_DAYS }) };

  Cookies.set(ACCESS_TOKEN, tokens.access_token, options);
  Cookies.set(REFRESH_TOKEN, tokens.refresh_token, options);
  if (keep) Cookies.set(REMEMBER, "1", options);
  else Cookies.remove(REMEMBER, { path: "/" });
};

export const clearAuthTokens = () => {
  [ACCESS_TOKEN, REFRESH_TOKEN, REMEMBER].forEach((key) => Cookies.remove(key, { path: "/" }));
};

export const getForgotEmail = () => Cookies.get(FORGOT_EMAIL);
export const setForgotEmail = (email: string) => {
  Cookies.set(FORGOT_EMAIL, email, { path: "/", sameSite: "lax", expires: RESET_FLOW_DAYS });
  Cookies.remove(RESET_TOKEN, { path: "/" });
};

export const getResetToken = () => Cookies.get(RESET_TOKEN);
export const setResetToken = (token: string) =>
  Cookies.set(RESET_TOKEN, token, { path: "/", sameSite: "lax", expires: RESET_FLOW_DAYS });

export const clearResetFlow = () => {
  Cookies.remove(FORGOT_EMAIL, { path: "/" });
  Cookies.remove(RESET_TOKEN, { path: "/" });
};

export const toFormData = (body: object) => {
  const formData = new FormData();
  Object.entries(body).forEach(([key, value]) => {
    if (value !== undefined && value !== null) formData.append(key, String(value));
  });
  return formData;
};
