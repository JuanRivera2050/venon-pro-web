import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: `Términos de uso | ${siteConfig.channelName}`,
  description: `Términos de uso de ${siteConfig.brandName} (${siteConfig.brandDomain}).`,
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-slate">Términos de uso</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Última actualización: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-xl font-semibold text-brand-slate">1. Naturaleza del sitio</h2>
            <p className="mt-2 leading-relaxed">
              {siteConfig.channelName} es un sitio informativo y comercial que
              presenta {siteConfig.productName} a fabricantes de ventanas en
              Latinoamérica. Este sitio no procesa pagos, no realiza
              implementaciones ni presta soporte técnico del software.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">2. Servicio</h2>
            <p className="mt-2 leading-relaxed">
              La contratación, facturación, implementación, capacitación y soporte
              de {siteConfig.productName} se realizan conforme a las condiciones
              comerciales vigentes del servicio.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">3. Uso del contenido</h2>
            <p className="mt-2 leading-relaxed">
              El contenido de este sitio tiene fines informativos y comerciales.
              Las funcionalidades descritas corresponden a las capacidades
              comunicadas oficialmente del producto. La simulación visual
              interactiva es una referencia ilustrativa y no representa la
              interfaz oficial de {siteConfig.productName}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">4. Enlaces externos</h2>
            <p className="mt-2 leading-relaxed">
              Los enlaces hacia {siteConfig.productName} te dirigen a plataformas
              externas sujetas a sus propios términos y políticas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">5. Aviso comercial</h2>
            <p className="mt-2 leading-relaxed">{siteConfig.commercialNotice}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">6. Contacto</h2>
            <p className="mt-2 leading-relaxed">
              Para consultas sobre estos términos, escribe a{" "}
              <a href={`mailto:${siteConfig.salesEmail}`} className="text-brand-primary hover:underline">
                {siteConfig.salesEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <p className="mt-10">
          <Link href="/" className="text-brand-primary hover:underline">
            ← Volver al inicio
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
