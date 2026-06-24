"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navigationItems, mobileNavigationItems } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { WhatsAppCTA } from "@/components/conversion/whatsapp-cta";
import { CtaButton } from "@/components/ui/cta-button";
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
          ? "border-navy/15 bg-navy/96 shadow-sm backdrop-blur-md"
          : "border-white/8 bg-navy/88 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="#inicio"
          className="group flex min-w-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-copper text-sm font-bold text-navy"
            aria-hidden
          >
            VP
          </span>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-sm font-bold text-white">
              {siteConfig.channelName}
            </span>
            <span className="hidden text-xs text-white/55 sm:block">{siteConfig.productName}</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-white/78 transition-colors hover:bg-white/8 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <WhatsAppCTA placement="header" variant="copper" size="sm" location="header" />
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
          <SheetContent side="right" className="w-full max-w-sm bg-ivory">
            <SheetHeader>
              <SheetTitle className="font-heading text-navy">{siteConfig.channelName}</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1" aria-label="Navegación móvil">
              {mobileNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-navy hover:bg-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <WhatsAppCTA
                placement="header"
                fullWidth
                variant="navy"
                location="header_mobile_menu"
              />
              <CtaButton
                variant="demo"
                fullWidth
                tracking={{ event: "demo_request_click", location: "header_mobile_menu" }}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
