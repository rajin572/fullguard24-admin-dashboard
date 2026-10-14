import {
  IGetIncidentsListResponse,
  IGetVigilanceDataResponse,
  IGetPatrolToursResponse,
  IGetStandingOrdersResponse,
  ITriggerVigilancePayload,
  ICreateStandingOrderPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetIncidentsArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  severity?: string;
  status?: string;
}

export interface IGetVigilanceArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  result?: string;
}

const securityVigilanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getIncidents: builder.query<IGetIncidentsListResponse, IGetIncidentsArgs | void>({
      query: (params) => ({
        url: "/admin/security-vigilance/incidents",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          severity: params?.severity,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.securityVigilance],
    }),

    getVigilanceData: builder.query<IGetVigilanceDataResponse, IGetVigilanceArgs | void>({
      query: (params) => ({
        url: "/admin/security-vigilance/vigilance",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          result: params?.result,
        },
      }),
      providesTags: [tagTypes.securityVigilance],
    }),

    triggerVigilanceChallenge: builder.mutation<
      { success: boolean; message: string },
      { body: ITriggerVigilancePayload }
    >({
      query: (req) => ({
        url: "/admin/security-vigilance/vigilance/trigger",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.securityVigilance],
    }),

    getPatrolTours: builder.query<IGetPatrolToursResponse, void>({
      query: () => ({
        url: "/admin/security-vigilance/patrol-tours",
        method: "GET",
      }),
      providesTags: [tagTypes.securityVigilance],
    }),

    getStandingOrders: builder.query<IGetStandingOrdersResponse, void>({
      query: () => ({
        url: "/admin/security-vigilance/standing-orders",
        method: "GET",
      }),
      providesTags: [tagTypes.securityVigilance],
    }),

    createStandingOrder: builder.mutation<
      { success: boolean; message: string },
      { body: ICreateStandingOrderPayload }
    >({
      query: (req) => ({
        url: "/admin/security-vigilance/standing-orders",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.securityVigilance],
    }),

    exportIncidentDossier: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { incidentId: string }
    >({
      query: ({ incidentId }) => ({
        url: `/admin/security-vigilance/incidents/${incidentId}/export`,
        method: "POST",
      }),
    }),

    exportPatrolPdf: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { tourId: string }
    >({
      query: ({ tourId }) => ({
        url: `/admin/security-vigilance/patrol-tours/${tourId}/export`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetIncidentsQuery,
  useGetVigilanceDataQuery,
  useTriggerVigilanceChallengeMutation,
  useGetPatrolToursQuery,
  useGetStandingOrdersQuery,
  useCreateStandingOrderMutation,
  useExportIncidentDossierMutation,
  useExportPatrolPdfMutation,
} = securityVigilanceApi;

export default securityVigilanceApi;

