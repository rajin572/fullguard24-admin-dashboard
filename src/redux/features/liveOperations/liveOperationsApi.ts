import {
  IAddDispatcherLogRequest,
  IAssignGuardRequest,
  IGetAdminIncidentsArgs,
  IGetAdminIncidentsResponse,
  IGetLiveIncidentResponse,
  IMessageResponse,
  ISignoffEmergencyRequest,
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

    signoffEmergency: builder.mutation<void, { body: ISignoffEmergencyRequest }>({
      query: (req) => ({
        url: `/admin/live-operations/signoff`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.liveOperations],
    }),

    addDispatcherLog: builder.mutation<void, { body: IAddDispatcherLogRequest }>({
      query: (req) => ({
        url: `/admin/live-operations/logs`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.liveOperations],
    }),
  }),
});

export const {
  useGetAdminIncidentsQuery,
  useGetIncidentDetailQuery,
  useAssignIncidentGuardMutation,
  useResolveIncidentMutation,
  useSignoffEmergencyMutation,
  useAddDispatcherLogMutation,
} = liveOperationsApi;

export default liveOperationsApi;
