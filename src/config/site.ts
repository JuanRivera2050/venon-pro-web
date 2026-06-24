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

  /** PENDIENTE: URL externa de demostración, si aplica. Vacío usa ancla interna */
  demoUrl: "#solicitar-demo",

  /** PENDIENTE: número WhatsApp con código de país, sin + ni espacios */
  whatsappNumber: "PENDIENTE",

  /** PENDIENTE: URL completa de WhatsApp */
  whatsappUrl: "https://wa.me/PENDIENTE",

  /** PENDIENTE: correo de contacto del canal */
  contactEmail: "contacto@ventanasprolatam.com",

  /** PENDIENTE: sitio oficial del producto */
  nuveraWebsiteUrl: "https://nuverapro.com",

  /**
   * Identificador del canal para atribución.
   * TODO: Reemplazar por el identificador oficial de afiliado o distribuidor
   * entregado por NuveraPRO cuando esté disponible.
   */
  channelParam: "ventanasprolatam",

  /** PENDIENTE: endpoint externo del formulario. Vacío = fallback a WhatsApp */
  formEndpoint: "" as string,

  trialDays: 15,

  commercialNotice:
    "Ventanas Pro LATAM opera como canal de difusión y acompañamiento comercial. La contratación, facturación, implementación, capacitación y soporte del software son realizados por NuveraPRO conforme a sus condiciones comerciales vigentes.",

  seo: {
    title:
      "Software para fabricantes de ventanas PVC y aluminio | Ventanas Pro LATAM",
    description:
      "Cotiza ventanas en minutos con NuveraPRO. Software online para fabricantes: cotizaciones profesionales, listado de materiales, resumen de vidrios y pautas de corte. Canal de acompañamiento para Latinoamérica.",
    keywords: [
      "software para fabricantes de ventanas",
      "cotizador de ventanas PVC",
      "cotizador de ventanas de aluminio",
      "software para fábricas de ventanas",
      "programa para cotizar ventanas",
      "listado de materiales para ventanas",
      "pautas de corte PVC aluminio",
      "software ventanas Latinoamérica",
    ],
    ogImage: "/images/og-cover-PENDIENTE.jpg",
  },
} as const;

export type SiteConfig = typeof siteConfig;
