export type DemoFormData = {
  name: string;
  company: string;
  country: string;
  city: string;
  email: string;
  whatsapp: string;
  companyType: string;
  material: string;
  monthlyQuotes: string;
  message: string;
  privacyAccepted: boolean;
};

export type FormErrors = Partial<Record<keyof DemoFormData, string>>;

export function validateDemoForm(data: DemoFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) errors.name = "Ingresa tu nombre.";
  if (!data.company.trim()) errors.company = "Ingresa el nombre de tu empresa.";
  if (!data.country.trim()) errors.country = "Indica tu país.";
  if (!data.city.trim()) errors.city = "Indica tu ciudad.";
  if (!data.email.trim()) {
    errors.email = "Ingresa tu correo electrónico.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Ingresa un correo válido.";
  }
  if (!data.whatsapp.trim()) errors.whatsapp = "Ingresa tu WhatsApp.";
  if (!data.companyType) errors.companyType = "Selecciona el tipo de empresa.";
  if (!data.material) errors.material = "Selecciona el material principal.";
  if (!data.monthlyQuotes.trim()) {
    errors.monthlyQuotes = "Indica la cantidad aproximada de cotizaciones.";
  }
  if (!data.privacyAccepted) {
    errors.privacyAccepted = "Debes aceptar la política de privacidad.";
  }

  return errors;
}

export function buildDemoWhatsAppMessage(data: DemoFormData): string {
  const lines = [
    `Hola, solicito una demostración de NuveraPRO.`,
    ``,
    `Nombre: ${data.name}`,
    `Empresa: ${data.company}`,
    `País: ${data.country}`,
    `Ciudad: ${data.city}`,
    `Correo: ${data.email}`,
    `WhatsApp: ${data.whatsapp}`,
    `Tipo de empresa: ${data.companyType}`,
    `Material principal: ${data.material}`,
    `Cotizaciones mensuales (aprox.): ${data.monthlyQuotes}`,
  ];

  if (data.message.trim()) {
    lines.push(``, `Mensaje: ${data.message.trim()}`);
  }

  lines.push(``, `Canal: Ventanas Pro LATAM`);

  return lines.join("\n");
}
