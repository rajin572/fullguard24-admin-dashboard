import {
  IBulkAssignRequest,
  IBulkAssignResponse,
  IBulkUnassignResponse,
  ICreateBulkShiftsRequest,
  ICreateShiftRequest,
  IGetLeaveRequestResponse,
  IGetLeaveRequestsResponse,
  IGetOvertimeRequestResponse,
  IGetOvertimeRequestsResponse,
  IGetRequestsArgs,
  IGetRosterArgs,
  IGetRosterResponse,
  IMessageResponse,
  IPendingCountResponse,
  IReviewRequest,
  IShiftResponse,
  IUpdateShiftRequest,
} from "@/types";
import { toFormData } from "@/utils/toFormData";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const tag = (id: "SHIFTS" | "LEAVE" | "OVERTIME") => ({ type: tagTypes.rostersShifts, id });

/** A guard's record lists their shifts, so it is refreshed too. */
const shiftTags = (_result: unknown, error: unknown) => (error ? [] : [tag("SHIFTS"), tagTypes.guard]);

/** The backend spells some of these paths "roster" and others "roaster". */
const rostersShiftsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRoster: builder.query<IGetRosterResponse, IGetRosterArgs>({
      query: (params) => ({ url: "/v1/communities/roster/list", method: "GET", params }),
      providesTags: [tag("SHIFTS")],
    }),

    getShift: builder.query<IShiftResponse, number>({
      query: (id) => ({ url: `/v1/communities/roaster/${id}`, method: "GET" }),
      providesTags: [tag("SHIFTS")],
    }),

    createShift: builder.mutation<IShiftResponse, { body: ICreateShiftRequest }>({
      query: (req) => ({ url: "/v1/communities/roster", method: "POST", body: toFormData(req.body) }),
      invalidatesTags: shiftTags,
    }),

    createBulkShifts: builder.mutation<IMessageResponse, { body: ICreateBulkShiftsRequest }>({
      query: (req) => ({ url: "/v1/communities/roster/bulk", method: "POST", body: toFormData(req.body) }),
      invalidatesTags: shiftTags,
    }),

    updateShift: builder.mutation<IShiftResponse, { params: { id: number }; body: IUpdateShiftRequest }>({
      query: (req) => ({
        url: `/v1/roster/${req.params.id}`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: shiftTags,
    }),

    bulkAssignShifts: builder.mutation<IBulkAssignResponse, { body: IBulkAssignRequest }>({
      query: (req) => ({ url: "/v1/bulk-assign", method: "POST", body: toFormData(req.body) }),
      invalidatesTags: shiftTags,
    }),

    unassignShift: builder.mutation<IShiftResponse, { params: { id: number } }>({
      query: (req) => ({ url: `/v1/communities/roaster/${req.params.id}/unassign`, method: "PUT" }),
      invalidatesTags: shiftTags,
    }),

    bulkUnassignShifts: builder.mutation<IBulkUnassignResponse, { params: { shiftIds: number[] } }>({
      query: (req) => ({
        url: `/v1/communities/roaster/bulk-unassign?${req.params.shiftIds.map((id) => `shift_ids[]=${id}`).join("&")}`,
        method: "PUT",
      }),
      invalidatesTags: shiftTags,
    }),

    deleteShift: builder.mutation<IMessageResponse, { params: { id: number } }>({
      query: (req) => ({ url: `/v1/communities/roaster/${req.params.id}`, method: "DELETE" }),
      invalidatesTags: shiftTags,
    }),

    getLeaveRequests: builder.query<IGetLeaveRequestsResponse, IGetRequestsArgs>({
      query: (params) => ({ url: "/v1/leave-requests", method: "GET", params }),
      providesTags: [tag("LEAVE")],
    }),

    getLeaveRequest: builder.query<IGetLeaveRequestResponse, number>({
      query: (id) => ({ url: `/v1/leave-requests/${id}`, method: "GET" }),
      providesTags: [tag("LEAVE")],
    }),

    getPendingLeaveCount: builder.query<IPendingCountResponse, void>({
      query: () => ({ url: "/v1/leave-requests/pending-count", method: "GET" }),
      providesTags: [tag("LEAVE")],
    }),

    reviewLeaveRequest: builder.mutation<IMessageResponse, { params: { id: number }; body: IReviewRequest }>({
      query: (req) => ({
        url: `/v1/leave-requests/${req.params.id}/review`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tag("LEAVE"), tag("SHIFTS")]),
    }),

    getOvertimeRequests: builder.query<IGetOvertimeRequestsResponse, IGetRequestsArgs>({
      query: (params) => ({ url: "/v1/overtime-requests", method: "GET", params }),
      providesTags: [tag("OVERTIME")],
    }),

    getOvertimeRequest: builder.query<IGetOvertimeRequestResponse, number>({
      query: (id) => ({ url: `/v1/overtime-requests/${id}`, method: "GET" }),
      providesTags: [tag("OVERTIME")],
    }),

    getPendingOvertimeCount: builder.query<IPendingCountResponse, void>({
      query: () => ({ url: "/v1/overtime-requests/pending-count", method: "GET" }),
      providesTags: [tag("OVERTIME")],
    }),

    reviewOvertimeRequest: builder.mutation<IMessageResponse, { params: { id: number }; body: IReviewRequest }>({
      query: (req) => ({
        url: `/v1/overtime-requests/${req.params.id}/review`,
        method: "POST",
        body: toFormData({ ...req.body, _method: "PUT" }),
      }),
      invalidatesTags: (_result, error) => (error ? [] : [tag("OVERTIME"), tag("SHIFTS")]),
    }),
  }),
});

export const {
  useGetRosterQuery,
  useGetShiftQuery,
  useCreateShiftMutation,
  useCreateBulkShiftsMutation,
  useUpdateShiftMutation,
  useBulkAssignShiftsMutation,
  useUnassignShiftMutation,
  useBulkUnassignShiftsMutation,
  useDeleteShiftMutation,
  useGetLeaveRequestsQuery,
  useGetLeaveRequestQuery,
  useGetPendingLeaveCountQuery,
  useReviewLeaveRequestMutation,
  useGetOvertimeRequestsQuery,
  useGetOvertimeRequestQuery,
  useGetPendingOvertimeCountQuery,
  useReviewOvertimeRequestMutation,
} = rostersShiftsApi;

export default rostersShiftsApi;
