import {
  IGetSitesFleetListResponse,
  ISitesFleetQueryArgs,
  IGetSiteDetailResponse,
  IGetOfficerDetailResponse,
  IGetTranscriptResponse,
  ICreateSiteCommunityPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const sitesFleetApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSitesFleetList: builder.query<IGetSitesFleetListResponse, ISitesFleetQueryArgs | void>({
      query: (params) => ({
        url: "/admin/sites-fleet",
        method: "GET",
        params: params || {},
      }),
      providesTags: [tagTypes.sitesFleet],
    }),

    getSiteDetail: builder.query<IGetSiteDetailResponse, string>({
      query: (siteId) => ({
        url: `/admin/sites-fleet/${siteId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.sitesFleet],
    }),

    getOfficerDetail: builder.query<IGetOfficerDetailResponse, string>({
      query: (officerId) => ({
        url: `/admin/sites-fleet/officers/${officerId}`,
        method: "GET",
      }),
      providesTags: [tagTypes.sitesFleet],
    }),

    getOfficerTranscript: builder.query<IGetTranscriptResponse, string>({
      query: (officerId) => ({
        url: `/admin/sites-fleet/officers/${officerId}/transcript`,
        method: "GET",
      }),
      providesTags: [tagTypes.sitesFleet],
    }),

    createSiteCommunity: builder.mutation({
      query: (req: { body: ICreateSiteCommunityPayload }) => ({
        url: "/admin/sites-fleet",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.sitesFleet],
    }),

    createSiteQualification: builder.mutation({
      query: (req: { body: Record<string, unknown>; siteId?: string }) => ({
        url: `/admin/sites-fleet/${req.siteId || "default"}/qualifications`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.sitesFleet],
    }),

    logSiteIncident: builder.mutation({
      query: (req: { body: Record<string, unknown>; siteId?: string }) => ({
        url: `/admin/sites-fleet/${req.siteId || "default"}/incidents`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.sitesFleet],
    }),

    addStandingOrderAmendment: builder.mutation({
      query: (req: { body: Record<string, unknown>; siteId?: string }) => ({
        url: `/admin/sites-fleet/${req.siteId || "default"}/standing-orders`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.sitesFleet],
    }),

    createOfficerCredential: builder.mutation({
      query: (req: { body: Record<string, unknown>; officerId: string }) => ({
        url: `/admin/sites-fleet/officers/${req.officerId}/credentials`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.sitesFleet],
    }),
  }),
});

export const {
  useGetSitesFleetListQuery,
  useGetSiteDetailQuery,
  useGetOfficerDetailQuery,
  useGetOfficerTranscriptQuery,
  useCreateSiteCommunityMutation,
  useCreateSiteQualificationMutation,
  useLogSiteIncidentMutation,
  useAddStandingOrderAmendmentMutation,
  useCreateOfficerCredentialMutation,
} = sitesFleetApi;

export default sitesFleetApi;

