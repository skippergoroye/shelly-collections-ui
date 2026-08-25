import { apiSlice } from "../../api/apiSlice";

export interface ApiCategory {
  _id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCategoryPayload {
  name: string;
}

export const adminCategoryApi = apiSlice
  .enhanceEndpoints({ addTagTypes: ["Category"] })
  .injectEndpoints({
    endpoints: (builder) => ({
      getAdminCategories: builder.query<ApiCategory[], void>({
        query: () => "/admin/settings/categories",
        providesTags: ["Category"],
      }),
      createCategory: builder.mutation<ApiCategory, CreateCategoryPayload>({
        query: (body) => ({
          url: "/admin/settings/categories",
          method: "POST",
          body,
        }),
        // getProductCategories in cartApi also provides "Category", so the
        // product form's dropdown and the storefront nav refetch from this.
        invalidatesTags: ["Category"],
      }),
      deleteCategory: builder.mutation<{ message: string }, string>({
        query: (id) => ({
          url: `/admin/settings/categories/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Category"],
      }),
    }),
    overrideExisting: false,
  });

export const {
  useGetAdminCategoriesQuery,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
} = adminCategoryApi;
