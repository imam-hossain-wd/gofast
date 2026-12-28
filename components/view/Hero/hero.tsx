import Image from "next/image";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiShieldCheckFill,
  RiTimeFill,
  RiBatteryChargeFill,
  RiMapPinFill,
  RiFlashlightFill,
  RiCheckDoubleFill,
  RiSteering2Fill,
  RiToolsFill,
  RiRadarFill,
  RiPhoneFill,
  RiWhatsappFill,
} from "@remixicon/react";

import { banners } from "@/config/imageConfig";
import { SiteConfig } from "@/config/siteConfig";

/* ----------------------------------------------------------------
   DATA
---------------------------------------------------------------- */
const STATS = [
  { icon: RiTimeFill, value: "5–30", unit: "min", label: "Response time" },
  { icon: RiBatteryChargeFill, value: "100", unit: "%", label: "Genuine parts" },
  { icon: RiSteering2Fill, value: "90", unit: "%", label: "Onsite fix rate" },
] as const;

const TRUST = [
  "24/7 dispatch across Dubai",
  "No towing required — we come to you",
  "Transparent upfront pricing, zero surprises",
] as const;

const CAPABILITIES = [
  { icon: RiToolsFill, label: "Onsite diagnostics" },
  { icon: RiBatteryChargeFill, label: "Battery replacement" },
  { icon: RiShieldCheckFill, label: "Certified mechanics" },
  { icon: RiRadarFill, label: "Rapid dispatch" },
] as const;

