import { siteConfig } from "@/config/site";
import { buildNuveraUrl } from "./attribution";

export const links = {
  signup: () => buildNuveraUrl(siteConfig.nuveraSignupUrl),
  login: () => buildNuveraUrl(siteConfig.nuveraLoginUrl),
  demo: siteConfig.demoUrl.startsWith("#")
    ? siteConfig.demoUrl
    : siteConfig.demoUrl,
  whatsapp: siteConfig.whatsappUrl,
  email: `mailto:${siteConfig.contactEmail}`,
  nuveraWebsite: siteConfig.nuveraWebsiteUrl,
  privacy: "/privacy/",
  terms: "/terms/",
} as const;

export const ctaLabels = {
  trial: `Probar ${siteConfig.productName} por ${siteConfig.trialDays} días`,
  trialShort: "Prueba gratis",
  trialHero: `Probar ${siteConfig.trialDays} días gratis`,
  demo: "Solicitar una demostración",
  advisor: "Hablar con un asesor LATAM",
  plans: "Conocer planes disponibles",
  orientation: "Solicitar orientación",
  howItWorks: "Ver cómo funciona",
  startTrial: "Comenzar prueba",
} as const;
