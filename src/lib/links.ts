import { siteConfig } from "@/config/site";
import { buildNuveraUrl, buildWhatsAppUrl } from "./attribution";

export const links = {
  signup: () => buildNuveraUrl(siteConfig.nuveraSignupUrl),
  login: () => buildNuveraUrl(siteConfig.nuveraLoginUrl),
  demo: siteConfig.demoUrl,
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
  nuveraWebsite: siteConfig.nuveraWebsiteUrl,
  privacy: "/privacy/",
  terms: "/terms/",
} as const;

export const ctaLabels = {
  whatsappPrimary: "Hablar con un asesor por WhatsApp",
  whatsappHero: "Evaluar NuveraPRO por WhatsApp",
  whatsappShort: "Hablar por WhatsApp",
  whatsappHeader: "Hablar por WhatsApp",
  whatsappFloating: "¿Hablamos?",
  demo: "Solicitar una demostración",
  demoShort: "Ver demostración",
  trial: `Solicitar prueba de ${siteConfig.trialDays} días`,
  trialAccess: "Solicitar acceso a la prueba",
  plans: "Conocer planes disponibles",
  orientation: "Solicitar orientación",
  howItWorks: "Ver cómo funciona",
  evaluate: "Evaluar NuveraPRO para mi empresa",
  transformation: "Quiero ver este proceso aplicado a mi empresa",
  advisorLatam: "Hablar con un asesor LATAM",
} as const;
