/**
 * Configuración central de VENON PRO.
 * Modifica aquí URLs, contacto y textos legales sin tocar componentes.
 */

export const siteConfig = {
  brandName: "VENON PRO",
  brandDomain: "www.venon.pro",
  channelName: "VENON PRO",
  tagline: "Software de cotización de ventanas.",
  productName: "VENON PRO",

  canonicalUrl: "https://www.venon.pro",

  platformUrl: "https://app.venon.pro",

  /** Imagen principal del hero */
  heroImage: "/images/hero-venon-pvc.png",

  /** Logos oficiales de marca (misma proporción 1536×1024) */
  logos: {
    /** Logo blanco — usar sobre fondos oscuros o negros */
    lightOnDark: "/images/logo-venon.prow.png",
    /** Logo negro — usar sobre fondos claros o blancos */
    darkOnLight: "/images/logo-venon-probk.png",
  },
  logoWidth: 1536,
  logoHeight: 1024,

  demoUrl: "#contacto",

  whatsappNumber: "56954232028",

  whatsappDisplay: "+56 9 5423 2028",

  whatsappMessage:
    "Hola, quiero conocer VENON PRO para cotizar ventanas en mi empresa.",

  whatsappUrl:
    "https://wa.me/56954232028?text=Hola%2C%20quiero%20conocer%20VENON%20PRO%20para%20cotizar%20ventanas%20en%20mi%20empresa.",

  whatsappMessages: {
    default:
      "Hola, quiero conocer VENON PRO para cotizar ventanas en mi empresa.",
    hero: "Hola, quiero conocer VENON PRO para cotizar ventanas en mi empresa.",
    transformation:
      "Hola, quiero ver cómo VENON PRO puede acelerar las cotizaciones en mi taller.",
    trial: "Hola, quiero solicitar acceso de prueba a VENON PRO.",
    demo: "Hola, quiero solicitar una demostración de VENON PRO.",
    faq: "Hola, tengo una consulta sobre VENON PRO.",
    plans: "Hola, quiero conocer los planes de VENON PRO.",
    pvc: "Hola, quiero evaluar VENON PRO para ventanas de PVC.",
    aluminio: "Hola, quiero evaluar VENON PRO para ventanas de aluminio.",
    taller: "Hola, tengo un taller pequeño y quiero conocer VENON PRO.",
    crecimiento:
      "Hola, tengo una empresa mediana y quiero conocer VENON PRO.",
    consolidado:
      "Hola, soy un fabricante consolidado y quiero conocer VENON PRO.",
  },

  contactEmail: "contacto@venon.pro",

  /** Correo comercial para solicitudes de contacto */
  salesEmail: "ventas@venon.pro",

  /** Endpoint PHP para envío de formulario (Hostinger) */
  contactEndpoint: "/api/contacto.php",

  /** Webmail interno Hostinger */
  webmailUrl: "https://mail.hostinger.com/auth/login",

  nuveraWebsiteUrl: "https://www.venon.pro",

  channelParam: "venonpro",

  /** @deprecated Usar contactEndpoint */
  formEndpoint: "/api/contacto.php" as string,

  trialDays: 15,

  commercialNotice:
    "VENON PRO es software de cotización para fabricantes de ventanas. La contratación, implementación y soporte se realizan conforme a las condiciones comerciales vigentes.",

  seo: {
    title: "VENON PRO — Software de cotización de ventanas",
    description:
      "Cotiza ventanas PVC y aluminio en minutos. VENON PRO: precisión, control y más ventas con menos esfuerzo. www.venon.pro",
    keywords: [
      "software cotización ventanas",
      "cotizador ventanas PVC",
      "cotizador ventanas aluminio",
      "VENON PRO",
      "venon.pro",
      "software fabricantes ventanas",
      "pautas de corte ventanas",
    ],
    ogImage: "/images/hero-venon-pvc.png",
  },
} as const;

export type SiteConfig = typeof siteConfig;
