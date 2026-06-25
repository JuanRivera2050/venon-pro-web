/** Opciones del formulario de contacto */
export const contactMaterialOptions = [
  { value: "pvc", label: "PVC" },
  { value: "aluminio", label: "Aluminio" },
  { value: "ambos", label: "Ambos" },
] as const;

export const contactCompanyTypeOptions = [
  { value: "taller", label: "Taller pequeño" },
  { value: "crecimiento", label: "Empresa en crecimiento" },
  { value: "consolidado", label: "Fabricante consolidado" },
] as const;

export const contactReasonOptions = [
  { value: "demo", label: "Quiero una demostración" },
  { value: "planes", label: "Quiero conocer los planes" },
  { value: "prueba", label: "Quiero solicitar la prueba" },
  { value: "evaluar", label: "Quiero evaluar VENON PRO" },
  { value: "otra", label: "Otra consulta" },
] as const;

export const contactBenefits = [
  "Respuesta comercial directa.",
  "Orientación según tu tipo de taller.",
  "Sin compromiso inicial.",
] as const;

export type ContactMaterial = (typeof contactMaterialOptions)[number]["value"];
export type ContactCompanyType = (typeof contactCompanyTypeOptions)[number]["value"];
export type ContactReason = (typeof contactReasonOptions)[number]["value"];
