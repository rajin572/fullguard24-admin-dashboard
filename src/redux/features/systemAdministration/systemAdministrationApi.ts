import {
  IGetOperatorAccountsResponse,
  IGetOperatorAccountsArgs,
  IGetTaxYearParametersResponse,
  IInviteOperatorPayload,
  IAmendTaxThresholdPayload,
} from "@/types";
import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const systemAdministrationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOperatorAccounts: builder.query<
      IGetOperatorAccountsResponse,
      IGetOperatorAccountsArgs | void
    >({
      query: (params) => ({
        url: "/admin/system-administration/operators",
        method: "GET",
        params: params || {},
      }),
      providesTags: [tagTypes.systemAdministration],
    }),

    inviteOperator: builder.mutation<
      { success: boolean; message: string },
      { body: IInviteOperatorPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/system-administration/operators/invite",
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.systemAdministration],
    }),

    getTaxYearParameters: builder.query<
      IGetTaxYearParametersResponse,
      { year?: number } | void
    >({
      query: (params) => ({
        url: "/admin/system-administration/tax-parameters",
        method: "GET",
        params: params || {},
      }),
      providesTags: [tagTypes.systemAdministration],
    }),

    amendTaxThreshold: builder.mutation<
      { success: boolean; message: string },
      { body: IAmendTaxThresholdPayload }
    >({
      query: ({ body }) => ({
        url: "/admin/system-administration/tax-parameters/threshold",
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.systemAdministration],
    }),

    deleteOperatorAccount: builder.mutation<
      { success: boolean; message: string },
      { id: string }
    >({
      query: ({ id }) => ({
        url: `/admin/system-administration/operators/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypes.systemAdministration],
    }),
  }),
});

export const {
  useGetOperatorAccountsQuery,
  useInviteOperatorMutation,
  useGetTaxYearParametersQuery,
  useAmendTaxThresholdMutation,
  useDeleteOperatorAccountMutation,
} = systemAdministrationApi;

export default systemAdministrationApi;

