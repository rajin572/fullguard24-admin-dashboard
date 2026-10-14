import {
  IRostersOverviewResponse,
  IPublishBroadcastPayload,
  IBookLeavePayload,
  ILogOvertimePayload,
  IReassignShiftPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

interface GetRostersArgs {
  date?: string;
  view?: "day" | "week" | "month";
  tab?: "roster" | "leave" | "overtime";
}

const rostersShiftsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRostersOverview: builder.query<IRostersOverviewResponse, GetRostersArgs | void>({
      query: (args) => ({
        url: "/admin/rosters-shifts",
        method: "GET",
        params: {
          date: args?.date,
          view: args?.view,
          tab: args?.tab,
        },
      }),
      providesTags: [tagTypes.rostersShifts],
    }),

    publishRosterBroadcast: builder.mutation<
      { success: boolean; message: string; data: any },
      { body: IPublishBroadcastPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/rosters-shifts/broadcast",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.rostersShifts],
    }),

    bookLeaveSchedule: builder.mutation<
      { success: boolean; message: string; data: any },
      { body: IBookLeavePayload }
    >({
      query: ({ body }) => ({
        url: "/admin/rosters-shifts/leaves",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.rostersShifts],
    }),

    logOvertime: builder.mutation<
      { success: boolean; message: string; data: any },
      { body: ILogOvertimePayload }
    >({
      query: ({ body }) => ({
        url: "/admin/rosters-shifts/overtime",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.rostersShifts],
    }),

    syncToPayroll: builder.mutation<
      { success: boolean; message: string; data: any },
      void
    >({
      query: () => ({
        url: "/admin/rosters-shifts/overtime/sync-payroll",
        method: "POST",
      }),
      invalidatesTags: [tagTypes.rostersShifts, tagTypes.payroll],
    }),

    reassignShift: builder.mutation<
      { success: boolean; message: string; data: any },
      { body: IReassignShiftPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/rosters-shifts/reassign",
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.rostersShifts],
    }),
  }),
});

export const {
  useGetRostersOverviewQuery,
  usePublishRosterBroadcastMutation,
  useBookLeaveScheduleMutation,
  useLogOvertimeMutation,
  useSyncToPayrollMutation,
  useReassignShiftMutation,
} = rostersShiftsApi;

export default rostersShiftsApi;

