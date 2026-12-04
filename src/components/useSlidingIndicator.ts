"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface IndicatorRect {
  left: number;
  width: number;
  visible: boolean;
}

/**
 * Measures the active tab/nav trigger inside a container so a single 2px
 * architectural hairline glides cleanly across tabs using GPU transforms.
 */
export function useSlidingIndicator(activeKey: string | null) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());
  const hasMeasuredOnce = useRef(false);
  const [rect, setRect] = useState<IndicatorRect>({
    left: 0,
    width: 0,
    visible: false,
  });
  const [animate, setAnimate] = useState(false);

  const registerItem = useCallback((key: string) => {
    return (el: HTMLElement | null) => {
      if (el) {
        itemRefs.current.set(key, el);
      } else {
        itemRefs.current.delete(key);
      }
    };
  }, []);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container || !activeKey) {
      setRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const activeEl = itemRefs.current.get(activeKey);
    if (!activeEl) {
      setRect((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const containerBounds = container.getBoundingClientRect();
    const itemBounds = activeEl.getBoundingClientRect();
    const nextLeft = itemBounds.left - containerBounds.left + container.scrollLeft;
    const nextWidth = itemBounds.width;

    setRect({ left: nextLeft, width: nextWidth, visible: true });

    if (hasMeasuredOnce.current) {
      setAnimate(true);
    } else {
      hasMeasuredOnce.current = true;
    }
  }, [activeKey]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return { containerRef, registerItem, rect, animate };
}
