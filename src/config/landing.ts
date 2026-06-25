import { siteConfig } from "./site";

export const commercialFlow = [
  { step: 1, title: "Diseño", description: "Ingresa medidas y sistema." },
  { step: 2, title: "Cotización", description: "Propuesta lista al cliente." },
  { step: 3, title: "Materiales", description: "Perfiles, vidrios y herrajes." },
  { step: 4, title: "Corte", description: "Pautas precisas para taller." },
  { step: 5, title: "Fabricación", description: "Producción con orden." },
] as const;

export const benefitItems = [
  {
    id: "speed",
    title: "Cotiza en minutos",
    description: "Responde más rápido. Cierra más ventas.",
    icon: "zap" as const,
  },
  {
    id: "precision",
    title: "Precisión en cada detalle",
    description: "Medidas, materiales y vidrios sin errores.",
    icon: "crosshair" as const,
  },
  {
    id: "control",
    title: "Más control, más rentabilidad",
    description: "Controla proyectos. Reduce desperdicio.",
    icon: "trending" as const,
  },
  {
    id: "reports",
    title: "Reportes y análisis",
    description: "Visibilidad comercial y operativa.",
    icon: "chart" as const,
  },
] as const;

export const faqBrief = [
  {
    question: "¿Puedo ver una demostración?",
    answer: `Sí. Escríbenos por WhatsApp al ${siteConfig.whatsappDisplay}.`,
    whatsapp: true,
  },
  {
    question: "¿Sirve para PVC y aluminio?",
    answer: "Sí. PVC y aluminio en un solo flujo.",
    whatsapp: false,
  },
  {
    question: "¿Cómo accedo si ya soy cliente?",
    answer: `Ingresa en ${siteConfig.platformUrl.replace("https://", "")}.`,
    whatsapp: false,
  },
  {
    question: "¿Puedo hablar antes de contratar?",
    answer: "Sí. Sin compromiso por WhatsApp.",
    whatsapp: true,
  },
] as const;

/** @deprecated Sección eliminada — compatibilidad con componentes legacy */
export const problemPoints = [
  "El cliente espera demasiado.",
  "Ventas y producción repiten información.",
  "Los materiales se calculan a mano.",
] as const;

/** @deprecated Usar VenonHeroVisual */
export const editorialImages = {
  taller: { src: "/images/editorial/taller-fabricacion.svg", alt: "Taller", caption: "" },
  perfiles: { src: "/images/editorial/perfiles-materiales.svg", alt: "Perfiles", caption: "" },
  tablet: { src: "/images/editorial/cotizacion-tablet.svg", alt: "Tablet", caption: "" },
  ventana: { src: "/images/editorial/ventana-terminada.svg", alt: "Ventana", caption: "" },
} as const;
