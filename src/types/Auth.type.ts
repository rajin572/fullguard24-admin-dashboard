export interface IApiResponse<T = undefined> {
  success: boolean;
  status_code: number;
  message: string;
  data: T;
  meta?: { action?: string };
}

export interface IAuthRole {
  id: number;
  name: string;
  permissions: string[];
  created_by: number | null;
  created_at: string;
  updated_at: string;
}

export interface IAuthUser {
  id: number;
  role_id: number;
  community_id: number | null;
  created_by: number | null;
  user_type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  latitude: number | null;
  longitude: number | null;
  status: string;
  suspended_until: string | null;
  suspension_reason: string | null;
  email_verified_at: string | null;
  stripe_account_id: string | null;
  is_autopay_enabled: boolean;
  created_ip: string | null;
  pass_code: string | null;
  last_login_at: string | null;
  last_login_ip: string | null;
  created_at: string;
  updated_at: string;
  role: IAuthRole | null;
}

export interface IAuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface ILoginData extends IAuthTokens {
  user: IAuthUser;
}

export interface IResetTokenData {
  reset_token: string;
  email: string;
}

export type ILoginResponse = IApiResponse<ILoginData>;
export type IRefreshResponse = IApiResponse<IAuthTokens>;
export type IMeResponse = IApiResponse<IAuthUser>;
export type IVerifyOtpResponse = IApiResponse<IResetTokenData>;
export type IMessageResponse = IApiResponse;

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IForgotPasswordRequest {
  email: string;
}

export interface IVerifyOtpRequest {
  email: string;
  otp: string;
  action: "reset_password";
}

export interface IResetPasswordRequest {
  email: string;
  password: string;
  password_confirmation: string;
  reset_token: string;
}

export interface IChangePasswordRequest {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface ILaravelPage<T> {
  current_page: number;
  data: T[];
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
  first_page_url: string;
  last_page_url: string;
  next_page_url: string | null;
  prev_page_url: string | null;
  path: string;
}
