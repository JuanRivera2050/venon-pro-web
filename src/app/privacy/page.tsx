import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: `Política de privacidad | ${siteConfig.channelName}`,
  description: `Política de privacidad de ${siteConfig.channelName}, canal comercial de ${siteConfig.productName} en Latinoamérica.`,
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-brand-slate">Política de privacidad</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Última actualización: {new Date().getFullYear()}
        </p>

        <div className="prose prose-neutral mt-8 max-w-none space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-xl font-semibold text-brand-slate">1. Responsable</h2>
            <p className="mt-2 leading-relaxed">
              {siteConfig.channelName} opera como canal de difusión y acompañamiento
              comercial para {siteConfig.productName} en Latinoamérica. Puedes
              contactarnos en{" "}
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-brand-primary hover:underline">
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">2. Datos que recopilamos</h2>
            <p className="mt-2 leading-relaxed">
              Cuando completas el formulario de contacto, recopilamos los datos que
              nos proporcionas voluntariamente: nombre, empresa, país, ciudad,
              correo, WhatsApp, tipo de empresa, material principal, volumen
              aproximado de cotizaciones y mensaje opcional.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">3. Finalidad</h2>
            <p className="mt-2 leading-relaxed">
              Utilizamos tus datos para orientarte comercialmente, responder
              consultas y facilitar el contacto con {siteConfig.productName} cuando
              corresponda. No vendemos ni compartimos datos personales con terceros
              no relacionados con el proceso comercial.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">4. Almacenamiento</h2>
            <p className="mt-2 leading-relaxed">
              En esta versión del sitio, los datos del formulario se envían por
              WhatsApp o correo según la configuración activa. No almacenamos datos
              en servidores propios en esta etapa.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">5. Cookies y atribución</h2>
            <p className="mt-2 leading-relaxed">
              Podemos almacenar parámetros UTM de campaña en el navegador
              (sessionStorage) para atribuir correctamente el origen del prospecto
              al canal comercial. No recopilamos información personal mediante
              este mecanismo.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-brand-slate">6. Tus derechos</h2>
            <p className="mt-2 leading-relaxed">
              Puedes solicitar acceso, rectificación o eliminación de tus datos
              escribiendo a {siteConfig.contactEmail}.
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
