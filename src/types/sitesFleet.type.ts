import { IApiResponse, ILaravelPage } from "./Auth.type";

// ===================== Communities =====================
export interface ICommunityListItem {
  id: number;
  name: string;
  phases: string[] | null;
  active_gatehouses: string[] | null;
}

/** The API stores and returns coordinates as strings. */
export interface IBoundaryPoint {
  lat: string;
  lng: string;
}

export interface ICommunityContact {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
}

export interface ICommunityDetail extends ICommunityListItem {
  user_id: number;
  created_by: number | null;
  legal_entity_name: string | null;
  classification_type: string | null;
  parish: string | null;
  city: string | null;
  street_address: string | null;
  official_email: string | null;
  office_phone: string | null;
  boundary_polygon: IBoundaryPoint[] | null;
  gps_buffer_meters: number | null;
  active_standing_order_version: string | null;
  total_lots: number | null;
  registered_lots_count: number | null;
  subscription_tier: string | null;
  contract_start: string | null;
  contract_end: string | null;
  minimum_guard_arming: string | null;
  anti_sleep_time: string | null;
  created_at: string;
  updated_at: string;
  user: ICommunityContact | null;
  creator: ICommunityContact | null;
}

export interface ICommunityRequest {
  admin_first_name: string;
  admin_last_name: string;
  admin_phone: string;
  community_name: string;
  legal_entity_name: string;
  classification_type: string;
  parish: string;
  city?: string;
  street_address: string;
  official_email: string;
  office_phone: string;
  phases: string[];
  total_lots: string;
  active_gatehouses: string[];
  subscription_tier: string;
  contract_start: string;
  contract_end: string;
  anti_sleep_time: string;
  minimum_guard_arming: string;
  boundary_polygon: IBoundaryPoint[];
}

export interface ICreateCommunityRequest extends ICommunityRequest {
  admin_email: string;
  admin_password: string;
}

export type IGetCommunitiesResponse = IApiResponse<ICommunityListItem[]>;
export type ICreateCommunityResponse = IApiResponse<{ id?: number } | null>;
export type IGetCommunityResponse = IApiResponse<ICommunityDetail>;

// ===================== Standing orders =====================
export interface IStandingOrder {
  id: number;
  community_id: number;
  published_by: number | null;
  version_label: string;
  reviewer_name: string | null;
  title: string;
  instructions: string;
  created_at: string;
  updated_at: string;
  publisher: { id: number; first_name: string; last_name: string } | null;
}

export interface IStandingOrderRequest {
  community_id: number;
  version_label: string;
  reviewer_name: string;
  title: string;
  instructions: string;
}

export interface IGetStandingOrdersArgs {
  community_id: number;
  search?: string;
  page?: number;
  per_page?: number;
}

export type IGetCommunityStandingOrdersResponse = IApiResponse<ILaravelPage<IStandingOrder>>;
export type IGetStandingOrderResponse = IApiResponse<IStandingOrder>;
