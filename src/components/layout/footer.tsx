import Link from "next/link";
import { siteConfig } from "@/config/site";
import { links } from "@/lib/links";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-brand-slate text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-lg font-bold">{siteConfig.channelName}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
              {siteConfig.tagline} Canal de acompañamiento comercial para
              fabricantes de ventanas en Latinoamérica con {siteConfig.productName}.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">
              Enlaces
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>
                <a
                  href={links.nuveraWebsite}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.productName}
                </a>
              </li>
              <li>
                <a
                  href={links.login()}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acceso a clientes
                </a>
              </li>
              <li>
                <a
                  href={links.email}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                >
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={links.whatsapp}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">
              Legal
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>
                <Link
                  href={links.privacy}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                >
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href={links.terms}
                  className="hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                >
                  Términos de uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <p className="text-xs leading-relaxed text-white/55">
          {siteConfig.commercialNotice}
        </p>

        <p className="mt-4 text-xs text-white/45">
          © {year} {siteConfig.channelName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
