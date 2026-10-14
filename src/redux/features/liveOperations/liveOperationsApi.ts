import {
  IGetLiveOperationsResponse,
  ISignoffEmergencyRequest,
  IAddDispatcherLogRequest,
  IAssignResponderRequest,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const liveOperationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLiveOperationsData: builder.query<IGetLiveOperationsResponse, void>({
      query: () => ({
        url: "/admin/live-operations",
        method: "GET",
      }),
      providesTags: [tagTypes.liveOperations],
    }),

    getActiveAlerts: builder.query<IGetLiveOperationsResponse, { type?: string } | void>({
      query: (params) => ({
        url: "/admin/live-operations/alerts",
        method: "GET",
        params: params || {},
      }),
      providesTags: [tagTypes.liveOperations],
    }),

    getIncidentDossier: builder.query<IGetLiveOperationsResponse, string>({
      query: (incidentId) => ({
        url: `/admin/live-operations/incidents/${incidentId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.liveOperations],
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

    assignResponder: builder.mutation<void, { body: IAssignResponderRequest }>({
      query: (req) => ({
        url: `/admin/live-operations/assign`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.liveOperations],
    }),
  }),
});

export const {
  useGetLiveOperationsDataQuery,
  useGetActiveAlertsQuery,
  useGetIncidentDossierQuery,
  useSignoffEmergencyMutation,
  useAddDispatcherLogMutation,
  useAssignResponderMutation,
} = liveOperationsApi;

export default liveOperationsApi;

