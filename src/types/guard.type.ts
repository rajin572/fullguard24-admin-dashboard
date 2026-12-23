import { IApiResponse, ILaravelPage } from "./Auth.type";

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
  endorsements: string | null;
  guard_emp_id: string | null;
  base_salary: string | null;
  created_at: string;
  updated_at: string;
  user: IGuardUser | null;
}

export interface IGetGuardsArgs {
  page?: number;
  per_page?: number;
  search?: string;
}

export type IGetGuardsResponse = IApiResponse<ILaravelPage<IGuard>>;
