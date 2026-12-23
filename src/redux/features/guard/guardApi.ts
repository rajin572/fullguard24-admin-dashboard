import { IGetGuardsArgs, IGetGuardsResponse } from "@/types";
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
  }),
});

export const { useGetGuardsQuery } = guardApi;

export default guardApi;
