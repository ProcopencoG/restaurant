import { baseApi } from "./baseApi";

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (userId = "") => ({
        url: "/OrderHeader",
        params: userId ? { userId } : {},
      }),
      providesTags: ["Order"],
      transformResponse: (response) => {
        if (response && response.result && Array.isArray(response.result)) {
          return response.result;
        }
        if (response && Array.isArray(response)) {
          return response;
        }
        return [];
      },
    }),

    getOrderById: builder.query({
      query: (id) => `/OrderHeader/${id}`,
      providesTags: (result, error, { id }) => [{ type: "Order", id }],
      transformResponse: (response) => {
        if (response && response.result) {
          return response.result;
        }
        return response;
      },
    }),

    createOrder: builder.mutation({
      query: (formData) => ({
        url: "/OrderHeader",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Order"],
    }),

    updateOrder: builder.mutation({
      query: ({ id, orderData }) => ({
        url: `/OrderHeader/${id}`,
        method: "PUT",
        body: orderData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Order", id }],
    }),

    updateOrderDetails: builder.mutation({
      query: ({ id, rating }) => ({
        url: `/OrderDetails/${id}`,
        method: "PUT",
        body: {
          id: id,
          rating: rating,
        },
      }),
      invalidatesTags: ["Order", "MenuItem"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
  useUpdateOrderMutation,
  useUpdateOrderDetailsMutation,
} = ordersApi;
