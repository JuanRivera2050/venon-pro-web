import Link from "next/link";
import { siteConfig } from "@/config/site";
import { links, ctaLabels } from "@/lib/links";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { PlatformAccessLink } from "@/components/conversion/platform-access-link";
import { WebmailInternalLink } from "@/components/layout/webmail-internal-link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-venon-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <BrandLogo variant="dark" size="footer" showDomain />
            <p className="mt-5 text-sm leading-relaxed text-white/50">
              Software de cotización para fabricantes de ventanas PVC y aluminio.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-white/55">
            <PlatformAccessLink
              label={ctaLabels.platformAccess}
              variant="footer"
              location="footer"
            />
            <a
              href={links.salesEmail}
              className="rounded-sm hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              {siteConfig.salesEmail}
            </a>
            <a
              href={links.whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              WhatsApp {siteConfig.whatsappDisplay}
            </a>
            <Link href={links.privacy} className="hover:text-white">
              Privacidad
            </Link>
            <Link href={links.terms} className="hover:text-white">
              Términos
            </Link>
          </div>
        </div>

        <p className="mt-10 border-t border-white/8 pt-8 text-xs leading-relaxed text-white/35">
          {siteConfig.commercialNotice}
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-white/25">
            © {year} {siteConfig.brandName} · {siteConfig.brandDomain}
          </p>
          <WebmailInternalLink />
        </div>
      </div>
    </footer>
  );
}
