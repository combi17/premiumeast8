"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Quiet route-change transition wrapper.
 * Snaps instantaneously to the top of every new page (zero scroll animation)
 * and applies a clean 180ms opacity fade on client-side navigation.
 */
export function RouteTransition({ children, header, footer }: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  const hasNavigatedRef = useRef(false);
  const prevPathRef = useRef(pathname);

  if (prevPathRef.current !== pathname) {
    hasNavigatedRef.current = true;
    prevPathRef.current = pathname;
  }

  useIsomorphicLayoutEffect(() => {
    if (hasNavigatedRef.current) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      const raf = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [pathname]);

  const showPublicNavigation = !pathname.startsWith("/admin");

  return (
    <>
      {showPublicNavigation && header}
      <div
        key={pathname}
        className={`flex flex-1 flex-col ${
          hasNavigatedRef.current ? "animate-route-enter" : ""
        }`}
      >
        {children}
      </div>
      {showPublicNavigation && footer}
    </>
  );
}
