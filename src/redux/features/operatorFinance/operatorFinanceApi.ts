import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";
import { IOperatorFinanceResponse, IOperatingExpenseEntry } from "@/types";

export const operatorFinanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOperatorFinanceData: builder.query<
      IOperatorFinanceResponse,
      { period?: string } | void
    >({
      query: (params) => ({
        url: "/admin/operator-finance",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: [tagTypes.finance],
    }),

    recordOperatingExpense: builder.mutation<
      { success: boolean; message: string; data?: IOperatingExpenseEntry },
      IOperatingExpenseEntry
    >({
      query: (body) => ({
        url: "/admin/operator-finance/expenses",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.finance],
    }),

    exportFinancialStatements: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { period: string; scope: string; format: "EXCEL" | "PDF" | "CSV" }
    >({
      query: (body) => ({
        url: "/admin/operator-finance/export",
        method: "POST",
        body,
      }),
    }),

    deleteOperatingExpense: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/admin/operator-finance/expenses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.finance],
    }),
  }),
});

export const {
  useGetOperatorFinanceDataQuery,
  useRecordOperatingExpenseMutation,
  useExportFinancialStatementsMutation,
  useDeleteOperatingExpenseMutation,
} = operatorFinanceApi;

