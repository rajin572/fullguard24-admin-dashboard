import {
  IAssignGuardRequest,
  IDispatchSosRequest,
  IGetAdminIncidentsArgs,
  IGetAdminIncidentsResponse,
  IGetLiveIncidentResponse,
  IGetPanicAlertResponse,
  IGetPanicAlertsArgs,
  IGetPanicAlertsResponse,
  IGetSosAudioTokenResponse,
  IMessageResponse,
} from "@/types";
import { toFormData } from "@/utils/toFormData";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const liveOperationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminIncidents: builder.query<IGetAdminIncidentsResponse, IGetAdminIncidentsArgs>({
      query: (params) => ({
        url: "/v1/admin/incident",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.liveOperations],
    }),

    getIncidentDetail: builder.query<IGetLiveIncidentResponse, number>({
      query: (id) => ({
        url: `/v1/incident/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.liveOperations, id }],
    }),

    assignIncidentGuard: builder.mutation<IMessageResponse, { params: { id: number }; body: IAssignGuardRequest }>({
      query: (req) => ({
        url: `/v1/admin/${req.params.id}/assign`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: [tagTypes.liveOperations],
    }),

    resolveIncident: builder.mutation<IMessageResponse, { params: { id: number } }>({
      query: (req) => ({
        url: `/v1/incident/${req.params.id}/resolve`,
        method: "POST",
        body: toFormData({ _method: "PUT" }),
      }),
      invalidatesTags: [tagTypes.liveOperations],
    }),

    getPanicAlerts: builder.query<IGetPanicAlertsResponse, IGetPanicAlertsArgs>({
      query: (params) => ({
        url: "/v1/panic-alerts",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.sos],
    }),

    getPanicAlert: builder.query<IGetPanicAlertResponse, number>({
      query: (id) => ({
        url: `/v1/panic-alerts/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.sos, id }],
    }),

    getSosAudioToken: builder.query<IGetSosAudioTokenResponse, number>({
      query: (id) => ({
        url: `/v1/panic-alerts/${id}/audio-stream-token`,
        method: "GET",
      }),
      keepUnusedDataFor: 0,
    }),

    dispatchSos: builder.mutation<IMessageResponse, { params: { id: number }; body: IDispatchSosRequest }>({
      query: (req) => ({
        url: `/v1/panic-alerts/${req.params.id}/dispatch`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: [tagTypes.sos],
    }),

    resolveSos: builder.mutation<IMessageResponse, { params: { id: number } }>({
      query: (req) => ({
        url: `/v1/panic-alerts/${req.params.id}/resolve`,
        method: "POST",
        body: toFormData({ _method: "PUT" }),
      }),
      invalidatesTags: [tagTypes.sos],
    }),
  }),
});

export const {
  useGetAdminIncidentsQuery,
  useGetIncidentDetailQuery,
  useAssignIncidentGuardMutation,
  useResolveIncidentMutation,
  useGetPanicAlertsQuery,
  useGetPanicAlertQuery,
  useLazyGetSosAudioTokenQuery,
  useDispatchSosMutation,
  useResolveSosMutation,
} = liveOperationsApi;

export default liveOperationsApi;
