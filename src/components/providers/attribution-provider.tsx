"use client";

import { useEffect } from "react";
import { captureAttributionFromUrl } from "@/lib/attribution";

export function AttributionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    captureAttributionFromUrl();
  }, []);

  return <>{children}</>;
}
