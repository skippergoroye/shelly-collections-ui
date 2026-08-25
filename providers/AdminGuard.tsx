"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/app/store";
import { logout } from "@/redux/features/auth/authSlice";

function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof payload.exp === "number" && payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth?.token);
  const expired = !!token && isTokenExpired(token);

  useEffect(() => {
    if (!token || expired) {
      if (expired) dispatch(logout());
      router.replace("/admin/login");
    }
  }, [token, expired, router, dispatch]);

  if (!token || expired) return null;

  return <>{children}</>;
}
