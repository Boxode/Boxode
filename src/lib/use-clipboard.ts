"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Safe clipboard helper with automatic reset timer cleanup.
 */
export function useClipboard(resetMs = 1800) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const copy = useCallback(
    async (text: string, key = "default") => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedKey(key);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopiedKey(null), resetMs);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    },
    [resetMs]
  );

  return { copiedKey, copy };
}
