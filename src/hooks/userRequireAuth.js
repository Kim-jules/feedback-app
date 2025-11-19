"use client";

import { useAuth } from "./useAuth";
import { useEffect } from "react";
import { useRouter } from "next/router";

export function useRequireAuth(redirectTo = "/auth/login") {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push(redirectTo);
    }
  }, [isAuthenticated, loading, router, redirectTo]);

  return { isAuthenticated, loading };
}
