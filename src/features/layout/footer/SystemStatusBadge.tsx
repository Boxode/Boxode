"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_ENDPOINT = "https://status.boxode.org/status.json";
const STATUS_PAGE_URL = "https://status.boxode.org";
const POLL_INTERVAL_MS = 60_000;
const REQUEST_TIMEOUT_MS = 8_000;

type OverallStatus =
  | "operational"
  | "degraded_performance"
  | "partial_outage"
  | "major_outage"
  | "under_maintenance";

type BadgeStatus = OverallStatus | "unknown";

interface StatusApiResponse {
  overallStatus?: unknown;
}

interface StatusVisual {
  label: string;
  dotClass: string;
  pingClass: string;
  textClass: string;
  pulse: boolean;
}

const STATUS_VISUALS: Record<BadgeStatus, StatusVisual> = {
  operational: {
    label: "All systems normal",
    dotClass: "bg-[var(--ion)]",
    pingClass: "bg-[var(--ion)] opacity-55",
    textClass: "text-[var(--ion-bright)]",
    pulse: true,
  },
  degraded_performance: {
    label: "Degraded performance",
    dotClass: "bg-amber-400",
    pingClass: "bg-amber-400 opacity-75",
    textClass: "text-amber-200",
    pulse: true,
  },
  partial_outage: {
    label: "Partial outage",
    dotClass: "bg-orange-500",
    pingClass: "bg-orange-500 opacity-75",
    textClass: "text-orange-200",
    pulse: true,
  },
  major_outage: {
    label: "Major outage",
    dotClass: "bg-red-500",
    pingClass: "bg-red-500 opacity-80",
    textClass: "text-red-200",
    pulse: true,
  },
  under_maintenance: {
    label: "Under maintenance",
    dotClass: "bg-sky-400",
    pingClass: "bg-sky-400 opacity-75",
    textClass: "text-sky-200",
    pulse: true,
  },
  unknown: {
    label: "System status",
    dotClass: "bg-[var(--muted)]",
    pingClass: "",
    textClass: "text-[var(--muted-strong)]",
    pulse: false,
  },
};

function isKnownStatus(value: unknown): value is OverallStatus {
  return (
    value === "operational" ||
    value === "degraded_performance" ||
    value === "partial_outage" ||
    value === "major_outage" ||
    value === "under_maintenance"
  );
}

export function SystemStatusBadge() {
  const [status, setStatus] = useState<BadgeStatus>("unknown");

  useEffect(() => {
    let isMounted = true;
    let activeController: AbortController | null = null;

    const fetchStatus = async () => {
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;

      const timeoutId = window.setTimeout(() => {
        controller.abort();
      }, REQUEST_TIMEOUT_MS);

      try {
        const response = await fetch(STATUS_ENDPOINT, {
          method: "GET",
          cache: "no-store",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) {
          if (isMounted) setStatus("unknown");
          return;
        }

        const data = (await response.json()) as StatusApiResponse;
        if (!isMounted) return;

        if (isKnownStatus(data?.overallStatus)) {
          setStatus(data.overallStatus);
        } else {
          setStatus("unknown");
        }
      } catch {
        if (isMounted) {
          setStatus("unknown");
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    void fetchStatus();
    const intervalId = window.setInterval(() => {
      void fetchStatus();
    }, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
      activeController?.abort();
    };
  }, []);

  const visual = STATUS_VISUALS[status];

  return (
    <a
      href={STATUS_PAGE_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="View Boxode live system status"
      className={cn(
        "group inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[rgba(255,138,91,0.18)] bg-[#17131b]/75 px-3 py-1 font-mono text-[0.7rem] normal-case tracking-[0.02em] transition-colors duration-200 hover:border-[rgba(255,138,91,0.4)] hover:bg-[#232122]/90",
        visual.textClass
      )}
    >
      <span
        aria-hidden="true"
        className="relative flex h-2 w-2 shrink-0 items-center justify-center"
      >
        {visual.pulse && (
          <span
            className={cn(
              "status-beacon-ping absolute inline-flex h-full w-full rounded-full",
              visual.pingClass
            )}
          />
        )}
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", visual.dotClass)} />
      </span>
      <span>{visual.label}</span>
      <ArrowUpRight
        size={11}
        aria-hidden="true"
        className="opacity-55 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
      />
    </a>
  );
}
