import {
  IGetClientsCommunitiesResponse,
  IGetClientDetailResponse,
  IOnboardClientPayload,
  IAmendTermsPayload,
  ICreateOtherContractPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetClientsCommunitiesArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  tier?: string;
  standing?: string;
}

const clientsCommunitiesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getClientsCommunities: builder.query<
      IGetClientsCommunitiesResponse,
      IGetClientsCommunitiesArgs | void
    >({
      query: (params) => ({
        url: "/admin/clients-communities",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          tier: params?.tier,
          standing: params?.standing,
        },
      }),
      providesTags: [tagTypes.clientsCommunities],
    }),

    getClientCommunityById: builder.query<IGetClientDetailResponse, string>({
      query: (id) => ({
        url: `/admin/clients-communities/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.clientsCommunities],
    }),

    onboardClientCommunity: builder.mutation<
      { success: boolean; message: string },
      { body: IOnboardClientPayload }
    >({
      query: (req) => ({
        url: "/admin/clients-communities",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.clientsCommunities],
    }),

    amendClientTerms: builder.mutation<
      { success: boolean; message: string },
      { id: string; body: IAmendTermsPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/clients-communities/${id}/terms`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.clientsCommunities],
    }),

    createOtherContract: builder.mutation<
      { success: boolean; message: string },
      { id: string; body: ICreateOtherContractPayload }
    >({
      query: ({ id, body }) => ({
        url: `/admin/clients-communities/${id}/other-contracts`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.clientsCommunities],
    }),

    deleteClientCommunity: builder.mutation<
      { success: boolean; message: string },
      { id: string }
    >({
      query: ({ id }) => ({
        url: `/admin/clients-communities/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.clientsCommunities],
    }),
  }),
});

export const {
  useGetClientsCommunitiesQuery,
  useGetClientCommunityByIdQuery,
  useOnboardClientCommunityMutation,
  useAmendClientTermsMutation,
  useCreateOtherContractMutation,
  useDeleteClientCommunityMutation,
} = clientsCommunitiesApi;

export default clientsCommunitiesApi;

