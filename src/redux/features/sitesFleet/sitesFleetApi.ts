import {
  ICommunityRequest,
  ICreateCommunityRequest,
  ICreateCommunityResponse,
  IGetCommunitiesResponse,
  IGetCommunityResponse,
  IGetStandingOrderResponse,
  IGetStandingOrdersArgs,
  IGetCommunityStandingOrdersResponse,
  IMessageResponse,
  IStandingOrderRequest,
} from "@/types";
import { toFormData } from "@/utils/toFormData";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const sitesFleetApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCommunities: builder.query<IGetCommunitiesResponse, void>({
      query: () => ({ url: "/v1/community-list", method: "GET" }),
      providesTags: [tagTypes.sitesFleet],
    }),

    getCommunity: builder.query<IGetCommunityResponse, number>({
      query: (id) => ({ url: `/v1/communities/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.sitesFleet, id }],
    }),

    createCommunity: builder.mutation<ICreateCommunityResponse, { body: ICreateCommunityRequest }>({
      query: (req) => ({
        url: "/v1/communities",
        method: "POST",
        body: toFormData(req.body),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.sitesFleet]),
    }),

    updateCommunity: builder.mutation<IMessageResponse, { params: { id: number }; body: ICommunityRequest }>({
      query: (req) => ({
        url: `/v1/communities/${req.params.id}`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.sitesFleet]),
    }),

    deleteCommunity: builder.mutation<IMessageResponse, { params: { id: number } }>({
      query: (req) => ({ url: `/v1/communities/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.sitesFleet]),
    }),

    getStandingOrders: builder.query<IGetCommunityStandingOrdersResponse, IGetStandingOrdersArgs>({
      query: (params) => ({ url: "/v1/standing-orders", method: "GET", params }),
      providesTags: [tagTypes.standingOrder],
    }),

    getStandingOrder: builder.query<IGetStandingOrderResponse, number>({
      query: (id) => ({ url: `/v1/standing-orders/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.standingOrder, id }],
    }),

    createStandingOrder: builder.mutation<IMessageResponse, { body: IStandingOrderRequest }>({
      query: (req) => ({
        url: "/v1/standing-orders",
        method: "POST",
        body: toFormData(req.body),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.standingOrder]),
    }),

    updateStandingOrder: builder.mutation<IMessageResponse, { params: { id: number }; body: IStandingOrderRequest }>({
      query: (req) => ({
        url: `/v1/standing-orders/${req.params.id}`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.standingOrder]),
    }),

    deleteStandingOrder: builder.mutation<IMessageResponse, { params: { id: number } }>({
      query: (req) => ({ url: `/v1/standing-orders/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.standingOrder]),
    }),
  }),
});

export const {
  useGetCommunitiesQuery,
  useGetCommunityQuery,
  useCreateCommunityMutation,
  useUpdateCommunityMutation,
  useDeleteCommunityMutation,
  useGetStandingOrdersQuery,
  useGetStandingOrderQuery,
  useCreateStandingOrderMutation,
  useUpdateStandingOrderMutation,
  useDeleteStandingOrderMutation,
} = sitesFleetApi;

export default sitesFleetApi;
