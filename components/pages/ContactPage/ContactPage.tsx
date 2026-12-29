// app/(marketing)/contact/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import {
  RiMapPinFill,
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiTimeFill,
  RiShieldCheckFill,
  RiCustomerServiceFill,
  RiPhoneFill,
  RiMailFill,
  RiWhatsappFill,
  RiNavigationFill,
  RiFlashlightFill,
  RiCheckDoubleFill,
  RiStarFill,
  RiVerifiedBadgeFill,
  RiRoadMapFill,
  RiMessageFill,
  RiUserFill,
  RiServiceFill,
  RiArrowDownSLine,
  RiRadarFill,
  RiCompass3Line,
  RiQuillPenLine,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";

const CHANNELS = [
  {
    icon: RiPhoneFill,
    label: "Emergency line",
    value: SiteConfig.displayNumber,
    href: SiteConfig.numberCallLink,
    description: "Instant dispatch · average response under 1 minute",
    primary: true,
  },
  {
    icon: RiWhatsappFill,
    label: "WhatsApp",
    value: "Chat now",
    href: SiteConfig.whatsappCallLink,
    description: "Send your location and issue for immediate help",
    external: true,
  },
  {
    icon: RiMailFill,
    label: "Email",
    value: SiteConfig.email,
    href: `mailto:${SiteConfig.email}`,
    description: "For non-urgent inquiries and quotations",
  },
  {
    icon: RiMapPinFill,
    label: "Dispatch base",
    value: SiteConfig.location,
    href: SiteConfig.GMB.mapsLink,
    description: "Jasmine Rd, Jabal Ali First · The Garden, Dubai",
    external: true,
  },
] as const;

