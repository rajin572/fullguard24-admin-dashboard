import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";
import { IGetReportsAnalyticsResponse } from "@/types";

export const reportsAnalyticsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getReportsAnalyticsData: builder.query<
      IGetReportsAnalyticsResponse,
      { tab?: string; searchParams?: string } | void
    >({
      query: (params) => ({
        url: "/admin/reports-analytics",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: [tagTypes.reportsAnalytics],
    }),

    generateExecutiveDossier: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      {
        reportingPeriod: string;
        targetScope: string;
        exportFormat: string;
        modules: string[];
      }
    >({
      query: (body) => ({
        url: "/admin/reports-analytics/generate-dossier",
        method: "POST",
        body,
      }),
    }),

    sendTacticalChallengePing: builder.mutation<
      { success: boolean; message: string },
      { officerId: string; deviceUuid: string }
    >({
      query: (body) => ({
        url: "/admin/reports-analytics/vigilance-ping",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.reportsAnalytics],
    }),

    downloadSlaCertificate: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { communityId: string }
    >({
      query: (body) => ({
        url: "/admin/reports-analytics/sla-certificate",
        method: "POST",
        body,
      }),
    }),

    downloadPostAuditVoucher: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { postId: string }
    >({
      query: (body) => ({
        url: "/admin/reports-analytics/audit-voucher",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetReportsAnalyticsDataQuery,
  useGenerateExecutiveDossierMutation,
  useSendTacticalChallengePingMutation,
  useDownloadSlaCertificateMutation,
  useDownloadPostAuditVoucherMutation,
} = reportsAnalyticsApi;

