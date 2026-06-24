"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navigationItems } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ctaLabels } from "@/lib/links";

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
        "fixed inset-x-0 top-0 z-50 border-b border-white/10 transition-all duration-300",
        scrolled
          ? "bg-brand-slate/95 shadow-sm backdrop-blur-md"
          : "bg-brand-slate/80 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="#inicio"
          className="group flex items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          <span
            className="flex size-9 items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white"
            aria-hidden
          >
            VP
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-white">
              {siteConfig.channelName}
            </span>
            <span className="hidden text-xs text-white/60 sm:block">
              {siteConfig.productName}
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navegación principal"
        >
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <CtaButton
            variant="trial"
            size="sm"
            label={ctaLabels.trialShort}
            className="bg-brand-accent text-brand-slate hover:bg-brand-accent/90 border-brand-accent font-semibold"
          />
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
          <SheetContent side="right" className="w-full max-w-sm">
            <SheetHeader>
              <SheetTitle>{siteConfig.channelName}</SheetTitle>
            </SheetHeader>
            <nav
              className="mt-6 flex flex-col gap-1"
              aria-label="Navegación móvil"
            >
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <CtaButton variant="trial" fullWidth label={ctaLabels.trialHero} />
              <CtaButton variant="demo" fullWidth />
              <CtaButton variant="advisor" fullWidth />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
