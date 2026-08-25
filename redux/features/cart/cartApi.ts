import { apiSlice } from "../api/apiSlice";

export interface PublicApiProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  sizes: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export const cartApi = apiSlice
  .enhanceEndpoints({ addTagTypes: ["Product", "Category"] })
  .injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<PublicApiProduct[], string | undefined>({
      query: (category) => (category ? `/products?category=${encodeURIComponent(category)}` : "/products"),
      providesTags: ["Product"],
    }),
    getProductById: builder.query<PublicApiProduct, string>({
      query: (id) => `/products/${id}`,
      providesTags: ["Product"],
    }),
    getProductCategories: builder.query<string[], void>({
      query: () => "/products/categories",
      // Tagged so adding/removing a category under Settings refreshes every
      // category dropdown and the storefront nav without a reload.
      providesTags: ["Category"],
    }),
  }),
   overrideExisting: false
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetProductCategoriesQuery,
} = cartApi;
