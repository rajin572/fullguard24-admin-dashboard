import { IApiResponse, ILaravelPage } from "./Auth.type";

export type TSosStatus = "active" | "dispatched" | "resolved" | "cancelled";
export type TSosStatusFilter = "all" | TSosStatus;

export interface ISosReporter {
  id: number;
  first_name: string;
  last_name: string;
  phone: string | null;
  email: string | null;
}

export interface IPanicAlert {
  id: number;
  alert_code: string;
  community_id: number;
  resident_id: number | null;
  guard_id: number | null;
  user_id: number;
  lot_number: string | null;
  latitude: number | null;
  longitude: number | null;
  status: TSosStatus;
  responding_officer: string | null;
  patrol_unit: string | null;
  patrol_phone: string | null;
  eta_minutes: number | null;
  is_audio_streaming: boolean;
  is_audio_muted: boolean;
  audio_channel: string | null;
  triggered_at: string;
  dispatched_at: string | null;
  resolved_at: string | null;
  cancelled_at: string | null;
  created_at: string;
  updated_at: string;
  user: ISosReporter | null;
  resident: { id: number; user_id: number; community_id: number; lot_number: string | null } | null;
}

export interface IPanicAlertDetail extends IPanicAlert {
  community: { id: number; name: string } | null;
}

export interface IGetPanicAlertsArgs {
  page?: number;
  per_page?: number;
  status?: TSosStatus;
  community_id?: number;
}

export interface ISosAudioToken {
  alert_id: number;
  alert_code: string;
  app_id: string;
  channel_name: string;
  uid: number;
  token: string;
  role: string;
  is_audio_streaming: boolean;
  is_audio_muted: boolean;
}

export interface IDispatchSosRequest {
  responding_officer: string;
  patrol_unit: string;
  patrol_phone: string;
  eta_minutes: number;
}

export type IGetPanicAlertsResponse = IApiResponse<ILaravelPage<IPanicAlert>>;
export type IGetPanicAlertResponse = IApiResponse<IPanicAlertDetail>;
export type IGetSosAudioTokenResponse = IApiResponse<ISosAudioToken>;
