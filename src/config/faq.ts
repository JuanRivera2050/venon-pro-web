import { siteConfig } from "./site";
import { links } from "@/lib/links";

export const faqItems = [
  {
    question: "¿Puedo ver una demostración?",
    answer: `Sí. Puedes solicitar una demostración aplicada a tu operación completando el formulario o escribiéndonos por WhatsApp al ${siteConfig.whatsappDisplay}.`,
    whatsapp: true,
  },
  {
    question: "¿Cómo solicito la prueba?",
    answer: `Solicita la prueba inicial de ${siteConfig.trialDays} días por WhatsApp. ${siteConfig.channelName} te orienta y ${siteConfig.productName} gestiona la activación.`,
    whatsapp: true,
  },
  {
    question: "¿Quién realiza la implementación?",
    answer: `La implementación del software es realizada por ${siteConfig.productName}, conforme a sus procesos y condiciones vigentes.`,
    whatsapp: false,
  },
  {
    question: "¿Quién factura la licencia?",
    answer: `La facturación y el cobro de la licencia los realiza ${siteConfig.productName}. Este sitio no procesa pagos ni contrataciones.`,
    whatsapp: false,
  },
  {
    question: "¿Puedo usarlo desde distintos dispositivos?",
    answer: `Sí. ${siteConfig.productName} funciona online desde computador, tablet o móvil con conexión a internet.`,
    whatsapp: false,
  },
  {
    question: "¿Sirve para PVC y aluminio?",
    answer:
      "Sí. Puedes trabajar con sistemas de perfiles de PVC y aluminio según la configuración disponible en la plataforma.",
    whatsapp: false,
  },
  {
    question: "¿Puedo hablar con alguien antes de registrarme?",
    answer: `Sí. ${siteConfig.channelName} te atiende por WhatsApp para resolver dudas comerciales antes de cualquier registro.`,
    whatsapp: true,
  },
  {
    question: "¿Cómo se define el plan?",
    answer: `El plan mensual depende de la cantidad de marcas de perfiles que utiliza tu empresa. En aluminio, las series pueden agruparse según la estructura comercial de ${siteConfig.productName}.`,
    whatsapp: true,
  },
  {
    question: "¿El pago se realiza en esta página?",
    answer: `No. Este sitio no procesa pagos. La contratación y facturación las gestiona ${siteConfig.productName}.`,
    whatsapp: false,
  },
  {
    question: "¿Está disponible para Latinoamérica?",
    answer: `${siteConfig.channelName} acompaña comercialmente a fabricantes de ventanas en Latinoamérica. Escríbenos para orientarte sobre el proceso.`,
    whatsapp: true,
  },
] as const;

export const faqWhatsAppLink = links.whatsappFaq;
