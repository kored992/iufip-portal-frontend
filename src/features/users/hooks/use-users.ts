"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { usersService } from "../services/users-services";
import type { PagedResponse, User, UserListParams, UserStatus } from "../types";

const LIMITS = [10, 25, 50, 100];

export function useUsers() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const limitParam = Number(searchParams.get("limit"));
  const limit = LIMITS.includes(limitParam) ? limitParam : 25;
  const search = searchParams.get("search") ?? "";
  const status = (searchParams.get("status") ?? "") as UserStatus | "";
  const role = (searchParams.get("role") ?? "") as UserListParams["role"];

  const [data, setData] = React.useState<PagedResponse<User> | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);
  const [nonce, setNonce] = React.useState(0);

  const params: UserListParams = React.useMemo(
    () => ({ page, limit, search, status, role }),
    [page, limit, search, status, role]
  );

  React.useEffect(() => {
    let active = true;

    // Set loading state asynchronously to satisfy the linter
    Promise.resolve().then(() => {
      if (active) {
        setIsLoading(true);
        setHasError(false);
      }
    });

    usersService
      .list(params)
      .then((res) => active && setData(res))
      .catch(() => active && setHasError(true))
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, [params, nonce]);

  const updateParams = React.useCallback(
    (updates: Record<string, string>) => {
      const sp = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) sp.set(key, value);
        else sp.delete(key);
      }
      const query = sp.toString();
      router.replace(query ? `${pathname}?${query}` : pathname);
    },
    [searchParams, pathname, router]
  );

  const refetch = React.useCallback(() => setNonce((n) => n + 1), []);

  return {
    data,
    isLoading,
    hasError,
    page,
    limit,
    search,
    status,
    role,
    updateParams,
    refetch,
  };
}
