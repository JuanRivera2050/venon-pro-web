"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { navigationItems, mobileNavigationItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/branding/BrandLogo";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { PlatformAccessLink } from "@/components/conversion/platform-access-link";
import { CtaButton } from "@/components/ui/cta-button";
import { ctaLabels } from "@/lib/links";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-white/8 bg-venon-black/95 shadow-elevated backdrop-blur-md"
          : "border-white/5 bg-venon-black/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6 lg:px-8">
        <BrandLogo
          variant="dark"
          size="header"
          showTagline
          priority
          withLink
          className="lg:mr-2"
        />

        <nav className="hidden items-center gap-0.5 lg:ml-4 lg:flex xl:ml-8" aria-label="Navegación principal">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-sm px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/72 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <PlatformAccessLink
            label={ctaLabels.platformAccess}
            variant="header"
            location="header"
            showIcon={false}
          />
          <span className="h-5 w-px bg-white/12" aria-hidden />
          <WhatsAppCTA placement="header" variant="header" size="sm" location="header" />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
              aria-label="Abrir menú de navegación"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full max-w-sm bg-venon-offwhite">
            <SheetHeader>
              <SheetTitle>
                <BrandLogo variant="light" size="md" />
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1" aria-label="Navegación móvil">
              {mobileNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-sm px-3 py-3 text-sm font-semibold uppercase tracking-wider text-venon-black hover:bg-black/5"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 border-t border-black/10 pt-6">
              <PlatformAccessLink
                label={ctaLabels.platformAccess}
                variant="menu"
                location="header_mobile_menu"
                fullWidth
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-black/10 pt-6">
              <WhatsAppCTA
                placement="header"
                fullWidth
                variant="mobile"
                location="header_mobile_menu"
              />
              <CtaButton
                variant="demo"
                fullWidth
                tracking={{ event: "demo_request_click", location: "header_mobile_menu" }}
              />
            </div>

            <p className="mt-6 font-mono text-xs text-venon-steel">{siteConfig.brandDomain}</p>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
