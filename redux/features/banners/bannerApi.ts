import { apiSlice } from "../api/apiSlice";

export interface PublicApiBanner {
  _id: string;
  message: string;
  author?: string;
  isActive: boolean;
  order: number;
}

export const bannerApi = apiSlice
  .enhanceEndpoints({ addTagTypes: ["Banner"] })
  .injectEndpoints({
    endpoints: (builder) => ({
      getBanners: builder.query<PublicApiBanner[], void>({
        query: () => "/banners",
        providesTags: ["Banner"],
      }),
    }),
    overrideExisting: false,
  });

export const { useGetBannersQuery } = bannerApi;