/* ----------------------------------------------------------------
   HERO — "Midnight Dispatch" dark-first layout
---------------------------------------------------------------- */
export function Hero() {
  const {
    city,
    serviceAreas,
    displayNumber,
    numberCallLink,
    whatsappCallLink,
  } = SiteConfig;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#0a0a0b] text-white"
    >
      {/* ==============================================================
          BACKGROUND — layered obsidian + amber light
      ============================================================== */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Deep radial vignette base */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,#1a1614_0%,#0a0a0b_55%,#060607_100%)]" />

        {/* Amber aurora — top right, strong */}
        <div className="absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[#f5b942]/[0.18] blur-[160px]" />
        <div className="absolute top-[10%] right-[15%] h-[320px] w-[320px] rounded-full bg-[#f5b942]/[0.22] blur-[100px]" />

        {/* Cool counter-glow — bottom left */}
        <div className="absolute bottom-[-15%] left-[-8%] h-[520px] w-[520px] rounded-full bg-[#3b2f1a]/[0.6] blur-[150px]" />
        <div className="absolute bottom-[10%] left-[10%] h-[260px] w-[260px] rounded-full bg-[#f5b942]/[0.08] blur-[90px]" />

        {/* Blueprint grid — faint, masked */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #f5b942 1px, transparent 1px), linear-gradient(to bottom, #f5b942 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 130% 100% at 70% 10%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 130% 100% at 70% 10%, black 20%, transparent 75%)",
          }}
        />

        {/* Sweeping route arc */}
        <svg
          className="absolute inset-y-0 right-0 hidden h-full w-[58%] text-[#f5b942]/[0.28] lg:block"
          viewBox="0 0 700 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-60 740 C 160 680, 300 580, 400 380 S 600 80, 800 20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="8 12"
            strokeLinecap="round"
          />
          <path
            d="M-60 840 C 200 800, 380 640, 500 440 S 660 160, 860 80"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle cx="400" cy="380" r="5" fill="currentColor" />
          <circle cx="500" cy="440" r="3.5" fill="currentColor" fillOpacity="0.55" />
          <circle cx="600" cy="200" r="2.5" fill="currentColor" fillOpacity="0.4" />
        </svg>

        {/* Film grain overlay */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Top hairline light edge */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5b942]/40 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* ============================================================
            STATUS RAIL — glass pill
        ============================================================ */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 pb-2">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3.5 py-1.5 shadow-[0_0_24px_-6px_rgba(245,185,66,0.5)] backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/70" />
              <span className="relative inline-flex size-2 rounded-full bg-[#f5b942]" />
            </span>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
              Live dispatch · {city}
            </span>
          </div>

          <div className="hidden items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 md:flex">
            <span className="inline-flex items-center gap-1.5">
              <RiFlashlightFill className="size-3 text-[#f5b942]" />
              5–30 min arrival
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RiShieldCheckFill className="size-3 text-[#f5b942]" />
              Certified mechanics
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RiMapPinFill className="size-3 text-[#f5b942]" />
              {serviceAreas.length}+ areas
            </span>
          </div>
        </div>

        {/* ============================================================
            MAIN GRID
        ============================================================ */}
        <div className="grid grid-cols-1 items-center gap-10 pb-16 pt-4 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-12">
          {/* ---------------------------------------------------------
              MEDIA — cinematic dark card
          --------------------------------------------------------- */}
          <div className="relative order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Offset accent frame */}
              <div className="absolute -right-3 -top-3 h-full w-full rounded-[28px] border border-[#f5b942]/25 lg:-right-4 lg:-top-4" />

              {/* Amber bloom under card */}
              <div className="absolute -inset-8 -z-10 rounded-[40px] bg-[#f5b942]/[0.12] blur-3xl" />

              {/* Main media card */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#141416] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),0_0_0_1px_rgba(245,185,66,0.08)_inset]">
                <div className="relative aspect-[4/5] w-full sm:aspect-[5/4]">
                  <Image
                    src={banners?.hero}
                    alt="Certified mobile car mechanic repairing a vehicle on-site in Dubai"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />

                  {/* Cinematic vignette + amber rim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(245,185,66,0.18),transparent_70%)]" />

                  {/* Floating badge — top-left */}
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 shadow-[0_0_20px_-4px_rgba(245,185,66,0.5)] backdrop-blur-xl">
                    <RiTimeFill className="size-3.5 text-[#f5b942]" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                      5–30 min onsite
                    </span>
                  </div>

                  {/* Floating badge — bottom-right */}
                  <div className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 shadow-[0_0_20px_-4px_rgba(245,185,66,0.5)] backdrop-blur-xl">
                    <RiShieldCheckFill className="size-3.5 text-[#f5b942]" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                      ASE Certified
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating dispatch ticket — desktop */}
              <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#141416]/90 px-4 py-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:flex">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#f5b942]/15 shadow-[0_0_16px_-4px_rgba(245,185,66,0.6)]">
                  <RiRadarFill className="size-4.5 text-[#f5b942]" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                    Dispatch radius
                  </p>
                  <p className="text-sm font-bold text-white">
                    {serviceAreas.length}+ Dubai areas
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ---------------------------------------------------------
              COPY
          --------------------------------------------------------- */}
          <div className="order-2 lg:order-1 lg:col-span-7 lg:pr-8">
            {/* Kicker */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#f5b942]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#f5b942]">
                Mobile Car Repair &amp; Auto Mechanic · {city}
              </span>
            </div>

            {/* Headline */}
            <h1
              id="hero-title"
              className="mt-5 font-serif text-4xl font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              Car trouble?
              <br />
              We come to{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-[#f5b942] drop-shadow-[0_0_30px_rgba(245,185,66,0.45)]">
                  you
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 24"
                  className="absolute -bottom-1 left-0 z-0 h-3 w-full text-[#f5b942]/40"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 16 C 60 4, 120 22, 180 12 S 260 4, 298 14"
                    stroke="currentColor"
                    strokeWidth="7"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              <span className="text-white/45">in 5–30</span>{" "}
              <span className="text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.35)]">
                minutes.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/60 sm:text-base">
              Certified mobile mechanics and battery specialists across Dubai —
              dispatched to your door{" "}
              <span className="font-semibold text-white">
                24/7, any hour, any area
              </span>
              . No towing. No waiting rooms. Just a fix on-site.
            </p>

            {/* CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={numberCallLink}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] px-6 py-3 text-sm font-bold text-[#1a1305] shadow-[0_0_30px_-4px_rgba(245,185,66,0.65),0_10px_30px_-10px_rgba(245,185,66,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_40px_-4px_rgba(245,185,66,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
              >
                <RiPhoneFill className="size-4" />
                Call now · {displayNumber}
                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={whatsappCallLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-bold text-white backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#f5b942]/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
              >
                <RiWhatsappFill className="size-4 text-[#f5b942]" />
                WhatsApp dispatch
                <RiArrowRightUpLine className="size-4 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Trust checklist */}
            <ul className="mt-8 grid gap-2.5">
              {TRUST.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-start gap-2.5 text-[13px] font-medium text-white/85 sm:text-sm"
                >
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#f5b942]/15 shadow-[0_0_12px_-2px_rgba(245,185,66,0.6)]">
                    <RiCheckDoubleFill className="size-2.5 text-[#f5b942]" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            {/* Capability chips */}
            <ul className="mt-8 flex flex-wrap gap-2">
              {CAPABILITIES.map((c) => {
                const Icon = c.icon;
                return (
                  <li
                    key={c.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11.5px] font-semibold text-white/70 backdrop-blur transition-colors hover:border-[#f5b942]/40 hover:bg-white/[0.06] hover:text-white"
                  >
                    <Icon className="size-3.5 text-[#f5b942]" />
                    {c.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ============================================================
            INSTRUMENT CLUSTER — dark glass rail
        ============================================================ */}
        <div className="relative -mx-5 border-t border-white/[0.08] sm:-mx-8 lg:-mx-12">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="flex items-center gap-4 px-5 py-6 sm:px-8 lg:px-12"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[#f5b942]/20 bg-[#f5b942]/10 shadow-[0_0_24px_-6px_rgba(245,185,66,0.55)]">
                    <Icon className="size-5 text-[#f5b942]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-2xl font-bold leading-none text-white sm:text-3xl">
                      {s.value}
                      <span className="ml-1 text-xs font-semibold text-white/50 sm:text-sm">
                        {s.unit}
                      </span>
                    </p>
                    <p className="mt-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/45">
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom hairline glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f5b942]/35 to-transparent"
      />
    </section>
  );
}

export default Hero;