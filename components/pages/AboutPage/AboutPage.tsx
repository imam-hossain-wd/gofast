// app/(marketing)/about/page.tsx

import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiShieldCheckFill,
  RiTimeFill,
  RiUserStarFill,
  RiMapPinFill,
  RiCheckDoubleFill,
  RiBatteryChargeFill,
  RiFlashlightFill,
  RiCustomerServiceFill,
  RiPhoneFill,
  RiWhatsappFill,
  RiStarFill,
  RiVerifiedBadgeFill,
  RiToolsFill,
  RiAwardFill,
  RiFocus3Fill,
  RiHeartFill,
  RiRadarFill,
  RiCompass3Line,
  RiQuillPenLine,
  RiRouteFill,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";
import { aboutUs } from "@/data/businessInfo";
import { banners } from "@/config/imageConfig";

/* ------------------------------------------------------------------ */
/*  Page metadata                                                     */
/* ------------------------------------------------------------------ */
export const metadata: Metadata = {
  title: `About Us — ${SiteConfig.brandName}`,
  description: `The story behind ${SiteConfig.brandName}: certified mobile mechanics serving ${SiteConfig.city} since ${SiteConfig.foundedYear}.`,
};

/* ------------------------------------------------------------------ */
/*  Data                                                              */
/* ------------------------------------------------------------------ */
const RECORDS = [
  { label: "Founded", value: SiteConfig.foundedYear, unit: "" },
  { label: "Response", value: "5–30", unit: "min" },
  { label: "Drivers served", value: "500", unit: "+" },
  { label: "Service areas", value: SiteConfig.serviceAreas.length, unit: "" },
  { label: "Availability", value: "24/7", unit: "" },
] as const;

const CHARTER = [
  {
    icon: RiFocus3Fill,
    title: "Customer first",
    description:
      "Every decision starts with the driver. Transparent pricing, honest diagnostics, and no surprises at the invoice.",
    tag: "Principle",
  },
  {
    icon: RiAwardFill,
    title: "Certified excellence",
    description:
      "Multi-brand ASE-trained technicians using dealer-grade equipment for every repair — from jump-starts to full diagnostics.",
    tag: "Standard",
  },
  {
    icon: RiShieldCheckFill,
    title: "Guaranteed work",
    description:
      "Every job is backed by our workmanship warranty. If it isn't right, we come back — free, without argument.",
    tag: "Promise",
  },
  {
    icon: RiHeartFill,
    title: "Genuine care",
    description:
      "We treat every vehicle like our own — from a 20-year-old sedan to a brand-new luxury SUV, on every dispatch.",
    tag: "Culture",
  },
] as const;

const TRUST_RAIL = [
  { icon: RiToolsFill, title: "ASE certified", subtitle: "Multi-brand specialists" },
  { icon: RiBatteryChargeFill, title: "OEM parts", subtitle: "100% genuine only" },
  { icon: RiTimeFill, title: "24/7 dispatch", subtitle: "Round-the-clock" },
  { icon: RiShieldCheckFill, title: "Warranty backed", subtitle: "12–24 months" },
] as const;

const MILESTONES = [
  {
    year: "2014",
    title: "Founded",
    description:
      "Started in Jebel Ali with one mobile van and a mission to eliminate towing headaches.",
    tag: "Origin",
  },
  {
    year: "2018",
    title: "Expanded coverage",
    description:
      "Grew to cover 10+ Dubai districts with a fleet of fully-equipped rescue vans.",
    tag: "Growth",
  },
  {
    year: "2022",
    title: "500+ happy drivers",
    description:
      "Crossed 500 verified customer reviews with a consistent 5.0-star rating.",
    tag: "Milestone",
  },
  {
    year: "2024",
    title: "24/7 across Dubai",
    description:
      "Now serving 16+ areas round-the-clock with certified mechanics on every dispatch.",
    tag: "Scale",
  },
] as const;

const FEATURE_LEDGER = [
  "Certified multi-brand technicians",
  "Dealer-grade diagnostic equipment",
  "Transparent upfront pricing",
  "24/7 emergency availability",
] as const;

