import type { ConversionEvent } from "@/lib/analytics";

export type CtaVariant =
  | "whatsapp"
  | "whatsappTransformation"
  | "whatsappTrial"
  | "demo"
  | "plans"
  | "orientation"
  | "howItWorks";

export type CtaTracking = {
  event: ConversionEvent;
  location?: string;
};
