import {
  ICommunityGuardKey,
  ICommunityGuardRequest,
  ICreateGuardRequest,
  ICreateGuardResponse,
  IGetCommunityGuardsArgs,
  IGetCommunityGuardsResponse,
  IGetGuardResponse,
  IGetGuardsArgs,
  IGetGuardsResponse,
  IGuardDeviceRequest,
  IMessageResponse,
  IUpdateGuardRequest,
} from "@/types";
import { toFormData } from "@/utils/toFormData";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const guardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGuards: builder.query<IGetGuardsResponse, IGetGuardsArgs>({
      query: (params) => ({
        url: "/v1/guard",
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.guard],
    }),

    getGuard: builder.query<IGetGuardResponse, number>({
      query: (id) => ({ url: `/v1/guard/${id}`, method: "GET" }),
      providesTags: (_result, _error, id) => [{ type: tagTypes.guard, id }],
    }),

    createGuard: builder.mutation<ICreateGuardResponse, { body: ICreateGuardRequest }>({
      query: (req) => ({ url: "/v1/guard/add", method: "POST", body: toFormData(req.body) }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.guard]),
    }),

    updateGuard: builder.mutation<IMessageResponse, { params: { id: number }; body: IUpdateGuardRequest }>({
      query: (req) => ({
        url: `/v1/guard/${req.params.id}`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.guard]),
    }),

    updateGuardDevice: builder.mutation<IMessageResponse, { params: { id: number }; body: IGuardDeviceRequest }>({
      query: (req) => ({
        url: `/v1/guard/${req.params.id}/device`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.guard]),
    }),

    getCommunityGuards: builder.query<IGetCommunityGuardsResponse, IGetCommunityGuardsArgs>({
      query: (params) => ({ url: "/v1/communities/guards/list", method: "GET", params }),
      providesTags: [tagTypes.guard],
    }),

    addGuardToCommunity: builder.mutation<IMessageResponse, { body: ICommunityGuardRequest }>({
      query: (req) => ({ url: "/v1/communities/guards/add", method: "POST", body: toFormData(req.body) }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.guard]),
    }),

    removeGuardFromCommunity: builder.mutation<IMessageResponse, { params: ICommunityGuardKey }>({
      query: (req) => ({ url: "/v1/communities/guards/remove", method: "DELETE", params: req.params }),
      invalidatesTags: (_result, error) => (error ? [] : [tagTypes.guard]),
    }),
  }),
});

export const {
  useGetGuardsQuery,
  useLazyGetGuardsQuery,
  useGetGuardQuery,
  useCreateGuardMutation,
  useUpdateGuardMutation,
  useUpdateGuardDeviceMutation,
  useGetCommunityGuardsQuery,
  useAddGuardToCommunityMutation,
  useRemoveGuardFromCommunityMutation,
} = guardApi;

export default guardApi;
