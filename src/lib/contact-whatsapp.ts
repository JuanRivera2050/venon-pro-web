import { siteConfig } from "@/config/site";
import {
  contactCompanyTypeOptions,
  contactMaterialOptions,
  contactReasonOptions,
} from "@/config/contact-form";
import { buildWhatsAppUrl } from "@/lib/attribution";
import {
  getContactLabel,
  sanitizeContactForm,
  type ContactFormData,
} from "@/lib/contact-validation";

export function buildContactWhatsAppMessage(data: ContactFormData): string {
  const d = sanitizeContactForm(data);

  const firstName = d.name.split(/\s+/)[0] || d.name;
  const greeting = firstName
    ? `Hola ${firstName}, quiero recibir información sobre VENON PRO.`
    : "Hola, quiero recibir información sobre VENON PRO.";

  const lines = [
    greeting,
    "",
    `Nombre: ${d.name}`,
    `Empresa: ${d.company}`,
    `País: ${d.country}`,
  ];

  if (d.city) {
    lines.push(`Ciudad: ${d.city}`);
  }

  lines.push(
    `Correo: ${d.email}`,
    `WhatsApp: ${d.whatsapp}`,
    `Material: ${getContactLabel(d.material, contactMaterialOptions)}`,
    `Tipo de empresa: ${getContactLabel(d.companyType, contactCompanyTypeOptions)}`,
    `Motivo: ${getContactLabel(d.reason, contactReasonOptions)}`
  );

  if (d.message) {
    lines.push("", "Mensaje:", d.message);
  }

  lines.push("", `El usuario llegó desde ${siteConfig.brandDomain}`);

  return lines.join("\n");
}

export function buildContactWhatsAppUrl(data: ContactFormData): string {
  return buildWhatsAppUrl(buildContactWhatsAppMessage(data));
}
