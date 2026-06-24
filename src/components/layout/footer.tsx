import Link from "next/link";
import { siteConfig } from "@/config/site";
import { links } from "@/lib/links";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy/10 bg-graphite text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-heading text-lg font-bold">{siteConfig.channelName}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Canal de acompañamiento comercial para fabricantes de ventanas en Latinoamérica.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/70">
            <a
              href={links.nuveraWebsite}
              className="hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.productName}
            </a>
            <a
              href={links.email}
              className="hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
            >
              {siteConfig.contactEmail}
            </a>
            <a
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded-sm"
            >
              WhatsApp {siteConfig.whatsappDisplay}
            </a>
            <Link href={links.privacy} className="hover:text-copper">
              Privacidad
            </Link>
            <Link href={links.terms} className="hover:text-copper">
              Términos
            </Link>
          </div>
        </div>

        <p className="mt-10 border-t border-white/8 pt-8 text-xs leading-relaxed text-white/45">
          {siteConfig.commercialNotice}
        </p>

        <p className="mt-4 text-xs text-white/35">
          © {year} {siteConfig.channelName}
        </p>
      </div>
    </footer>
  );
}
