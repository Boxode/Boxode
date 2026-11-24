"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Lightweight IntersectionObserver hook used to pause WebGL / rAF animations
 * automatically whenever a section scrolls out of the viewport.
 */
export function useInView(
  ref: RefObject<Element | null>,
  rootMargin = "120px"
): boolean {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return inView;
}
