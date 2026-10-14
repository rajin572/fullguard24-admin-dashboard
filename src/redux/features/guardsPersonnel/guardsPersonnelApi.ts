import {
  IGetGuardsListResponse,
  IGetGuardDetailResponse,
  IEnrolOfficerPayload,
  IAddTrainingCredentialPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetGuardsListArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  role?: string;
  status?: string;
}

const guardsPersonnelApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGuardsList: builder.query<IGetGuardsListResponse, GetGuardsListArgs | void>({
      query: (args) => {
        const params: Record<string, any> = {};
        if (args?.page) params.page = args.page;
        if (args?.limit) params.limit = args.limit;
        if (args?.searchTerm) params.searchTerm = args.searchTerm;
        if (args?.role && args.role !== "ALL") params.role = args.role;
        if (args?.status && args.status !== "ALL") params.status = args.status;
        return {
          url: "/admin/guards-personnel",
          method: "GET",
          params,
        };
      },
      providesTags: [tagTypes.guardsPersonnel],
    }),

    getGuardDetail: builder.query<IGetGuardDetailResponse, string>({
      query: (officerId) => ({
        url: `/admin/guards-personnel/${officerId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.guardsPersonnel, id }],
    }),

    enrolOfficer: builder.mutation<
      { success: boolean; message: string; data: any },
      { body: IEnrolOfficerPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/guards-personnel/enrol",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.guardsPersonnel],
    }),

    addTrainingCredential: builder.mutation<
      { success: boolean; message: string; data: any },
      { body: IAddTrainingCredentialPayload }
    >({
      query: ({ body }) => ({
        url: `/admin/guards-personnel/${body.officerId}/credentials`,
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { body }) => [
        { type: tagTypes.guardsPersonnel, id: body.officerId },
        tagTypes.guardsPersonnel,
      ],
    }),

    getOfficerTranscript: builder.query<{ success: boolean; data: any }, string>({
      query: (officerId) => ({
        url: `/admin/guards-personnel/${officerId}/transcript`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.guardsPersonnel, id: `transcript-${id}` }],
    }),
  }),
});

export const {
  useGetGuardsListQuery,
  useGetGuardDetailQuery,
  useEnrolOfficerMutation,
  useAddTrainingCredentialMutation,
  useGetOfficerTranscriptQuery,
} = guardsPersonnelApi;

export default guardsPersonnelApi;

