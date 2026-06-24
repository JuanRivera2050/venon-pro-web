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

/**
 * Lee parámetros UTM de la URL actual y los persiste en sessionStorage.
 * No almacena ni transmite datos personales.
 */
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

/**
 * Construye URL hacia NuveraPRO con UTM almacenados y parámetro de canal.
 *
 * TODO: Reemplazar `canal` por el identificador oficial de afiliado o
 * distribuidor entregado por NuveraPRO cuando esté disponible.
 */
export function buildNuveraUrl(baseUrl: string): string {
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

export function buildWhatsAppUrl(
  baseUrl: string,
  message: string
): string {
  if (!baseUrl || baseUrl.includes("PENDIENTE")) {
    return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent("Consulta Ventanas Pro LATAM")}&body=${encodeURIComponent(message)}`;
  }

  const url = new URL(baseUrl);
  url.searchParams.set("text", message);
  return url.toString();
}
