import { siteConfig } from "@/config/site";
import { buildPlatformUrl, buildWhatsAppUrl } from "./attribution";

export const links = {
  /** Registro / alta — misma aplicación que acceso clientes */
  signup: () => buildPlatformUrl(),
  /** Acceso a la plataforma para clientes existentes */
  platform: () => buildPlatformUrl(),
  /** @deprecated Usar platform() */
  login: () => buildPlatformUrl(),
  demo: "#contacto",
  whatsapp: () => buildWhatsAppUrl(siteConfig.whatsappMessages.default),
  whatsappHero: () => buildWhatsAppUrl(siteConfig.whatsappMessages.hero),
  whatsappTransformation: () =>
    buildWhatsAppUrl(siteConfig.whatsappMessages.transformation),
  whatsappTrial: () => buildWhatsAppUrl(siteConfig.whatsappMessages.trial),
  whatsappDemo: () => buildWhatsAppUrl(siteConfig.whatsappMessages.demo),
  whatsappFaq: () => buildWhatsAppUrl(siteConfig.whatsappMessages.faq),
  whatsappPlans: () => buildWhatsAppUrl(siteConfig.whatsappMessages.plans),
  whatsappPvc: () => buildWhatsAppUrl(siteConfig.whatsappMessages.pvc),
  whatsappAluminio: () => buildWhatsAppUrl(siteConfig.whatsappMessages.aluminio),
  whatsappProfile: (id: "taller" | "crecimiento" | "consolidado") =>
    buildWhatsAppUrl(siteConfig.whatsappMessages[id]),
  email: `mailto:${siteConfig.contactEmail}`,
  salesEmail: `mailto:${siteConfig.salesEmail}`,
  webmail: siteConfig.webmailUrl,
  nuveraWebsite: siteConfig.nuveraWebsiteUrl,
  privacy: "/privacy/",
  terms: "/terms/",
} as const;

export const ctaLabels = {
  whatsappPrimary: "Hablar con un asesor por WhatsApp",
  whatsappHero: "Evaluar VENON PRO por WhatsApp",
  whatsappShort: "Hablar por WhatsApp",
  whatsappHeader: "Hablar por WhatsApp",
  whatsappFloating: "¿Hablamos?",
  demo: "Solicitar demostración",
  demoShort: "Ver demostración",
  trial: `Solicitar prueba de ${siteConfig.trialDays} días`,
  trialAccess: "Solicitar acceso a la prueba",
  plans: "Conocer planes disponibles",
  orientation: "Solicitar orientación",
  howItWorks: "Ver cómo funciona",
  evaluate: "Evaluar VENON PRO para mi empresa",
  transformation: "Quiero ver este proceso aplicado a mi empresa",
  advisorLatam: "Hablar con un asesor LATAM",
  platformAccess: "Acceso clientes",
  platformNuvera: "Acceso clientes",
  platformEnter: "Ingresar a VENON PRO",
  platformGo: "Ir a la plataforma",
  platformExisting: "Ya soy cliente",
  platformSignIn: "Iniciar sesión",
} as const;
