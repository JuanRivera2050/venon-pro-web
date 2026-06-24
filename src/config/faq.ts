import { siteConfig } from "./site";

export const faqItems = [
  {
    question: "¿Qué es NuveraPRO?",
    answer: `${siteConfig.productName} es una solución online para carpinteros, talleres y fabricantes de ventanas y puertas de PVC y aluminio. Permite crear cotizaciones profesionales, calcular materiales, resumir vidrios y obtener pautas de corte desde una plataforma accesible por navegador.`,
  },
  {
    question: "¿Sirve para PVC y aluminio?",
    answer:
      "Sí. Puedes trabajar con sistemas de perfiles de PVC y aluminio, seleccionando marcas y series según la configuración disponible en la plataforma.",
  },
  {
    question: "¿Necesito instalar un programa?",
    answer:
      "No se requieren instalaciones complejas. NuveraPRO funciona online desde el navegador en distintos dispositivos.",
  },
  {
    question: "¿Puedo usarlo desde diferentes dispositivos?",
    answer:
      "Sí. Puedes acceder desde computador, tablet o dispositivo móvil con conexión a internet.",
  },
  {
    question: "¿Sirve para un taller pequeño?",
    answer:
      "Sí. Está orientado a empresas pequeñas, medianas y grandes que necesitan cotizar y organizar información de fabricación con mayor claridad.",
  },
  {
    question: "¿Cómo se calcula el plan mensual?",
    answer:
      "El plan mensual depende de la cantidad de marcas de perfiles que utiliza tu empresa. En aluminio, las series disponibles pueden agruparse según la estructura comercial definida por NuveraPRO.",
  },
  {
    question: "¿Quién realiza la implementación?",
    answer: `La implementación del software es realizada por ${siteConfig.productName}, conforme a sus procesos y condiciones vigentes.`,
  },
  {
    question: "¿Quién entrega el soporte?",
    answer: `El soporte y la capacitación son proporcionados directamente por ${siteConfig.productName}.`,
  },
  {
    question: "¿Cómo comienzo la prueba?",
    answer: `Puedes iniciar una prueba inicial de ${siteConfig.trialDays} días a través del enlace de registro de NuveraPRO. ${siteConfig.channelName} te orienta comercialmente en el proceso.`,
  },
  {
    question: "¿El pago se realiza en este sitio?",
    answer: `No. Este sitio no procesa pagos ni contrataciones. La facturación y activación del producto son gestionadas por ${siteConfig.productName}.`,
  },
  {
    question: "¿Puedo solicitar una demostración?",
    answer:
      "Sí. Puedes solicitar una demostración o asesoría a través del formulario de contacto o por WhatsApp. Te orientamos para evaluar si la solución se adapta a tu empresa.",
  },
  {
    question: "¿Está disponible para empresas de Latinoamérica?",
    answer: `${siteConfig.channelName} opera como canal de acompañamiento comercial para fabricantes de ventanas en Latinoamérica. Contáctanos para orientarte sobre el proceso de activación con NuveraPRO.`,
  },
] as const;
