"use client";

import { trackEvent, type TrackingEventName } from "@/lib/tracking";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: TrackingEventName;
  eventParams?: Record<string, string | number | boolean>;
  children: ReactNode;
}

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
