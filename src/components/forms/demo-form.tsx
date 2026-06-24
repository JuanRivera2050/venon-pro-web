"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { links } from "@/lib/links";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import {
  validateDemoForm,
  buildDemoWhatsAppMessage,
  type DemoFormData,
  type FormErrors,
} from "@/lib/validations";
import { buildWhatsAppUrl } from "@/lib/attribution";
import { CheckCircle2, AlertCircle } from "lucide-react";

const initialData: DemoFormData = {
  name: "",
  company: "",
  country: "",
  city: "",
  email: "",
  whatsapp: "",
  companyType: "",
  material: "",
  monthlyQuotes: "",
  message: "",
  privacyAccepted: false,
};

export function DemoForm() {
  const [data, setData] = useState<DemoFormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const update = (field: keyof DemoFormData, value: string | boolean) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setStatus("idle");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateDemoForm(data);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      return;
    }

    if (siteConfig.formEndpoint && !siteConfig.formEndpoint.includes("PENDIENTE")) {
      // Fase futura: enviar a endpoint externo configurado
      fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
        .then((res) => {
          if (res.ok) {
            setStatus("success");
            setData(initialData);
          } else {
            setStatus("error");
          }
        })
        .catch(() => setStatus("error"));
      return;
    }

    const message = buildDemoWhatsAppMessage(data);
    const url = buildWhatsAppUrl(links.whatsapp, message);
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("success");
  };

  return (
    <SectionWrapper id="solicitar-demo" variant="light">
      <SectionHeading
        id="demo-form-title"
        eyebrow="Contacto"
        title="Solicita una demostración o asesoría"
        description="Completa el formulario y te orientaremos sobre cómo evaluar NuveraPRO para tu empresa."
        align="center"
      />

      <Card className="mx-auto max-w-2xl border-border/80 shadow-sm">
        <CardContent className="p-6 md:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="demo-name">Nombre *</Label>
                <Input
                  id="demo-name"
                  value={data.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  className="mt-1.5"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="demo-company">Empresa *</Label>
                <Input
                  id="demo-company"
                  value={data.company}
                  onChange={(e) => update("company", e.target.value)}
                  aria-invalid={!!errors.company}
                  className="mt-1.5"
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.company}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="demo-country">País *</Label>
                <Input
                  id="demo-country"
                  value={data.country}
                  onChange={(e) => update("country", e.target.value)}
                  aria-invalid={!!errors.country}
                  className="mt-1.5"
                />
                {errors.country && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.country}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="demo-city">Ciudad *</Label>
                <Input
                  id="demo-city"
                  value={data.city}
                  onChange={(e) => update("city", e.target.value)}
                  aria-invalid={!!errors.city}
                  className="mt-1.5"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="demo-email">Correo *</Label>
                <Input
                  id="demo-email"
                  type="email"
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  className="mt-1.5"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="demo-whatsapp">WhatsApp *</Label>
                <Input
                  id="demo-whatsapp"
                  type="tel"
                  value={data.whatsapp}
                  onChange={(e) => update("whatsapp", e.target.value)}
                  aria-invalid={!!errors.whatsapp}
                  className="mt-1.5"
                />
                {errors.whatsapp && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.whatsapp}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="demo-company-type">Tipo de empresa *</Label>
                <select
                  id="demo-company-type"
                  value={data.companyType}
                  onChange={(e) => update("companyType", e.target.value)}
                  aria-invalid={!!errors.companyType}
                  className="mt-1.5 flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Taller pequeño">Taller pequeño</option>
                  <option value="Empresa mediana">Empresa mediana</option>
                  <option value="Fabricante consolidado">Fabricante consolidado</option>
                </select>
                {errors.companyType && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.companyType}
                  </p>
                )}
              </div>
              <div>
                <Label htmlFor="demo-material">Material principal *</Label>
                <select
                  id="demo-material"
                  value={data.material}
                  onChange={(e) => update("material", e.target.value)}
                  aria-invalid={!!errors.material}
                  className="mt-1.5 flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <option value="">Seleccionar...</option>
                  <option value="PVC">PVC</option>
                  <option value="Aluminio">Aluminio</option>
                  <option value="Ambos">Ambos</option>
                </select>
                {errors.material && (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.material}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="demo-quotes">
                Cantidad aproximada de cotizaciones mensuales *
              </Label>
              <Input
                id="demo-quotes"
                placeholder="Ej: 10, 25, 50..."
                value={data.monthlyQuotes}
                onChange={(e) => update("monthlyQuotes", e.target.value)}
                aria-invalid={!!errors.monthlyQuotes}
                className="mt-1.5"
              />
              {errors.monthlyQuotes && (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.monthlyQuotes}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="demo-message">Mensaje (opcional)</Label>
              <Textarea
                id="demo-message"
                value={data.message}
                onChange={(e) => update("message", e.target.value)}
                className="mt-1.5"
                rows={3}
              />
            </div>

            <div className="flex items-start gap-3">
              <Checkbox
                id="demo-privacy"
                checked={data.privacyAccepted}
                onChange={(e) => update("privacyAccepted", e.target.checked)}
                aria-invalid={!!errors.privacyAccepted}
              />
              <Label htmlFor="demo-privacy" className="text-sm leading-relaxed font-normal">
                Acepto la{" "}
                <Link
                  href={links.privacy}
                  className="text-brand-primary underline-offset-4 hover:underline"
                >
                  política de privacidad
                </Link>{" "}
                *
              </Label>
            </div>
            {errors.privacyAccepted && (
              <p className="text-xs text-destructive" role="alert">
                {errors.privacyAccepted}
              </p>
            )}

            {status === "success" && (
              <div
                className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800"
                role="status"
              >
                <CheckCircle2 className="size-4 shrink-0" aria-hidden />
                Solicitud preparada. Si no se abrió WhatsApp, contáctanos por correo.
              </div>
            )}

            {status === "error" && Object.keys(errors).length === 0 && (
              <div
                className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
                role="alert"
              >
                <AlertCircle className="size-4 shrink-0" aria-hidden />
                No pudimos procesar tu solicitud. Intenta nuevamente.
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-brand-primary hover:bg-brand-primary/90 h-11"
            >
              Enviar solicitud
            </Button>
          </form>
        </CardContent>
      </Card>
    </SectionWrapper>
  );
}
