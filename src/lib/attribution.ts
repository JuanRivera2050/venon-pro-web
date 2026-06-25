import { siteConfig } from "@/config/site";

const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
] as const;

const STORAGE_KEY = "vpl_attribution";

export type UtmParams = Partial<Record<(typeof UTM_PARAMS)[number], string>>;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function captureAttributionFromUrl(): void {
  if (!isBrowser()) return;

  const params = new URLSearchParams(window.location.search);
  const stored = getStoredAttribution();
  const updated: UtmParams = { ...stored };
  let changed = false;

  for (const key of UTM_PARAMS) {
    const value = params.get(key);
    if (value) {
      updated[key] = value;
      changed = true;
    }
  }

  if (changed) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }
}

export function getStoredAttribution(): UtmParams {
  if (!isBrowser()) return {};

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as UtmParams;
  } catch {
    return {};
  }
}

function buildAttributionRef(): string {
  const attribution = getStoredAttribution();
  const parts = [`canal=${siteConfig.channelParam}`];
  for (const key of UTM_PARAMS) {
    const value = attribution[key];
    if (value) parts.push(`${key}=${value}`);
  }
  return parts.join(" | ");
}

export function buildAttributedUrl(baseUrl: string): string {
  if (!baseUrl || baseUrl.includes("PENDIENTE")) {
    return "#enlaces-pendientes";
  }

  try {
    const url = new URL(baseUrl);
    const attribution = getStoredAttribution();

    for (const [key, value] of Object.entries(attribution)) {
      if (value) url.searchParams.set(key, value);
    }

    url.searchParams.set("canal", siteConfig.channelParam);

    return url.toString();
  } catch {
    return baseUrl;
  }
}

/** @deprecated Usar buildAttributedUrl */
export const buildNuveraUrl = buildAttributedUrl;

export function buildPlatformUrl(): string {
  return buildAttributedUrl(siteConfig.platformUrl);
}

/**
 * Construye enlace wa.me con mensaje y referencia de atribución (sin datos personales).
 */
export function buildWhatsAppUrl(message: string): string {
  const lines = [message.trim(), "", `Ref: ${buildAttributionRef()}`];
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
