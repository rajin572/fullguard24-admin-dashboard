import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { tagTypesList } from "../tagTypes";
import { getBaseUrl } from "../../helpers/config/envConfig";
import { clearAuthTokens, getAccessToken, getRefreshToken, setAuthTokens } from "@/utils/authSession";
import { IRefreshResponse } from "@/types";

const NO_REFRESH_URLS = [
  "/v1/auth/login",
  "/v1/auth/refresh",
  "/v1/auth/forgot-password",
  "/v1/auth/verify-otp",
  "/v1/auth/reset-password",
];

const baseQuery = fetchBaseQuery({
  baseUrl: getBaseUrl(),
  prepareHeaders: (headers) => {
    headers.set("Accept", "application/json");
    const token = getAccessToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

let refreshPromise: Promise<boolean> | null = null;

const refreshSession = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  try {
    const res = await fetch(`${getBaseUrl()}/v1/auth/refresh`, {
      method: "POST",
      headers: { Accept: "application/json", Authorization: `Bearer ${refreshToken}` },
    });
    const json: IRefreshResponse = await res.json();
    if (!res.ok || !json?.success || !json.data?.access_token) return false;

    setAuthTokens(json.data);
    return true;
  } catch {
    return false;
  }
};

const endSession = () => {
  clearAuthTokens();
  if (window.location.pathname !== "/sign-in") window.location.replace("/sign-in");
};

const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  const sentToken = getAccessToken();
  let result = await baseQuery(args, api, extraOptions);

  const url = typeof args === "string" ? args : args.url;
  if (result.error?.status !== 401 || !sentToken || NO_REFRESH_URLS.includes(url)) {
    return result;
  }

  const currentToken = getAccessToken();
  const alreadyRefreshed = !!currentToken && currentToken !== sentToken;

  if (!alreadyRefreshed) {
    refreshPromise ??= refreshSession().finally(() => {
      refreshPromise = null;
    });
    if (!(await refreshPromise)) {
      api.dispatch(baseApi.util.resetApiState());
      endSession();
      return result;
    }
  }

  result = await baseQuery(args, api, extraOptions);
  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: tagTypesList,
});
