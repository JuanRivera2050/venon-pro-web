/**
 * Configuración central del canal comercial.
 * Modifica aquí URLs, contacto y textos legales sin tocar componentes.
 */

export const siteConfig = {
  channelName: "Ventanas Pro LATAM",
  tagline:
    "Tecnología para cotizar y fabricar ventanas con mayor precisión.",
  productName: "NuveraPRO",

  /** URL canónica del sitio — PENDIENTE: confirmar dominio definitivo */
  canonicalUrl: "https://ventanasprolatam.com",

  /** PENDIENTE: URL oficial de registro en NuveraPRO */
  nuveraSignupUrl: "https://nuverapro.com/registro-PENDIENTE",

  /** PENDIENTE: URL de acceso para clientes existentes */
  nuveraLoginUrl: "https://nuverapro.com/login-PENDIENTE",

  /** Ancla interna al formulario de demostración */
  demoUrl: "#solicitar-demo",

  /** Número WhatsApp para enlace wa.me (sin + ni espacios) */
  whatsappNumber: "56954232028",

  /** Número visible en la interfaz */
  whatsappDisplay: "+56 9 5423 2028",

  /** Mensaje inicial por defecto */
  whatsappMessage:
    "Hola Juan, quiero conocer NuveraPRO para mi empresa de ventanas.",

  /** URL base de WhatsApp con mensaje por defecto codificado */
  whatsappUrl:
    "https://wa.me/56954232028?text=Hola%20Juan%2C%20quiero%20conocer%20NuveraPRO%20para%20mi%20empresa%20de%20ventanas.",

  /** Mensajes contextuales para distintos puntos de conversión */
  whatsappMessages: {
    default:
      "Hola Juan, quiero conocer NuveraPRO para mi empresa de ventanas.",
    hero: "Hola Juan, quiero conocer NuveraPRO para mi empresa de ventanas.",
    transformation:
      "Hola Juan, quiero ver este proceso aplicado a mi empresa de ventanas.",
    trial: "Hola Juan, quiero solicitar la prueba de 15 días de NuveraPRO.",
    demo: "Hola Juan, quiero solicitar una demostración de NuveraPRO.",
    faq: "Hola Juan, tengo una consulta sobre NuveraPRO para mi empresa de ventanas.",
    plans:
      "Hola Juan, quiero conocer los planes disponibles de NuveraPRO para mi empresa.",
    pvc: "Hola Juan, quiero evaluar NuveraPRO para cotizar ventanas de PVC.",
    aluminio:
      "Hola Juan, quiero evaluar NuveraPRO para cotizar ventanas de aluminio.",
    taller: "Hola Juan, tengo un taller pequeño y quiero conocer NuveraPRO.",
    crecimiento:
      "Hola Juan, tengo una empresa en crecimiento y quiero conocer NuveraPRO.",
    consolidado:
      "Hola Juan, soy un fabricante consolidado y quiero conocer NuveraPRO.",
  },

  contactEmail: "contacto@ventanasprolatam.com",

  nuveraWebsiteUrl: "https://nuverapro.com",

  channelParam: "ventanasprolatam",

  /** Vacío = el formulario redirige a WhatsApp */
  formEndpoint: "" as string,

  trialDays: 15,

  commercialNotice:
    "Ventanas Pro LATAM opera como canal de difusión y acompañamiento comercial. La contratación, facturación, implementación, capacitación y soporte del software son realizados por NuveraPRO conforme a sus condiciones comerciales vigentes.",

  seo: {
    title:
      "Software para cotizar ventanas PVC y aluminio | Ventanas Pro LATAM",
    description:
      "Cotiza ventanas en minutos con NuveraPRO. Software online para fabricantes: cotizaciones profesionales, listado de materiales, resumen de vidrios y pautas de corte. Canal de acompañamiento para Latinoamérica.",
    keywords: [
      "software para cotizar ventanas",
      "cotizador para ventanas PVC",
      "cotizador para ventanas de aluminio",
      "software para fabricantes de ventanas",
      "programa para calcular materiales de ventanas",
      "listado de materiales para ventanas",
      "pautas de corte PVC aluminio",
      "software ventanas Latinoamérica",
    ],
    ogImage: "/images/og-cover-PENDIENTE.jpg",
  },
} as const;

export type SiteConfig = typeof siteConfig;
