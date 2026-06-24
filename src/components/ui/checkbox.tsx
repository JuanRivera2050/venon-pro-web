"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function Checkbox({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type="checkbox"
      data-slot="checkbox"
      className={cn(
        "size-4 shrink-0 rounded border border-input accent-brand-primary focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2",
        className
      )}
      {...props}
    />
  );
}

export { Checkbox };
