import {
  IChangePasswordRequest,
  IForgotPasswordRequest,
  ILoginRequest,
  ILoginResponse,
  IMeResponse,
  IMessageResponse,
  IResetPasswordRequest,
  IVerifyOtpRequest,
  IVerifyOtpResponse,
} from "@/types";
import { toFormData } from "@/utils/authSession";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const auth_url = "/v1/auth";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<ILoginResponse, { body: ILoginRequest }>({
      query: (req) => ({
        url: `${auth_url}/login`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
    getMe: build.query<IMeResponse, void>({
      query: () => ({
        url: `${auth_url}/me`,
        method: "GET",
      }),
      providesTags: [tagTypes.auth],
    }),
    logout: build.mutation<IMessageResponse, void>({
      query: () => ({
        url: `${auth_url}/logout`,
        method: "POST",
      }),
    }),
    forgotPassword: build.mutation<IMessageResponse, { body: IForgotPasswordRequest }>({
      query: (req) => ({
        url: `${auth_url}/forgot-password`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
    verifyOtp: build.mutation<IVerifyOtpResponse, { body: IVerifyOtpRequest }>({
      query: (req) => ({
        url: `${auth_url}/verify-otp`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
    resetPassword: build.mutation<IMessageResponse, { body: IResetPasswordRequest }>({
      query: (req) => ({
        url: `${auth_url}/reset-password`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
    changePassword: build.mutation<IMessageResponse, { body: IChangePasswordRequest }>({
      query: (req) => ({
        url: `${auth_url}/change-password`,
        method: "POST",
        body: toFormData(req.body),
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useGetMeQuery,
  useLogoutMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
} = authApi;

export default authApi;
