import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";

const steps = [
  {
    step: 1,
    title: "Nos cuentas brevemente cómo trabaja tu empresa",
    description: "Por WhatsApp o formulario, sin compromiso.",
  },
  {
    step: 2,
    title: "Revisamos si NuveraPRO se adapta a tu operación",
    description: "Evaluamos material, volumen y tipo de empresa.",
  },
  {
    step: 3,
    title: "Coordinamos demostración o prueba",
    description: `${siteConfig.channelName} te orienta en el siguiente paso.`,
  },
  {
    step: 4,
    title: "NuveraPRO realiza la contratación e implementación",
    description: "La activación y el cobro los gestiona NuveraPRO.",
  },
  {
    step: 5,
    title: "Capacitación y soporte por NuveraPRO",
    description: "El equipo de NuveraPRO acompaña el uso del software.",
  },
];

export function CommercialProcess() {
  return (
    <SectionWrapper id="proceso-comercial" variant="light" pattern="grid">
      <SectionHeading
        id="proceso-comercial-title"
        eyebrow="Claridad comercial"
        title="Así comienza el proceso"
        description="Sabes con quién hablas, quién cobra y quién implementa antes de dar el siguiente paso."
        align="center"
      />

      <ol className="mx-auto grid max-w-3xl gap-4">
        {steps.map((item) => (
          <li
            key={item.step}
            className="flex gap-4 rounded-xl border border-border/80 bg-background p-5 shadow-sm"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white">
              {item.step}
            </span>
            <div>
              <h3 className="font-semibold text-brand-slate">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
        {siteConfig.channelName} orienta comercialmente. {siteConfig.productName}{" "}
        contrata, factura, activa, implementa y brinda soporte del software.
      </p>
    </SectionWrapper>
  );
}
