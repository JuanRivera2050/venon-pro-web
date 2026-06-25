/**
 * Punto de extensión para analítica de conversión.
 * No falla si no existe un proveedor configurado.
 */

export type ConversionEvent =
  | "whatsapp_header_click"
  | "whatsapp_hero_click"
  | "whatsapp_floating_click"
  | "whatsapp_mobile_bar_click"
  | "whatsapp_section_click"
  | "whatsapp_transformation_click"
  | "whatsapp_faq_click"
  | "demo_request_click"
  | "trial_request_click"
  | "plans_click"
  | "form_started"
  | "form_completed"
  | "external_nuvera_click"
  | "platform_access_click"
  | "contact_form_started"
  | "contact_email_submit"
  | "contact_email_success"
  | "contact_email_error"
  | "contact_whatsapp_click"
  | "webmail_internal_click";

type EventProperties = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: ConversionEvent,
  properties?: EventProperties
): void {
  if (typeof window === "undefined") return;

  try {
    const payload = { event: eventName, ...properties };

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, properties);
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(payload);
    }

    if (process.env.NODE_ENV === "development") {
      console.debug("[analytics]", eventName, properties ?? {});
    }
  } catch {
    // Nunca bloquear la interacción del usuario
  }
}
