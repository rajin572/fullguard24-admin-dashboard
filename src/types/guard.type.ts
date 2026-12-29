import { IApiResponse, ILaravelPage } from "./Auth.type";
import { IRosterShift } from "./rostersShifts.type";

export interface IGuardUser {
  id: number;
  role_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  role: { id: number; name: string } | null;
}

export interface IGuard {
  id: number;
  user_id: number;
  created_by: number | null;
  name: string | null;
  operational_role: string | null;
  psra_number: string | null;
  psra_expires_at: string | null;
  police_clearance: string | null;
  assigned_device_model: string | null;
  assigned_device_id: string | null;
  assigned_device_imei: string | null;
  device_assigned_at: string | null;
  emergency_contact: string | null;
  face_verification_image: string | null;
  endorsements: string[] | null;
  guard_emp_id: string | null;
  base_salary: string | null;
  created_at: string;
  updated_at: string;
  user: IGuardUser | null;
  shift_assignments: IRosterShift[];
}

export interface IGetGuardsArgs {
  page?: number;
  per_page?: number;
  search?: string;
}

export type IGetGuardsResponse = IApiResponse<ILaravelPage<IGuard>>;
export type IGetGuardResponse = IApiResponse<IGuard>;
export type ICreateGuardResponse = IApiResponse<Partial<IGuard> | null>;

/** Leave a field out to keep its saved value. */
export interface IUpdateGuardRequest {
  first_name: string;
  last_name: string;
  phone?: string;
  operational_role?: string;
  psra_number?: string;
  psra_expires_at?: string;
  police_clearance?: string;
  emergency_contact?: string;
  base_salary?: string;
  /** An empty string clears the list. */
  endorsements?: string[] | "";
  face_verification_image?: File;
}

export interface IGuardDeviceRequest {
  assigned_device_model?: string;
  assigned_device_id?: string;
  assigned_device_imei?: string;
}

export interface ICreateGuardRequest extends IUpdateGuardRequest, IGuardDeviceRequest {
  name: string;
  email: string;
  password: string;
}

// ===================== Guards in a community =====================
export interface ICommunityGuardKey {
  community_id: number;
  /** The guard's `user_id`, not the guard's own `id`. */
  guard_id: number;
}

export interface ICommunityGuardRequest extends ICommunityGuardKey {
  designation: string;
  assigned_tactical_post: string;
}

/** The list is built on `users`, so `id` here is the guard's `user_id`. */
export interface ICommunityGuard {
  id: number;
  first_name: string;
  last_name: string;
  avatar?: string | null;
  designation?: string | null;
  assigned_tactical_post?: string | null;
  guard?: (Partial<IGuard> & { assigned_tactical_post?: string | null }) | null;
  pivot?: { designation?: string | null; assigned_tactical_post?: string | null } | null;
}

export interface IGetCommunityGuardsArgs {
  community_id: number;
  page?: number;
  per_page?: number;
}

export type IGetCommunityGuardsResponse = IApiResponse<ILaravelPage<ICommunityGuard>>;

// ===================== Qualifications =====================
export interface IGuardQualification {
  id: number;
  guard_id: number;
  qualification_name: string;
  certifying_institution: string | null;
  certificate_number: string | null;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IUpdateGuardQualificationRequest {
  qualification_name: string;
  certifying_institution: string;
  certificate_number: string;
  expires_at: string;
}

export interface ICreateGuardQualificationRequest extends IUpdateGuardQualificationRequest {
  /** The guard's own `id`, unlike the community APIs, which take the `user_id`. */
  guard_id: number;
}

export type IGetGuardQualificationsResponse = IApiResponse<IGuardQualification[]>;
export type IGuardQualificationResponse = IApiResponse<IGuardQualification>;
