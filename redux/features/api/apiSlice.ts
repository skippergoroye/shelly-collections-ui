import { RootState } from "@/redux/app/store";
import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { logout } from "../auth/authSlice";
import { getRuntimeBaseUrl } from "@/lib/runtime-env";

const baseQueryWithReauth: BaseQueryFn<FetchArgs | string, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions
) => {
  // Built fresh per request (not hoisted to module scope) so it always picks up
  // the current window.__ENV__.BASE_URL rather than whatever was set the moment
  // this module was first evaluated — see components/common/RuntimeEnv.tsx.
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: getRuntimeBaseUrl(),
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth?.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  });

  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    api.dispatch(logout());
    if (typeof window !== "undefined") {
      window.location.href = "/admin/login";
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [],
  endpoints: () => ({}),
});
