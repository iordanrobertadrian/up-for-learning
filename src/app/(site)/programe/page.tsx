import { CalendarCheck, Percent, Plus } from "lucide-react";
import type { Metadata } from "next";

import { CardOrnament, FirCorner, Gifts, LightGarland } from "@/components/christmas/decorations";
import { CourseCard } from "@/components/cards/course-card";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import {
  JsonLd,
  breadcrumbSchema,
  courseSchema,
} from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconCircle } from "@/components/ui/icon-circle";
import { Section } from "@/components/ui/section";
import { Blob, DotGrid } from "@/components/ui/decorations";
import { ROUTES } from "@/constants/navigation";
import {
  courseDiscounts,
  courses,
  programFeatures,
  programHighlights,
  programsClosing,
  programsIntro,
} from "@/constants/content";
import { christmasTheme } from "@/config/christmas";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Programe și ateliere",
  path: ROUTES.programs,
  description:
    "Cursuri în Voluntari, Ilfov: Limba română, Matematică, Clubul de după ore, Limba engleză cu pregătire Cambridge, Limba germană și Limba franceză (clasele P – XII), Evaluări Naționale, simulări cu feedback individual și ateliere de dezvoltare.",
});

export default function ProgramsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Acasă", path: ROUTES.home },
          { name: "Programe și ateliere", path: ROUTES.programs },
        ])}
      />
      {courses.map((course) => (
        <JsonLd
          key={course.slug}
          data={courseSchema({
            name: course.name,
            description: course.description,
            price: course.price,
          })}
        />
      ))}

      <section className="relative overflow-hidden bg-hero-fade pb-4 pt-12 sm:pt-16">
        <Blob className="-right-24 top-0 h-80 w-80" color="gold" />
        <Blob className="-left-24 top-10 h-72 w-72" color="sage" />
        <DotGrid className="right-10 top-16 hidden lg:block" />
        <FirCorner className="hidden md:block" />
        <FirCorner side="right" className="hidden md:block" />
        <Reveal className="mx-auto max-w-2xl px-5 text-center sm:px-6">
          <h1 className="font-display text-5xl font-bold uppercase tracking-tight text-brand-600 sm:text-6xl">
            {programsIntro.title}
          </h1>
          <span
            aria-hidden="true"
            className="mx-auto mt-4 block h-1 w-24 rounded-full bg-gold-400"
          />
          <p className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
            {programsIntro.subtitle}
          </p>
        </Reveal>
      </section>

      <Section tone="cream" size="wide" className="pt-14">
        <Reveal
          className={cn(
            "relative mb-12 overflow-hidden rounded-3xl bg-brand-700 p-5 shadow-lift sm:p-6",
            christmasTheme.enabled && "!pt-14",
          )}
        >
          <LightGarland className="top-0" />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400 text-brand-900">
                <Percent className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-bold text-cream sm:text-2xl">
                {courseDiscounts.title}
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 self-start rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold-200 ring-1 ring-white/15 sm:self-auto">
              <Plus className="h-3 w-3" aria-hidden="true" />
              {courseDiscounts.note}
            </p>
          </div>

          <ul className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
            {courseDiscounts.discounts.map((discount) => (
              <li
                key={discount.value}
                className="flex min-h-[76px] overflow-hidden rounded-2xl bg-cream shadow-soft"
              >
                <div className="flex w-20 shrink-0 flex-col items-center justify-center bg-gold-400 text-brand-900 sm:w-24">
                  <span className="font-display text-2xl font-bold leading-none sm:text-3xl">
                    {discount.value}
                  </span>
                  <span className="mt-1 text-[0.55rem] font-bold uppercase tracking-[0.2em]">
                    reducere
                  </span>
                </div>
                {/* Linia punctată și decupajele (în culoarea fundalului)
                    dau aspectul de cupon. */}
                <div className="relative flex flex-1 items-center border-l-2 border-dashed border-brand-700/25 px-4 py-3 sm:px-5">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[9px] -top-2 h-4 w-4 rounded-full bg-brand-700"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 -left-[9px] h-4 w-4 rounded-full bg-brand-700"
                  />
                  <p className="text-sm font-semibold leading-snug text-ink sm:text-[0.95rem]">
                    {discount.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <StaggerGroup className="grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {courses.map((course) => (
            <StaggerItem key={course.slug} className="h-full">
              <CourseCard course={course} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <StaggerGroup className="mt-8 grid gap-7 lg:grid-cols-2">
          {programHighlights.map((item, index) => (
            <StaggerItem key={item.slug} className="h-full">
              <div className="relative flex h-full flex-col gap-5 rounded-3xl bg-white p-7 shadow-card ring-1 ring-black/[0.03] sm:flex-row sm:items-center">
                <CardOrnament small seed={index} />
                <IconCircle
                  icon={item.icon}
                  accent={item.accent}
                  size="lg"
                  className="rounded-full"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-bold uppercase tracking-tight text-brand-700">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-gold-600">
                    {item.tags}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                  {item.grades || item.price ? (
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                      {item.grades ? (
                        <span className="inline-flex rounded-full bg-sage px-3 py-1 text-xs font-semibold text-brand-700">
                          {item.grades}
                        </span>
                      ) : null}
                      {item.price ? (
                        <span className="font-display text-base font-bold text-brand-700">
                          {item.price}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
                <Badge
                  tone={item.accent === "gold" ? "gold" : "sage"}
                  className="self-start whitespace-nowrap sm:self-center"
                >
                  {item.badge}
                </Badge>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-8 rounded-3xl bg-beige-light p-8 ring-1 ring-black/[0.03]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-sage/70">
            {programFeatures.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <IconCircle icon={feature.icon} accent="brand" />
                <div>
                  <p className="font-bold text-ink">{feature.title}</p>
                  <p className="mt-0.5 text-sm text-ink-soft">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <section className="bg-cream pb-20 text-center">
        <Reveal className="mx-auto max-w-2xl px-5 sm:px-6">
          <Gifts className="mx-auto mb-8 w-[260px] sm:w-[320px]" />
          <p className="font-display text-xl font-semibold text-brand-700 sm:text-2xl">
            {programsClosing}
          </p>
          <Button href={ROUTES.enroll} size="lg" className="mt-8">
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
            Programează o vizită
          </Button>
        </Reveal>
      </section>
    </>
  );
}
