import { apiSlice } from "../api/apiSlice";

export interface CheckoutItem {
  productId: string;
  quantity: number;
  size: string;
}

export interface CheckoutCustomer {
  firstName: string;
  lastName: string;
  email: string;
  whatsappNumber: string;
  mobileNumber: string;
  streetAddress: string;
  city: string;
  state: string;
}

export interface CheckoutRequest {
  items: CheckoutItem[];
  customer: CheckoutCustomer;
  promoCode?: string;
}

export interface CheckoutResponse {
  checkoutUrl: string;
  reference: string;
  orderId: string;
}

export interface VerifyOrderResponse {
  _id: string;
  reference: string;
  status: string;
  customer: CheckoutCustomer;
  items: { productId: string; quantity: number; size: string; price: number }[];
  subtotal: number;
  vat: number;
  total: number;
  createdAt: string;
}

export const orderApi = apiSlice
  .enhanceEndpoints({ addTagTypes: ["Orders"] })
  .injectEndpoints({
  endpoints: (builder) => ({
    checkout: builder.mutation<CheckoutResponse, CheckoutRequest>({
      query: (body) => ({
        url: "/orders/checkout",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Orders"],
    }),
    verifyPayment: builder.query<VerifyOrderResponse, string>({
      query: (reference) => `/orders/verify/${reference}`,
    }),
   
  }),
   overrideExisting: false
});

export const { useCheckoutMutation, useVerifyPaymentQuery } = orderApi;
