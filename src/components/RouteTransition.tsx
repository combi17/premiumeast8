"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Quiet route-change transition wrapper.
 * Skips animation on initial SSR/hydration paint so first load is instantaneous,
 * then applies a minimal 240ms opacity + 5px settle whenever navigating between pages.
 */
export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hasNavigatedRef = useRef(false);
  const prevPathRef = useRef(pathname);

  if (prevPathRef.current !== pathname) {
    hasNavigatedRef.current = true;
    prevPathRef.current = pathname;
  }

  useEffect(() => {
    prevPathRef.current = pathname;
  }, [pathname]);

  return (
    <div
      key={pathname}
      className={`flex flex-1 flex-col ${
        hasNavigatedRef.current ? "animate-route-enter" : ""
      }`}
    >
      {children}
    </div>
  );
}