const SERVICE_OPTIONS = [
  "Battery Replacement",
  "Jump Start",
  "Computer Diagnostic",
  "Alternator Repair",
  "Fuel Pump Repair",
  "Starter Motor Repair",
  "AC Repair",
  "Brake Pad Repair",
  "Other Emergency",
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

export default function ContactPage() {
  const {
    displayNumber,
    numberCallLink,
    whatsappCallLink,
    email,
    location,
    city,
    country,
    responseTime,
    GMB,
    serviceAreas,
    foundedYear,
    brandName,
  } = SiteConfig;

  return (
    <main className="relative w-full overflow-hidden bg-[#0a0a0b] text-white">
      {/* ============================================================
          MASTHEAD — editorial hero + live switchboard
      ============================================================ */}
      <section
        aria-labelledby="contact-title"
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
                  The switchboard · Contact
                </span>
              </div>

              <h1
                id="contact-title"
                className="mt-6 font-serif text-[clamp(2.4rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white"
              >
                One call.
                <br />
                A mechanic is{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_30px_rgba(245,185,66,0.45)]">
                  on the way
                </span>
                .
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
                Reach our emergency dispatch center in seconds. We send the
                nearest fully-equipped mobile repair van directly to your GPS
                location — anywhere in {city}, within{" "}
                <span className="font-semibold text-white">
                  {responseTime}
                </span>
                .
              </p>

              {/* Trust chips */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {[
                  { icon: RiTimeFill, label: "24/7 emergency line" },
                  { icon: RiShieldCheckFill, label: "No call-out fees" },
                  { icon: RiStarFill, label: "5.0 rated · 500+ drivers" },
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

            {/* Right — live switchboard panel */}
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
                        Live switchboard
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#f5b942]">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/60" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[#f5b942]" />
                      </span>
                      Online
                    </span>
                  </div>

                  {/* Primary call */}
                  <Link
                    href={numberCallLink}
                    className="group flex items-center gap-4 border-b border-white/[0.08] bg-[#f5b942]/[0.03] px-5 py-4 transition-colors hover:bg-[#f5b942]/[0.07]"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] text-[#1a1305] shadow-[0_0_24px_-4px_rgba(245,185,66,0.65)] transition-transform group-hover:scale-105">
                      <RiPhoneFill className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/50">
                        Emergency line · 24/7
                      </p>
                      <p className="mt-0.5 truncate font-serif text-base font-bold text-white">
                        {displayNumber}
                      </p>
                    </div>
                    <RiArrowRightLine className="size-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-[#f5b942]" />
                  </Link>

                  {/* WhatsApp */}
                  <Link
                    href={whatsappCallLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 border-b border-white/[0.08] px-5 py-3 transition-colors hover:bg-white/[0.02]"
                  >
                    <RiWhatsappFill className="size-4 text-[#f5b942]" />
                    <span className="text-[12.5px] font-semibold text-white/85">
                      WhatsApp dispatch
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/45">
                      ~1 min
                    </span>
                  </Link>

                  {/* Email */}
                  <Link
                    href={`mailto:${email}`}
                    className="group flex items-center gap-3 border-b border-white/[0.08] px-5 py-3 transition-colors hover:bg-white/[0.02]"
                  >
                    <RiMailFill className="size-4 text-[#f5b942]" />
                    <span className="truncate text-[12.5px] font-semibold text-white/85">
                      {email}
                    </span>
                    <RiArrowRightUpLine className="ml-auto size-3.5 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5b942]" />
                  </Link>

                  {/* Footer meta */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-3 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/45">
                    <span className="inline-flex items-center gap-1.5">
                      <RiCompass3Line className="size-3 text-[#f5b942]" />
                      {city}, {country}
                    </span>
                    <span className="size-1 rounded-full bg-white/15" />
                    <span className="inline-flex items-center gap-1.5">
                      <RiTimeFill className="size-3 text-[#f5b942]" />
                      {responseTime} onsite
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CHANNELS + MAP
      ============================================================ */}
      <section
        aria-labelledby="channels-title"
        className="relative isolate w-full overflow-hidden border-t border-white/[0.06]"
      >
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left — channel ledger */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  Reach us · Channels
                </span>
              </div>
              <h2
                id="channels-title"
                className="mt-5 font-serif text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
              >
                Reach us{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                  instantly
                </span>
                .
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/55">
                Every channel reaches a live dispatcher — no IVR, no bots, no
                queues.
              </p>

              {/* Ledger */}
              <ol className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {CHANNELS.map((c, i) => {
                  const Icon = c.icon;
                  const isPrimary = "primary" in c && c.primary;

                  return (
                    <li key={c.label}>
                      <Link
                        href={c.href}
                        {...("external" in c && c.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={
                          isPrimary
                            ? "group -mx-3 grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl border border-[#f5b942]/40 bg-[#f5b942]/[0.06] px-4 py-4 shadow-[0_0_24px_-8px_rgba(245,185,66,0.5)] transition-colors hover:bg-[#f5b942]/[0.10]"
                            : "group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-white/[0.02]"
                        }
                      >
                        <span className="font-mono text-[10.5px] font-bold tabular-nums text-[#f5b942]/70">
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        <div className="flex min-w-0 items-start gap-3">
                          <span
                            className={
                              isPrimary
                                ? "flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] text-[#1a1305] shadow-[0_0_20px_-4px_rgba(245,185,66,0.6)]"
                                : "flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#f5b942]/25 bg-[#f5b942]/10 shadow-[0_0_16px_-4px_rgba(245,185,66,0.5)]"
                            }
                          >
                            <Icon
                              className={
                                isPrimary
                                  ? "size-4"
                                  : "size-4 text-[#f5b942]"
                              }
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                              {c.label}
                            </p>
                            <p
                              className={
                                isPrimary
                                  ? "mt-0.5 truncate text-[14px] font-bold text-[#f5b942]"
                                  : "mt-0.5 truncate text-[14px] font-bold text-white"
                              }
                            >
                              {c.value}
                            </p>
                            <p className="mt-0.5 line-clamp-1 text-[11px] leading-relaxed text-white/45">
                              {c.description}
                            </p>
                          </div>
                        </div>

                        <RiArrowRightUpLine className="size-4 shrink-0 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f5b942]" />
                      </Link>
                    </li>
                  );
                })}
              </ol>

              {/* Response note */}
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 backdrop-blur">
                <RiFlashlightFill className="mt-0.5 size-3.5 shrink-0 text-[#f5b942]" />
                <p className="text-[11.5px] leading-relaxed text-white/60">
                  <span className="font-bold text-white">
                    Average response:
                  </span>{" "}
                  Under 1 minute on WhatsApp · {responseTime} onsite.
                </p>
              </div>
            </div>

            {/* Right — coordinates panel */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141416]/85 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                {/* Head rail */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <RiRoadMapFill className="size-3.5 text-[#f5b942]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      Dispatch base · Coordinates
                    </span>
                  </div>
                  <div className="hidden items-center gap-1.5 text-[10px] text-white/50 sm:flex">
                    <RiNavigationFill className="size-3 text-[#f5b942]" />
                    <span className="font-mono tabular-nums">
                      {GMB.latitude}, {GMB.longitude}
                    </span>
                  </div>
                </div>

                {/* Map viewport */}
                <div className="relative aspect-[4/3] w-full bg-[#0d0d0f] sm:aspect-[16/11]">
                  <div className="pointer-events-none absolute left-4 top-4 z-10 size-6">
                    <span className="absolute left-0 top-0 h-px w-5 bg-[#f5b942]/80" />
                    <span className="absolute left-0 top-0 h-5 w-px bg-[#f5b942]/80" />
                  </div>
                  <div className="pointer-events-none absolute bottom-4 right-4 z-10 size-6">
                    <span className="absolute bottom-0 right-0 h-px w-5 bg-[#f5b942]/80" />
                    <span className="absolute bottom-0 right-0 h-5 w-px bg-[#f5b942]/80" />
                  </div>

                  <iframe
                    title={`${brandName} location map`}
                    src={GMB.embedMap}
                    width="100%"
                    height="100%"
                    className="size-full"
                    style={{
                      border: 0,
                      filter:
                        "grayscale(0.4) invert(0.92) hue-rotate(180deg) contrast(1.1)",
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  {/* Floating base pin */}
                  <div className="pointer-events-none absolute -bottom-6 left-4 z-20 hidden max-w-xs lg:block">
                    <div className="rounded-xl border border-white/10 bg-[#141416]/95 p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                      <div className="flex items-start gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] text-[#1a1305] shadow-[0_0_16px_-4px_rgba(245,185,66,0.6)]">
                          <RiMapPinFill className="size-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
                            Base
                          </p>
                          <p className="mt-0.5 truncate text-[11.5px] font-bold text-white">
                            {location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer meta */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] bg-white/[0.02] px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <RiMapPinFill className="size-3 text-[#f5b942]" />
                    {location}, {city}
                  </span>
                  <span className="size-1 rounded-full bg-white/15" />
                  <span className="inline-flex items-center gap-1.5">
                    <RiTimeFill className="size-3 text-[#f5b942]" />
                    24/7 · {responseTime}
                  </span>
                  <span className="ml-auto">
                    <Link
                      href={GMB.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[#f5b942] hover:text-[#f5b942]/80"
                    >
                      Directions
                      <RiArrowRightUpLine className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          DISPATCH TERMINAL — form + side rail
      ============================================================ */}
      <section
        aria-labelledby="book-title"
        className="relative isolate w-full overflow-hidden border-t border-white/[0.06]"
      >
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {/* Section header */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  Book online · Dispatch terminal
                </span>
              </div>
              <h2
                id="book-title"
                className="mt-5 font-serif text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
              >
                Book a mechanic{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                  in minutes
                </span>
                .
              </h2>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/55">
                Fill in the form — our dispatch team contacts you within one
                minute to confirm vehicle details, pricing, and ETA.
              </p>
            </div>

            {/* Stat rail */}
            <div className="grid grid-cols-3 divide-x divide-white/[0.08] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:col-span-5">
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Response
                </p>
                <p className="mt-1 font-serif text-base font-bold leading-none text-white sm:text-lg">
                  {responseTime}
                </p>
              </div>
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Coverage
                </p>
                <p className="mt-1 font-serif text-base font-bold leading-none text-white sm:text-lg">
                  {serviceAreas.length}+
                </p>
              </div>
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Since
                </p>
                <p className="mt-1 font-serif text-base font-bold leading-none text-white sm:text-lg">
                  {foundedYear}
                </p>
              </div>
            </div>
          </div>

          {/* Terminal frame */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-[#141416]/85 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Form */}
              <div className="relative lg:col-span-7 lg:border-r lg:border-white/[0.08]">
                {/* Form head */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3 sm:px-6">
                  <div className="flex items-center gap-2">
                    <RiMessageFill className="size-3.5 text-[#f5b942]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      Send us a message
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/50">
                    <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_2px_rgba(52,211,153,0.5)]" />
                    1-min reply
                  </span>
                </div>

                <form className="space-y-5 p-5 sm:p-6 lg:p-7">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field icon={RiUserFill} label="Full name" id="name">
                      <input
                        id="name"
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Ahmed Al Maktoum"
                        className="h-10 w-full border-0 bg-transparent text-[13.5px] font-medium text-white outline-none placeholder:text-white/30"
                      />
                    </Field>
                    <Field icon={RiPhoneFill} label="Phone" id="phone">
                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        required
                        autoComplete="tel"
                        placeholder="+971 50 000 0000"
                        className="h-10 w-full border-0 bg-transparent text-[13.5px] font-medium text-white outline-none placeholder:text-white/30"
                      />
                    </Field>
                  </div>

                  <Field icon={RiMailFill} label="Email (optional)" id="email">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="h-10 w-full border-0 bg-transparent text-[13.5px] font-medium text-white outline-none placeholder:text-white/30"
                    />
                  </Field>

                  <Field icon={RiServiceFill} label="Service needed" id="service">
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        required
                        className="h-10 w-full cursor-pointer appearance-none border-0 bg-transparent pr-6 text-[13.5px] font-medium text-white outline-none [&>option]:bg-[#141416] [&>option]:text-white"
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <RiArrowDownSLine className="pointer-events-none absolute right-0 top-1/2 size-3.5 -translate-y-1/2 text-white/40" />
                    </div>
                  </Field>

                  <Field icon={RiMessageFill} label="Message" id="message">
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Describe the issue or your exact location…"
                      className="w-full resize-none border-0 bg-transparent pt-2.5 text-[13.5px] font-medium text-white outline-none placeholder:text-white/30"
                    />
                  </Field>

                  <button
                    type="submit"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] text-sm font-bold text-[#1a1305] shadow-[0_0_28px_-4px_rgba(245,185,66,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_rgba(245,185,66,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                  >
                    <RiFlashlightFill className="size-4" />
                    Request mechanic
                    <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <p className="text-center text-[10.5px] leading-relaxed text-white/45">
                    Or call{" "}
                    <span className="font-bold text-white">
                      {displayNumber}
                    </span>{" "}
                    · 24/7 emergency line
                  </p>
                </form>
              </div>

              {/* Side rail */}
              <aside className="relative lg:col-span-5">
                <div className="flex h-full flex-col">
                  {/* Field report quote */}
                  <figure className="border-b border-white/[0.08] p-5 sm:p-6">
                    <RiQuillPenLine className="size-4 text-[#f5b942]" />
                    <blockquote className="mt-2 font-serif text-[15px] italic leading-snug text-white">
                      &ldquo;Fast, professional, and honest. The mechanic
                      arrived within 15 minutes and fixed everything on the
                      spot.&rdquo;
                    </blockquote>
                    <figcaption className="mt-3 flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <RiStarFill key={i} className="size-2.5 text-[#f5b942]" />
                        ))}
                      </div>
                      <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-white/50">
                        Ahmed A. · Dubai Marina
                      </span>
                    </figcaption>
                  </figure>

                  {/* Guarantee list */}
                  <div className="border-b border-white/[0.08] p-5 sm:p-6">
                    <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                      What every booking includes
                    </p>
                    <ul className="mt-3 space-y-2">
                      {[
                        "Instant confirmation within 1 minute",
                        "No call-out or hidden fees",
                        "Genuine parts · 12–24 mo warranty",
                        "ASE-certified multi-brand mechanics",
                      ].map((f, i) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-[12px] leading-relaxed"
                        >
                          <span className="mt-0.5 font-mono text-[9.5px] font-bold tabular-nums text-[#f5b942]/60">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <RiCheckDoubleFill className="mt-0.5 size-3 shrink-0 text-[#f5b942]" />
                          <span className="text-white/60">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Alternate CTAs */}
                  <div className="grid grid-cols-2 divide-x divide-white/[0.08] border-b border-white/[0.08]">
                    <Link
                      href={numberCallLink}
                      className="group flex flex-col gap-1.5 p-5 transition-colors hover:bg-white/[0.02]"
                    >
                      <RiPhoneFill className="size-4 text-[#f5b942]" />
                      <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-white/45">
                        Prefer to call?
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-white">
                        Call now
                        <RiArrowRightUpLine className="size-3 text-[#f5b942] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                    <Link
                      href={whatsappCallLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col gap-1.5 p-5 transition-colors hover:bg-white/[0.02]"
                    >
                      <RiWhatsappFill className="size-4 text-[#f5b942]" />
                      <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-white/45">
                        Prefer to chat?
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-white">
                        WhatsApp
                        <RiArrowRightUpLine className="size-3 text-[#f5b942] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </div>

                  {/* Live dispatch footer */}
                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 bg-white/[0.02] px-5 py-3.5 sm:px-6">
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/60" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[#f5b942]" />
                      </span>
                      Live dispatch
                    </span>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/45">
                      <RiShieldCheckFill className="size-3 text-[#f5b942]" />
                      100% verified
                    </span>
                  </div>
                </div>
              </aside>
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
              {/* Left */}
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/10 px-2.5 py-1 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)]">
                  <RiVerifiedBadgeFill className="size-3 text-[#f5b942]" />
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#f5b942]">
                    Available 24/7
                  </span>
                </div>

                <h2
                  id="signoff-title"
                  className="mt-4 font-serif text-[clamp(1.8rem,4.6vw,3rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white"
                >
                  Need help now?{" "}
                  <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                    We&apos;re ready
                  </span>
                  .
                </h2>

                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
                  Our dispatch team is on standby around the clock. Your car,
                  our mechanics — anywhere in {city}.
                </p>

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
                    All {serviceAreas.length} areas · {city}
                  </span>
                  <span className="size-1 rounded-full bg-white/25" />
                  <span className="inline-flex items-center gap-1.5 text-white/70">
                    <RiTimeFill className="size-3 text-[#f5b942]" />
                    {responseTime} response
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
                    {displayNumber}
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
                  Round-the-clock · {country}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ============================================================
    SUB-COMPONENT: Field
============================================================ */
function Field({
  icon: Icon,
  label,
  id,
  children,
}: {
  icon: React.ElementType;
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur transition-colors focus-within:border-[#f5b942]/60 focus-within:bg-[#f5b942]/[0.04]">
      <label
        htmlFor={id}
        className="absolute left-10 top-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white/40 transition-colors group-focus-within:text-[#f5b942]"
      >
        {label}
      </label>
      <div className="flex items-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center pt-3.5">
          <Icon className="size-3.5 text-white/40 transition-colors group-focus-within:text-[#f5b942]" />
        </div>
        <div className="min-w-0 flex-1 pt-4">{children}</div>
      </div>
    </div>
  );
}