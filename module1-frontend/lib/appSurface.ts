"use client";

import { usePathname } from "next/navigation";

export type AppSurface = "student" | "instructor";

export function getAppSurface(pathname?: string): AppSurface {
  if (pathname === "/instructor" || pathname?.startsWith("/instructor/")) {
    return "instructor";
  }
  return process.env.NEXT_PUBLIC_APP_SURFACE === "instructor"
    ? "instructor"
    : "student";
}

export function useAppSurface(): AppSurface {
  return getAppSurface(usePathname());
}

export function browserAppSurface(): AppSurface {
  return getAppSurface(
    typeof window === "undefined" ? undefined : window.location.pathname,
  );
}
