"use client";

import { useCallback, useId, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  contactCompanyTypeOptions,
  contactMaterialOptions,
  contactReasonOptions,
} from "@/config/contact-form";
import { trackEvent } from "@/lib/analytics";
import { buildContactWhatsAppUrl } from "@/lib/contact-whatsapp";
import {
  sanitizeContactForm,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from "@/lib/contact-validation";
import { links } from "@/lib/links";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const initialData: ContactFormData = {
  name: "",
  company: "",
  country: "",
  city: "",
  email: "",
  whatsapp: "",
  material: "",
  companyType: "",
  reason: "",
  message: "",
  privacyAccepted: false,
  website: "",
  startedAt: 0,
};

const fieldClass =
  "min-h-11 w-full rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus-visible:border-white/35 focus-visible:ring-2 focus-visible:ring-white/20 disabled:opacity-50";

const errorClass = "border-red-400/60 focus-visible:ring-red-400/30";

type SubmitState = "idle" | "submitting" | "success" | "error";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-red-300" role="alert">
      {message}
    </p>
  );
}

export function ContactForm() {
  const formId = useId();
  const [data, setData] = useState<ContactFormData>(initialData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const startedRef = useRef(false);

  const markStarted = useCallback(() => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("contact_form_started", { location: "contact_section" });
      setData((prev) => ({
        ...prev,
        startedAt: prev.startedAt || Date.now(),
      }));
    }
  }, []);

  const update = <K extends keyof ContactFormData>(
    field: K,
    value: ContactFormData[K]
  ) => {
    markStarted();
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitState !== "idle") {
      setSubmitState("idle");
      setStatusMessage("");
    }
  };

  const runValidation = () => {
    const validationErrors = validateContactForm(data);
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!runValidation()) return;

    const payload = sanitizeContactForm({
      ...data,
      startedAt: data.startedAt || Date.now(),
    });

    setSubmitState("submitting");
    setStatusMessage("");
    trackEvent("contact_email_submit", { location: "contact_section" });

    try {
      const res = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      let body: { ok?: boolean; message?: string } = {};
      try {
        body = (await res.json()) as { ok?: boolean; message?: string };
      } catch {
        body = {};
      }

      if (res.ok && body.ok) {
        setSubmitState("success");
        trackEvent("contact_email_success", { location: "contact_section" });
        return;
      }

      const devHint =
        process.env.NODE_ENV === "development" &&
        (!res.ok || res.status === 404)
          ? " En localhost el endpoint PHP no está disponible; prueba el envío en Hostinger."
          : "";

      setSubmitState("error");
      setStatusMessage(
        (body.message ?? "No pudimos enviar tu solicitud. Intenta por WhatsApp.") +
          devHint
      );
      trackEvent("contact_email_error", {
        location: "contact_section",
        status: res.status,
      });
    } catch {
      const devHint =
        process.env.NODE_ENV === "development"
          ? " En localhost el endpoint PHP no está disponible; prueba el envío en Hostinger."
          : "";
      setSubmitState("error");
      setStatusMessage(
        `No pudimos conectar con el servidor.${devHint} Escríbenos a ${siteConfig.salesEmail} o usa WhatsApp.`
      );
      trackEvent("contact_email_error", { location: "contact_section", network: true });
    }
  };

  const handleWhatsAppSubmit = () => {
    if (!runValidation()) return;

    const url = buildContactWhatsAppUrl(data);
    trackEvent("contact_whatsapp_click", { location: "contact_section" });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const isBusy = submitState === "submitting";
  const err = (field: keyof ContactFormData) => errors[field];

  return (
    <form
      id={formId}
      onSubmit={handleEmailSubmit}
      noValidate
      className="rounded-sm border border-white/12 bg-venon-carbon/80 p-5 shadow-elevated backdrop-blur-sm sm:p-6"
    >
      {/* Honeypot */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor={`${formId}-name`} className="mb-1.5 text-white/80">
            Nombre y apellido <span className="text-white/45">*</span>
          </Label>
          <input
            id={`${formId}-name`}
            className={cn(fieldClass, err("name") && errorClass)}
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!err("name")}
            aria-describedby={err("name") ? `${formId}-name-error` : undefined}
            autoComplete="name"
            maxLength={120}
            disabled={isBusy}
          />
          <FieldError id={`${formId}-name-error`} message={err("name")} />
        </div>

        <div>
          <Label htmlFor={`${formId}-company`} className="mb-1.5 text-white/80">
            Empresa <span className="text-white/45">*</span>
          </Label>
          <input
            id={`${formId}-company`}
            className={cn(fieldClass, err("company") && errorClass)}
            value={data.company}
            onChange={(e) => update("company", e.target.value)}
            aria-invalid={!!err("company")}
            aria-describedby={err("company") ? `${formId}-company-error` : undefined}
            autoComplete="organization"
            maxLength={150}
            disabled={isBusy}
          />
          <FieldError id={`${formId}-company-error`} message={err("company")} />
        </div>

        <div>
          <Label htmlFor={`${formId}-country`} className="mb-1.5 text-white/80">
            País <span className="text-white/45">*</span>
          </Label>
          <input
            id={`${formId}-country`}
            className={cn(fieldClass, err("country") && errorClass)}
            value={data.country}
            onChange={(e) => update("country", e.target.value)}
            aria-invalid={!!err("country")}
            aria-describedby={err("country") ? `${formId}-country-error` : undefined}
            autoComplete="country-name"
            maxLength={80}
            disabled={isBusy}
          />
          <FieldError id={`${formId}-country-error`} message={err("country")} />
        </div>

        <div>
          <Label htmlFor={`${formId}-city`} className="mb-1.5 text-white/80">
            Ciudad <span className="text-white/40">(opcional)</span>
          </Label>
          <input
            id={`${formId}-city`}
            className={fieldClass}
            value={data.city}
            onChange={(e) => update("city", e.target.value)}
            autoComplete="address-level2"
            maxLength={80}
            disabled={isBusy}
          />
        </div>

        <div>
          <Label htmlFor={`${formId}-email`} className="mb-1.5 text-white/80">
            Correo electrónico <span className="text-white/45">*</span>
          </Label>
          <input
            id={`${formId}-email`}
            type="email"
            className={cn(fieldClass, err("email") && errorClass)}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!err("email")}
            aria-describedby={err("email") ? `${formId}-email-error` : undefined}
            autoComplete="email"
            maxLength={254}
            disabled={isBusy}
          />
          <FieldError id={`${formId}-email-error`} message={err("email")} />
        </div>

        <div>
          <Label htmlFor={`${formId}-whatsapp`} className="mb-1.5 text-white/80">
            WhatsApp <span className="text-white/45">*</span>
          </Label>
          <input
            id={`${formId}-whatsapp`}
            type="tel"
            className={cn(fieldClass, err("whatsapp") && errorClass)}
            value={data.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            aria-invalid={!!err("whatsapp")}
            aria-describedby={err("whatsapp") ? `${formId}-whatsapp-error` : undefined}
            autoComplete="tel"
            maxLength={30}
            disabled={isBusy}
          />
          <FieldError id={`${formId}-whatsapp-error`} message={err("whatsapp")} />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-medium text-white/80">
            Material principal <span className="text-white/45">*</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {contactMaterialOptions.map((opt) => (
              <label
                key={opt.value}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-sm transition-colors",
                  data.material === opt.value
                    ? "border-white/35 bg-white/10 text-white"
                    : "border-white/12 text-white/65 hover:border-white/25"
                )}
              >
                <input
                  type="radio"
                  name="material"
                  value={opt.value}
                  checked={data.material === opt.value}
                  onChange={() => update("material", opt.value)}
                  className="accent-[#1a9e54]"
                  disabled={isBusy}
                />
                {opt.label}
              </label>
            ))}
          </div>
          <FieldError id={`${formId}-material-error`} message={err("material")} />
        </fieldset>

        <div>
          <Label htmlFor={`${formId}-companyType`} className="mb-1.5 text-white/80">
            Tipo de empresa <span className="text-white/45">*</span>
          </Label>
          <select
            id={`${formId}-companyType`}
            className={cn(fieldClass, err("companyType") && errorClass)}
            value={data.companyType}
            onChange={(e) => update("companyType", e.target.value as ContactFormData["companyType"])}
            aria-invalid={!!err("companyType")}
            aria-describedby={err("companyType") ? `${formId}-companyType-error` : undefined}
            disabled={isBusy}
          >
            <option value="" className="bg-venon-charcoal text-white">
              Seleccionar…
            </option>
            {contactCompanyTypeOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-venon-charcoal">
                {opt.label}
              </option>
            ))}
          </select>
          <FieldError id={`${formId}-companyType-error`} message={err("companyType")} />
        </div>

        <div>
          <Label htmlFor={`${formId}-reason`} className="mb-1.5 text-white/80">
            Motivo de contacto <span className="text-white/45">*</span>
          </Label>
          <select
            id={`${formId}-reason`}
            className={cn(fieldClass, err("reason") && errorClass)}
            value={data.reason}
            onChange={(e) => update("reason", e.target.value as ContactFormData["reason"])}
            aria-invalid={!!err("reason")}
            aria-describedby={err("reason") ? `${formId}-reason-error` : undefined}
            disabled={isBusy}
          >
            <option value="" className="bg-venon-charcoal text-white">
              Seleccionar…
            </option>
            {contactReasonOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-venon-charcoal">
                {opt.label}
              </option>
            ))}
          </select>
          <FieldError id={`${formId}-reason-error`} message={err("reason")} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor={`${formId}-message`} className="mb-1.5 text-white/80">
            Mensaje <span className="text-white/40">(opcional)</span>
          </Label>
          <textarea
            id={`${formId}-message`}
            className={cn(fieldClass, "min-h-24 resize-y py-3")}
            value={data.message}
            onChange={(e) => update("message", e.target.value)}
            maxLength={2000}
            disabled={isBusy}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-white/70">
            <Checkbox
              checked={data.privacyAccepted}
              onChange={(e) => update("privacyAccepted", e.target.checked)}
              aria-invalid={!!err("privacyAccepted")}
              aria-describedby={
                err("privacyAccepted") ? `${formId}-privacy-error` : undefined
              }
              disabled={isBusy}
              className="mt-0.5 border-white/25 accent-[#1a9e54]"
            />
            <span>
              Acepto que mis datos sean utilizados para responder esta solicitud comercial.{" "}
              <Link
                href={links.privacy}
                className="text-white/90 underline underline-offset-2 hover:text-white"
              >
                Política de privacidad
              </Link>
              .
            </span>
          </label>
          <FieldError id={`${formId}-privacy-error`} message={err("privacyAccepted")} />
        </div>
      </div>

      <div
        className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
        aria-live="polite"
        aria-atomic="true"
      >
        <button
          type="submit"
          disabled={isBusy || submitState === "success"}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-white/20 bg-white/10 px-5 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-[220px] sm:flex-none"
        >
          {isBusy ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <Mail className="size-4 opacity-80" aria-hidden />
          )}
          Enviar solicitud por correo
        </button>

        <button
          type="button"
          onClick={handleWhatsAppSubmit}
          disabled={isBusy}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-sm border border-[#1a9e54]/55 bg-[#f7f6f3] px-5 text-sm font-semibold uppercase tracking-wider text-venon-black transition-all hover:-translate-y-0.5 hover:border-[#1a9e54]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a9e54] disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-[220px] sm:flex-none motion-reduce:hover:translate-y-0"
        >
          <MessageCircle className="size-4 fill-[#1aad54] text-[#1aad54]" aria-hidden />
          Enviar por WhatsApp
        </button>
      </div>

      {submitState === "success" && (
        <div className="mt-5 rounded-sm border border-[#1a9e54]/35 bg-[#1a9e54]/10 p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#1aad54]" aria-hidden />
            <div>
              <p className="text-sm font-medium text-white">
                Recibimos tu solicitud. Te responderemos desde{" "}
                <a
                  href={links.salesEmail}
                  className="text-white underline underline-offset-2 hover:text-white/90"
                >
                  {siteConfig.salesEmail}
                </a>
                .
              </p>
              <div className="mt-4">
                <a
                  href={buildContactWhatsAppUrl(data)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact_whatsapp_click", { location: "contact_success" })
                  }
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#1a9e54]/55 bg-[#f7f6f3] px-5 text-sm font-semibold uppercase tracking-wider text-venon-black transition-all hover:-translate-y-0.5 hover:border-[#1a9e54]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a9e54] motion-reduce:hover:translate-y-0"
                >
                  <MessageCircle className="size-4 fill-[#1aad54] text-[#1aad54]" aria-hidden />
                  Continuar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {submitState === "error" && statusMessage && (
        <p className="mt-4 text-sm text-red-300" role="alert">
          {statusMessage}
        </p>
      )}
    </form>
  );
}
