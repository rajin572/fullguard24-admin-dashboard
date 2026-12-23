import { IApiResponse, ILaravelPage } from "./Auth.type";

export type TIncidentStatus = "pending" | "in_progress" | "completed";
export type TIncidentStatusFilter = "all" | TIncidentStatus;

export interface IIncidentReporter {
  id: number;
  first_name: string;
  last_name: string;
  phone: string | null;
  email?: string;
}

export interface IIncidentResident {
  id: number;
  user_id: number;
  community_id: number;
  lot_number: string | null;
}

export interface IIncident {
  id: number;
  community_id: number;
  resident_id: number | null;
  guard_id: number | null;
  user_id: number;
  classification: string;
  category: string;
  details: string | null;
  location_details: string | null;
  attachments: string[] | null;
  status: TIncidentStatus;
  assigned_unit: string | null;
  assigned_officer: string | null;
  assigned_officer_number: string | null;
  created_at: string;
  updated_at: string;
  resident: IIncidentResident | null;
  user: IIncidentReporter | null;
}

export interface IIncidentLog {
  id: number;
  incident_id: number;
  actor_id: number | null;
  title: string;
  subtitle: string | null;
  occurred_at: string;
  created_at: string;
  updated_at: string;
  actor: { id: number; first_name: string; last_name: string } | null;
}

export interface IIncidentDetail extends IIncident {
  community: { id: number; name: string } | null;
  logs: IIncidentLog[];
}

export type IIncidentCounts = Record<TIncidentStatusFilter, number>;

export interface IGetAdminIncidentsArgs {
  page?: number;
  per_page?: number;
  search?: string;
  status?: TIncidentStatusFilter;
  community_id?: number;
}

export type IGetAdminIncidentsResponse = IApiResponse<{
  counts: IIncidentCounts;
  reports: ILaravelPage<IIncident>;
}>;

export type IGetLiveIncidentResponse = IApiResponse<IIncidentDetail>;

export interface IAssignGuardRequest {
  guard_id: number;
  assigned_unit: string;
  assigned_officer: string;
  assigned_officer_number: string;
}
