"use client";

import type { ReactNode } from "react";
import { currentSourcePage, trackEvent } from "@/lib/analytics";

/**
 * Plain <a> for tel:, mailto: and wa.me links that pushes a conversion event
 * (click_to_call, click_to_email, whatsapp_click) to the GTM dataLayer.
 * Lets server components such as the footer keep tracked contact links.
 */
export function TrackedContactLink({
  href,
  event,
  location,
  className,
  children,
  ...rest
}: {
  href: string;
  event: "click_to_call" | "click_to_email" | "whatsapp_click";
  location: string;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() =>
        trackEvent(event, {
          source_page: currentSourcePage(),
          cta_location: location,
        })
      }
      {...rest}
    >
      {children}
    </a>
  );
}
