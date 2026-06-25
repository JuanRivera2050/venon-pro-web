"use client";

import { Lock } from "lucide-react";
import { links } from "@/lib/links";
import { trackEvent } from "@/lib/analytics";

export function WebmailInternalLink() {
  return (
    <a
      href={links.webmail}
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label="Abrir Webmail interno de VENON PRO"
      onClick={() => trackEvent("webmail_internal_click", { location: "footer" })}
      className="group inline-flex items-center gap-1.5 text-xs text-white/35 transition-colors hover:text-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-sm"
    >
      <Lock className="size-3 opacity-60 group-hover:opacity-90" aria-hidden />
      Webmail interno
    </a>
  );
}
