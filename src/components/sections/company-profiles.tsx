"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { companyProfiles } from "@/config/product";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check } from "lucide-react";

export function CompanyProfiles() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionWrapper id="para-quien" variant="dark">
      <SectionHeading
        id="para-quien-title"
        eyebrow="Perfiles"
        title="Para quién es"
        description="NuveraPRO se adapta a distintos tamaños de operación en el sector de ventanas y puertas."
        dark
        align="center"
      />

      <Tabs defaultValue={companyProfiles[0].id} className="mx-auto max-w-3xl">
        <TabsList className="mb-6 grid h-auto w-full grid-cols-1 gap-2 bg-white/10 p-1 sm:grid-cols-3">
          {companyProfiles.map((profile) => (
            <TabsTrigger
              key={profile.id}
              value={profile.id}
              className="py-2.5 text-white data-active:bg-brand-accent data-active:text-brand-slate"
            >
              {profile.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {companyProfiles.map((profile) => (
          <TabsContent key={profile.id} value={profile.id}>
            <m.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8"
            >
              <h3 className="text-xl font-semibold text-white">{profile.headline}</h3>
              <ul className="mt-5 space-y-3">
                {profile.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-white/80"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-accent" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </m.div>
          </TabsContent>
        ))}
      </Tabs>
    </SectionWrapper>
  );
}
