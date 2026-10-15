import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";
import { IPayrollStatutoryResponse } from "@/types";

export const payrollStatutoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPayrollStatutoryData: builder.query<
      IPayrollStatutoryResponse,
      { period?: string; searchParams?: string } | void
    >({
      query: (params) => ({
        url: "/admin/payroll-statutory",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: [tagTypes.payroll],
    }),

    recalculatePayroll: builder.mutation<
      { success: boolean; message: string },
      { periodCode: string }
    >({
      query: (body) => ({
        url: "/admin/payroll-statutory/recalculate",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    approvePayrollRun: builder.mutation<
      { success: boolean; message: string },
      { periodCode: string; status: string }
    >({
      query: (body) => ({
        url: "/admin/payroll-statutory/approve-run",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    downloadBankAchBatch: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { periodCode: string; bankFormat: string }
    >({
      query: (body) => ({
        url: "/admin/payroll-statutory/ach-batch",
        method: "POST",
        body,
      }),
    }),

    adjustOfficerHours: builder.mutation<
      { success: boolean; message: string },
      { officerId: string; body: { overtimeHours: number; holidayHours: number; reason: string } }
    >({
      query: ({ officerId, body }) => ({
        url: `/admin/payroll-statutory/adjust-hours/${officerId}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    amendStatutoryParameters: builder.mutation<
      { success: boolean; message: string },
      {
        annualAllowance: number;
        standardRate: number;
        nisCeiling: number;
        legalJustification: string;
      }
    >({
      query: (body) => ({
        url: "/admin/payroll-statutory/tax-parameters",
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.payroll],
    }),

    exportTajSo01Pack: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { monthPeriod: string }
    >({
      query: (body) => ({
        url: "/admin/payroll-statutory/export-so01",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetPayrollStatutoryDataQuery,
  useRecalculatePayrollMutation,
  useApprovePayrollRunMutation,
  useDownloadBankAchBatchMutation,
  useAdjustOfficerHoursMutation,
  useAmendStatutoryParametersMutation,
  useExportTajSo01PackMutation,
} = payrollStatutoryApi;

