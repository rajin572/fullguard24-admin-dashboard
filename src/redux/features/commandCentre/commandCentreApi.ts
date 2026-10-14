import {
  IGetCommandCentreMetricsResponse,
  IGetContractedSitesResponse,
  IGetLiveAlertQueueResponse,
  IGetSiteDetailsResponse,
  IGetOfficerDetailsResponse,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const commandCentreApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCommandCentreMetrics: builder.query<IGetCommandCentreMetricsResponse, void>({
      query: () => ({
        url: "/admin/command-centre/metrics",
        method: "GET",
      }),
      providesTags: [tagTypes.commandCentre],
    }),

    getContractedSites: builder.query<IGetContractedSitesResponse, { searchParams?: string } | void>({
      query: (params) => ({
        url: "/admin/command-centre/sites",
        method: "GET",
        params: params || {},
      }),
      providesTags: [tagTypes.commandCentre],
    }),

    getLiveAlertQueue: builder.query<IGetLiveAlertQueueResponse, void>({
      query: () => ({
        url: "/admin/command-centre/alerts",
        method: "GET",
      }),
      providesTags: [tagTypes.commandCentre],
    }),

    getSiteDetails: builder.query<IGetSiteDetailsResponse, string>({
      query: (siteId) => ({
        url: `/admin/command-centre/sites/${siteId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.commandCentre],
    }),

    getOfficerDetails: builder.query<IGetOfficerDetailsResponse, string>({
      query: (officerId) => ({
        url: `/admin/command-centre/officers/${officerId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.commandCentre],
    }),

    recordFleetQualification: builder.mutation({
      query: (req: { body: Record<string, unknown>; siteId?: string }) => ({
        url: `/admin/command-centre/sites/${req.siteId || "default"}/qualifications`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.commandCentre],
    }),

    recordOfficerCredential: builder.mutation({
      query: (req: { body: Record<string, unknown>; officerId: string }) => ({
        url: `/admin/command-centre/officers/${req.officerId}/credentials`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.commandCentre],
    }),

    logSiteIncident: builder.mutation({
      query: (req: { body: Record<string, unknown>; siteId?: string }) => ({
        url: `/admin/command-centre/sites/${req.siteId || "default"}/incidents`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.commandCentre],
    }),

    addStandingOrderAmendment: builder.mutation({
      query: (req: { body: Record<string, unknown>; siteId?: string }) => ({
        url: `/admin/command-centre/sites/${req.siteId || "default"}/standing-orders`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.commandCentre],
    }),

    emergencyDispatch: builder.mutation({
      query: (req: { body: Record<string, unknown> }) => ({
        url: "/admin/command-centre/dispatch",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.commandCentre],
    }),
  }),
});

export const {
  useGetCommandCentreMetricsQuery,
  useGetContractedSitesQuery,
  useGetLiveAlertQueueQuery,
  useGetSiteDetailsQuery,
  useGetOfficerDetailsQuery,
  useRecordFleetQualificationMutation,
  useRecordOfficerCredentialMutation,
  useLogSiteIncidentMutation,
  useAddStandingOrderAmendmentMutation,
  useEmergencyDispatchMutation,
} = commandCentreApi;

export default commandCentreApi;

