import {
  IGetCommunityInvoicesResponse,
  IGetVerifiedHoursResponse,
  IGetRateCardsResponse,
  IGenerateInvoicePayload,
  IAmendRatesPayload,
  ICommunityInvoiceItem,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

export interface IGetInvoicesArgs {
  page?: number;
  limit?: number;
  searchTerm?: string;
  cycle?: string;
  status?: string;
}

const contractsInvoicingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInvoices: builder.query<IGetCommunityInvoicesResponse, IGetInvoicesArgs | void>({
      query: (params) => ({
        url: "/admin/contracts-invoicing/invoices",
        method: "GET",
        params: {
          page: params?.page,
          limit: params?.limit,
          searchParams: params?.searchTerm,
          cycle: params?.cycle,
          status: params?.status,
        },
      }),
      providesTags: [tagTypes.contractsInvoicing],
    }),

    getInvoiceById: builder.query<{ success: boolean; data: ICommunityInvoiceItem }, string>({
      query: (id) => ({
        url: `/admin/contracts-invoicing/invoices/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.contractsInvoicing],
    }),

    generateInvoice: builder.mutation<
      { success: boolean; message: string },
      { body: IGenerateInvoicePayload }
    >({
      query: (req) => ({
        url: "/admin/contracts-invoicing/invoices",
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.contractsInvoicing],
    }),

    getVerifiedHours: builder.query<IGetVerifiedHoursResponse, void>({
      query: () => ({
        url: "/admin/contracts-invoicing/verified-hours",
        method: "GET",
      }),
      providesTags: [tagTypes.contractsInvoicing],
    }),

    getRateCards: builder.query<IGetRateCardsResponse, void>({
      query: () => ({
        url: "/admin/contracts-invoicing/rate-cards",
        method: "GET",
      }),
      providesTags: [tagTypes.contractsInvoicing],
    }),

    amendRateCards: builder.mutation<
      { success: boolean; message: string },
      { body: IAmendRatesPayload }
    >({
      query: (req) => ({
        url: "/admin/contracts-invoicing/rate-cards",
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.contractsInvoicing],
    }),

    exportStatements: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      void
    >({
      query: () => ({
        url: "/admin/contracts-invoicing/statements/export",
        method: "POST",
      }),
    }),

    downloadInvoicePdf: builder.mutation<
      { success: boolean; message: string; downloadUrl?: string },
      { invoiceId: string }
    >({
      query: ({ invoiceId }) => ({
        url: `/admin/contracts-invoicing/invoices/${invoiceId}/pdf`,
        method: "POST",
      }),
    }),
  }),
});

export const {
  useGetInvoicesQuery,
  useGetInvoiceByIdQuery,
  useGenerateInvoiceMutation,
  useGetVerifiedHoursQuery,
  useGetRateCardsQuery,
  useAmendRateCardsMutation,
  useExportStatementsMutation,
  useDownloadInvoicePdfMutation,
} = contractsInvoicingApi;

export default contractsInvoicingApi;