/* ============ Reusable dark background ============ */
function SectionBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_75%_at_50%_0%,#17130f_0%,#0a0a0b_55%,#060607_100%)]" />
      <div className="absolute -top-40 left-1/2 h-[560px] w-[880px] -translate-x-1/2 rounded-full bg-[#f5b942]/[0.10] blur-[150px]" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f5b942 1px, transparent 1px), linear-gradient(to bottom, #f5b942 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 120% 90% at 50% 0%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 120% 90% at 50% 0%, black 20%, transparent 80%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5b942]/30 to-transparent" />
    </div>
  );
}

export default function AboutPage() {
  const { city, displayNumber, numberCallLink, whatsappCallLink, foundedYear } =
    SiteConfig;

  return (
    <main className="relative w-full overflow-hidden bg-[#0a0a0b] text-white">
      {/* ============================================================
          MASTHEAD — editorial hero + record card
      ============================================================ */}
      <section
        aria-labelledby="about-title"
        className="relative isolate overflow-hidden"
      >
        <SectionBackdrop />

        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left — headline block */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)] backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  The dossier · About us
                </span>
              </div>

              <h1
                id="about-title"
                className="mt-6 font-serif text-[clamp(2.4rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white"
              >
                The mobile garage
                <br />
                that{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_30px_rgba(245,185,66,0.45)]">
                  comes to you
                </span>
                .
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
                Founded in {foundedYear} in {city}, we eliminate towing costs
                and workshop delays by bringing certified mechanics and
                dealer-grade tools directly to your location — 24/7, across{" "}
                {SiteConfig.serviceAreas.length}+ areas.
              </p>

              {/* Trust chips */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {[
                  { icon: RiTimeFill, label: "Since " + foundedYear },
                  { icon: RiUserStarFill, label: "500+ happy drivers" },
                  { icon: RiShieldCheckFill, label: "Workmanship warranty" },
                ].map((b) => {
                  const Icon = b.icon;
                  return (
                    <span
                      key={b.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-white/85 backdrop-blur transition-colors hover:border-[#f5b942]/40"
                    >
                      <Icon className="size-3 text-[#f5b942]" />
                      {b.label}
                    </span>
                  );
                })}
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={numberCallLink}
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] px-6 text-sm font-bold text-[#1a1305] shadow-[0_0_28px_-4px_rgba(245,185,66,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_rgba(245,185,66,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                >
                  <RiPhoneFill className="size-4" />
                  Call {displayNumber}
                  <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href={whatsappCallLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-bold text-white backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#f5b942]/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                >
                  <RiWhatsappFill className="size-4 text-[#f5b942]" />
                  WhatsApp us
                  <RiArrowRightUpLine className="size-3.5 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right — record card */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -right-3 -top-3 hidden h-full w-full rounded-2xl border border-[#f5b942]/25 sm:block" />
                <div className="absolute -inset-6 -z-10 rounded-[36px] bg-[#f5b942]/[0.08] blur-3xl" />

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141416]/85 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                  {/* Head */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3">
                    <div className="flex items-center gap-2">
                      <RiRadarFill className="size-3.5 text-[#f5b942]" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                        Record card
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#f5b942]">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/60" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[#f5b942]" />
                      </span>
                      Verified
                    </span>
                  </div>

                  {/* Records list */}
                  <dl className="divide-y divide-white/[0.06]">
                    {RECORDS.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
                      >
                        <dt className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/45">
                          {r.label}
                        </dt>
                        <dd className="font-mono text-[15px] font-bold tabular-nums text-white">
                          {r.value}
                          {r.unit && (
                            <span className="ml-0.5 text-[11px] font-semibold text-white/50">
                              {r.unit}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {/* Footer */}
                  <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-5 py-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">
                      <RiCompass3Line className="size-3 text-[#f5b942]" />
                      {city}, {SiteConfig.country}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#f5b942]">
                      <RiVerifiedBadgeFill className="size-3" />
                      100% verified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ORIGIN — story + media dossier + ledger
      ============================================================ */}
      <section className="relative isolate w-full overflow-hidden border-t border-white/[0.06]">
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left — media dossier */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -left-3 -top-3 hidden h-full w-full rounded-[26px] border border-[#f5b942]/25 sm:block" />
                <div className="absolute -inset-8 -z-10 rounded-[40px] bg-[#f5b942]/[0.10] blur-3xl" />

                <figure className="relative overflow-hidden rounded-[26px] border border-white/10 bg-[#141416] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={banners?.hero}
                      alt={`Certified mobile car mechanic team in ${city}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(245,185,66,0.18),transparent_70%)]" />

                    {/* Corner crop marks */}
                    <div className="pointer-events-none absolute left-4 top-4 size-8">
                      <span className="absolute left-0 top-0 h-px w-6 bg-[#f5b942]/90" />
                      <span className="absolute left-0 top-0 h-6 w-px bg-[#f5b942]/90" />
                    </div>

                    {/* Top-right chip */}
                    <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 shadow-[0_0_20px_-4px_rgba(245,185,66,0.5)] backdrop-blur-md">
                      <RiVerifiedBadgeFill className="size-3 text-[#f5b942]" />
                      <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white">
                        Certified team
                      </span>
                    </div>

                    {/* Bottom caption */}
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#f5b942]">
                        On the road since {foundedYear}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-white/95">
                        Battery · Diagnostics · Repairs · Roadside
                      </p>
                    </figcaption>
                  </div>

                  {/* Ledger footer */}
                  <div className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] bg-white/[0.02]">
                    <div className="px-3.5 py-3.5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                        Rating
                      </p>
                      <p className="mt-1 flex items-center gap-1 font-serif text-sm font-bold text-white">
                        5.0 <RiStarFill className="size-2.5 text-[#f5b942]" />
                      </p>
                    </div>
                    <div className="px-3.5 py-3.5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                        Since
                      </p>
                      <p className="mt-1 font-serif text-sm font-bold text-white">
                        {foundedYear}
                      </p>
                    </div>
                    <div className="px-3.5 py-3.5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                        Coverage
                      </p>
                      <p className="mt-1 font-serif text-sm font-bold text-white">
                        {city}
                      </p>
                    </div>
                  </div>
                </figure>
              </div>
            </div>

            {/* Right — narrative */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  Origin · Our story
                </span>
              </div>

              <h2 className="mt-5 font-serif text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
                Built to eliminate{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                  towing headaches
                </span>
                .
              </h2>

              {/* Dropcap narrative */}
              <p className="mt-6 text-[15px] leading-[1.75] text-white/60 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[3.4rem] first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[#f5b942]">
                {aboutUs.para1}
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-white/60">
                {aboutUs.para2}
              </p>

              {/* Pull quote */}
              <figure className="mt-8 border-l-2 border-[#f5b942]/60 pl-5">
                <RiQuillPenLine className="size-4 text-[#f5b942]" />
                <blockquote className="mt-2 font-serif text-lg italic leading-snug text-white sm:text-xl">
                  &ldquo;We don&apos;t tow your car to a garage. We bring the
                  garage to your car — same tools, same standards, wherever you
                  are.&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/45">
                  — Rescue doctrine · {SiteConfig.brandName}
                </figcaption>
              </figure>

              {/* Feature ledger */}
              <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {FEATURE_LEDGER.map((f, i) => (
                  <li
                    key={f}
                    className="flex items-start gap-4 py-3.5 transition-colors hover:bg-white/[0.02]"
                  >
                    <span className="font-mono text-[10.5px] font-bold tabular-nums text-[#f5b942]/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <RiCheckDoubleFill className="mt-0.5 size-3.5 shrink-0 text-[#f5b942]" />
                    <span className="text-[13.5px] font-semibold text-white/85">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={numberCallLink}
                  className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] px-5 text-sm font-bold text-[#1a1305] shadow-[0_0_24px_-4px_rgba(245,185,66,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_-4px_rgba(245,185,66,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                >
                  <RiPhoneFill className="size-4" />
                  Talk to a mechanic
                  <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-bold text-white backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#f5b942]/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                >
                  Browse services
                  <RiArrowRightUpLine className="size-3.5 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          RECORDS MANIFEST — stat rail
      ============================================================ */}
      <section
        aria-labelledby="records-title"
        className="relative isolate w-full overflow-hidden border-t border-white/[0.06]"
      >
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-2 border-b border-white/[0.06] py-8 sm:flex-row sm:items-end sm:justify-between sm:py-10">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-white/45">
                Records manifest
              </p>
              <h2
                id="records-title"
                className="mt-2 font-serif text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl"
              >
                The numbers that define every dispatch.
              </h2>
            </div>
            <p className="max-w-sm text-[12.5px] leading-relaxed text-white/50">
              Every record below is a policy we publish — not a claim we print.
            </p>
          </div>

          <div className="grid grid-cols-2 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-y-0 lg:grid-cols-5">
            {RECORDS.map((r, i) => (
              <div
                key={r.label}
                className={[
                  "flex flex-col gap-2 px-4 py-6 transition-colors hover:bg-white/[0.02] sm:px-5 sm:py-7",
                  i > 0 && "sm:border-l sm:border-white/[0.08]",
                  i > 2 && "sm:border-t sm:border-white/[0.08]",
                  "lg:border-t-0",
                  i > 0 && "lg:border-l lg:border-white/[0.08]",
                  "lg:border-y-0",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className="text-[9.5px] font-bold uppercase tracking-[0.22em] text-white/45">
                  {r.label}
                </span>
                <span className="font-serif text-3xl font-black tabular-nums leading-none text-white sm:text-4xl">
                  {r.value}
                  {r.unit && (
                    <span className="ml-0.5 text-base font-semibold text-white/50">
                      {r.unit}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          CHARTER — core values ledger
      ============================================================ */}
      <section
        aria-labelledby="charter-title"
        className="relative isolate w-full overflow-hidden border-t border-white/[0.06]"
      >
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {/* Header */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-[#f5b942]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                Charter · Core principles
              </span>
            </div>
            <h2
              id="charter-title"
              className="mt-5 font-serif text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
            >
              The principles that{" "}
              <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                drive us
              </span>
              .
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/55">
              Every repair, every call, every dispatch — backed by four
              principles we never compromise on.
            </p>
          </div>

          {/* Ledger rows */}
          <ol className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {CHARTER.map((c, i) => {
              const Icon = c.icon;
              return (
                <li
                  key={c.title}
                  className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 py-6 transition-colors hover:bg-white/[0.02] sm:items-center sm:gap-6 sm:py-7"
                >
                  {/* Index */}
                  <span className="font-mono text-xl font-bold tabular-nums text-[#f5b942]/40 transition-colors group-hover:text-[#f5b942] sm:text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Icon + body */}
                  <div className="flex min-w-0 items-start gap-4 sm:items-center">
                    <span className="hidden size-11 shrink-0 items-center justify-center rounded-xl border border-[#f5b942]/25 bg-[#f5b942]/10 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)] transition-colors group-hover:bg-[#f5b942]/15 sm:flex">
                      <Icon className="size-5 text-[#f5b942]" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold tracking-tight text-white sm:text-base">
                          {c.title}
                        </h3>
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/60">
                          {c.tag}
                        </span>
                      </div>
                      <p className="mt-1 max-w-xl text-[12.5px] leading-relaxed text-white/55 sm:text-sm">
                        {c.description}
                      </p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <RiArrowRightUpLine className="mt-1 size-4 shrink-0 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5b942] sm:mt-0" />
                </li>
              );
            })}
          </ol>

          {/* Trust rail */}
          <div className="mt-10 grid grid-cols-2 divide-x divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl sm:grid-cols-4 sm:divide-y-0">
            {TRUST_RAIL.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.title}
                  className="flex items-center gap-3 px-4 py-4 sm:px-5 sm:py-5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#f5b942]/20 bg-[#f5b942]/10 shadow-[0_0_16px_-4px_rgba(245,185,66,0.5)]">
                    <Icon className="size-4 text-[#f5b942]" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold leading-tight text-white">
                      {t.title}
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
                      {t.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          TIMELINE — journal spine
      ============================================================ */}
      <section
        aria-labelledby="timeline-title"
        className="relative isolate w-full overflow-hidden border-t border-white/[0.06]"
      >
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Sticky intro */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-[#f5b942]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                    Journal · Our journey
                  </span>
                </div>
                <h2
                  id="timeline-title"
                  className="mt-5 font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
                >
                  A decade of{" "}
                  <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                    growth
                  </span>
                  .
                </h2>
                <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/55">
                  From a single mobile van in Jebel Ali to a 24/7 fleet across
                  Dubai — four milestones that shaped the way we operate.
                </p>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur">
                  <RiRouteFill className="size-3 text-[#f5b942]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                    {MILESTONES.length} milestones
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline spine */}
            <div className="lg:col-span-8">
              <ol className="relative border-l border-white/[0.08] pl-6 sm:pl-8">
                {MILESTONES.map((m) => (
                  <li key={m.year} className="relative pb-8 last:pb-0 sm:pb-10">
                    {/* Node */}
                    <span className="absolute -left-[7px] top-1.5 flex size-3.5 items-center justify-center">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/40" />
                      <span className="relative inline-flex size-3.5 rounded-full border-2 border-[#0a0a0b] bg-[#f5b942] shadow-[0_0_16px_4px_rgba(245,185,66,0.45)]" />
                    </span>

                    {/* Content */}
                    <div className="group">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-base font-black tabular-nums text-[#f5b942] sm:text-lg">
                          {m.year}
                        </span>
                        <span className="hidden size-1 rounded-full bg-white/20 sm:inline-block" />
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white/55">
                          {m.tag}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-bold tracking-tight text-white sm:text-lg">
                        {m.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-white/55 sm:text-[13.5px]">
                        {m.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SIGN-OFF — dark glass terminal
      ============================================================ */}
      <section
        aria-labelledby="signoff-title"
        className="relative isolate w-full overflow-hidden border-t border-white/[0.06]"
      >
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#141416]/85 backdrop-blur-xl">
            {/* Amber glow accents */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -left-24 -top-24 h-[320px] w-[320px] rounded-full bg-[#f5b942]/20 blur-[100px]" />
              <div className="absolute -bottom-24 -right-20 h-[300px] w-[300px] rounded-full bg-[#f5b942]/10 blur-[90px]" />
              <div
                className="absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #f5b942 1px, transparent 1px)",
                  backgroundSize: "56px 100%",
                  maskImage:
                    "radial-gradient(ellipse at center, black 20%, transparent 80%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, black 20%, transparent 80%)",
                }}
              />
              <div className="absolute left-4 top-4 size-6">
                <span className="absolute left-0 top-0 h-px w-6 bg-[#f5b942]/70" />
                <span className="absolute left-0 top-0 h-6 w-px bg-[#f5b942]/70" />
              </div>
              <div className="absolute bottom-4 right-4 size-6">
                <span className="absolute bottom-0 right-0 h-px w-6 bg-[#f5b942]/70" />
                <span className="absolute bottom-0 right-0 h-6 w-px bg-[#f5b942]/70" />
              </div>
            </div>

            <div className="relative grid grid-cols-1 gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
              {/* Left — statement */}
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/10 px-2.5 py-1 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)]">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/60" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#f5b942]" />
                  </span>
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#f5b942]">
                    Trusted by 500+ drivers
                  </span>
                </div>

                <h2
                  id="signoff-title"
                  className="mt-4 font-serif text-[clamp(1.8rem,4.6vw,3rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
                >
                  Experience the{" "}
                  <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                    difference
                  </span>
                  .
                </h2>

                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
                  Wherever your car is, we&apos;ll meet you there — with the
                  same certified mechanics and dealership-level expertise that
                  thousands of Dubai drivers already trust.
                </p>

                {/* Meta row */}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <RiStarFill key={i} className="size-3 text-[#f5b942]" />
                      ))}
                    </span>
                    <span className="text-white/80">5.0 rated</span>
                  </span>
                  <span className="size-1 rounded-full bg-white/25" />
                  <span className="inline-flex items-center gap-1.5 text-white/70">
                    <RiMapPinFill className="size-3 text-[#f5b942]" />
                    All {SiteConfig.serviceAreas.length} areas · {city}
                  </span>
                  <span className="size-1 rounded-full bg-white/25" />
                  <span className="inline-flex items-center gap-1.5 text-white/70">
                    <RiFlashlightFill className="size-3 text-[#f5b942]" />
                    {SiteConfig.responseTime} response
                  </span>
                </div>
              </div>

              {/* Right — CTAs */}
              <div className="lg:col-span-4 lg:justify-self-end">
                <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <Link
                    href={numberCallLink}
                    className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] px-6 text-sm font-bold text-[#1a1305] shadow-[0_0_28px_-4px_rgba(245,185,66,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_rgba(245,185,66,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                  >
                    <RiPhoneFill className="size-4" />
                    Call now
                    <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href={whatsappCallLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-bold text-white backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#f5b942]/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                  >
                    <RiWhatsappFill className="size-4 text-[#f5b942]" />
                    WhatsApp
                  </Link>
                </div>

                <p className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                  <RiCustomerServiceFill className="size-3 text-[#f5b942]" />
                  Round-the-clock support · {SiteConfig.country}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}