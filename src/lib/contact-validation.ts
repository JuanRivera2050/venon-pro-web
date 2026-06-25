import {
  contactCompanyTypeOptions,
  contactMaterialOptions,
  contactReasonOptions,
  type ContactCompanyType,
  type ContactMaterial,
  type ContactReason,
} from "@/config/contact-form";

export type ContactFormData = {
  name: string;
  company: string;
  country: string;
  city: string;
  email: string;
  whatsapp: string;
  material: ContactMaterial | "";
  companyType: ContactCompanyType | "";
  reason: ContactReason | "";
  message: string;
  privacyAccepted: boolean;
  website: string;
  startedAt: number;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const LIMITS = {
  name: 120,
  company: 150,
  country: 80,
  city: 80,
  email: 254,
  whatsapp: 30,
  message: 2000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validMaterial = new Set(contactMaterialOptions.map((o) => o.value));
const validCompanyType = new Set(contactCompanyTypeOptions.map((o) => o.value));
const validReason = new Set(contactReasonOptions.map((o) => o.value));

function trimField(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export function sanitizeContactForm(data: ContactFormData): ContactFormData {
  return {
    ...data,
    name: trimField(data.name, LIMITS.name),
    company: trimField(data.company, LIMITS.company),
    country: trimField(data.country, LIMITS.country),
    city: trimField(data.city, LIMITS.city),
    email: trimField(data.email, LIMITS.email),
    whatsapp: trimField(data.whatsapp, LIMITS.whatsapp),
    message: trimField(data.message, LIMITS.message),
    website: trimField(data.website, 200),
  };
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const d = sanitizeContactForm(data);

  if (!d.name) errors.name = "Ingresa tu nombre y apellido.";
  if (!d.company) errors.company = "Ingresa el nombre de tu empresa.";
  if (!d.country) errors.country = "Indica tu país.";
  if (!d.email) {
    errors.email = "Ingresa tu correo electrónico.";
  } else if (!EMAIL_RE.test(d.email)) {
    errors.email = "Ingresa un correo válido.";
  }
  if (!d.whatsapp) errors.whatsapp = "Ingresa tu WhatsApp.";
  if (!d.material || !validMaterial.has(d.material)) {
    errors.material = "Selecciona el material principal.";
  }
  if (!d.companyType || !validCompanyType.has(d.companyType)) {
    errors.companyType = "Selecciona el tipo de empresa.";
  }
  if (!d.reason || !validReason.has(d.reason)) {
    errors.reason = "Selecciona el motivo de contacto.";
  }
  if (!d.privacyAccepted) {
    errors.privacyAccepted = "Debes aceptar el uso de tus datos para esta solicitud.";
  }

  return errors;
}

export function getContactLabel(
  value: string,
  options: ReadonlyArray<{ value: string; label: string }>
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}
