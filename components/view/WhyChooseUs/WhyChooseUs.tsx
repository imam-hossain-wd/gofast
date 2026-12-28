// components/sections/WhyChooseUs.tsx

import Link from "next/link";
import {
  RiFlashlightFill,
  RiComputerLine,
  RiMoneyDollarCircleLine,
  Ri24HoursLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiArrowRightLine,
  RiCheckLine,
  RiToolsFill,
  RiBatteryChargeFill,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";

const BENEFITS = [
  {
    icon: RiFlashlightFill,
    title: "Rapid Onsite Response",
    description: "Fast mobile mechanic assistance, wherever you are.",
    featured: true,
  },
  {
    icon: RiMoneyDollarCircleLine,
    title: "Transparent Upfront Pricing",
    description: "Clear estimates with no surprise charges.",
    featured: true,
  },
  {
    icon: RiComputerLine,
    title: "Advanced Diagnostics",
    description: "Accurate fault detection for smarter repairs.",
  },
  {
    icon: Ri24HoursLine,
    title: "24/7 Emergency Support",
    description: "Reliable roadside assistance, day or night.",
  },
  {
    icon: RiTruckLine,
    title: "Convenient Doorstep Repairs",
    description: "Professional car repairs at your location.",
  },
  {
    icon: RiShieldCheckLine,
    title: "Quality Parts & Workmanship",
    description: "Quality components and careful repair work.",
  },
  {
    icon: RiToolsFill,
    title: "Experienced Auto Mechanics",
    description: "Skilled professionals for all-around car care.",
  },
  {
    icon: RiBatteryChargeFill,
    title: "Complete Automotive Solutions",
    description: "From battery replacement to mechanical repairs.",
  },
] as const;

export function WhyChooseUs() {
  const { city = "Dubai" } = SiteConfig || {};

  return (
    <section
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden bg-[#0a0a0b] py-8 text-white sm:py-20 lg:py-24"
    >
      {/* ==============================================================
          BACKGROUND — obsidian + amber aurora + grid + grain
      ============================================================== */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Radial obsidian vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_75%_at_50%_0%,#17130f_0%,#0a0a0b_55%,#060607_100%)]" />

        {/* Amber aurora — top center */}
        <div className="absolute -top-40 left-1/2 h-[560px] w-[880px] -translate-x-1/2 rounded-full bg-[#f5b942]/[0.12] blur-[150px]" />
        <div className="absolute top-[18%] right-[12%] h-[280px] w-[280px] rounded-full bg-[#f5b942]/[0.08] blur-[100px]" />

        {/* Masked blueprint grid */}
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

        {/* Film grain */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Top hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5b942]/30 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        {/* ============================================================
            HEADER — centered on mobile, left-aligned on desktop
        ============================================================ */}
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:max-w-2xl lg:text-left">
          <h2
            id="why-title"
            className="mt-4 text-balance font-serif text-[clamp(1.9rem,4.2vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white"
          >
            Car care made{" "}
            <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
              simple.
            </span>
            <br className="hidden sm:block" />
            Service you can trust.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/55 sm:text-base lg:mx-0">
            Expert mobile mechanics, honest pricing, and reliable car repairs
            delivered right to your location.
          </p>
        </div>

        {/* ============================================================
            BENTO GRID — 2 featured + 6 standard, strict alignment
        ============================================================ */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            const isFeatured = "featured" in benefit && benefit.featured;

            return (
              <article
                key={benefit.title}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#f5b942]/40 hover:bg-white/[0.05] hover:shadow-[0_0_36px_-8px_rgba(245,185,66,0.35)] ${
                  isFeatured ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                {/* Top accent line on hover */}
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#f5b942] to-transparent transition-transform duration-500 group-hover:scale-x-100" />

                {/* Icon tile */}
                <div
                  className={`flex shrink-0 items-center justify-center rounded-xl border border-[#f5b942]/25 bg-[#f5b942]/10 text-[#f5b942] shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)] transition-colors duration-300 group-hover:bg-[#f5b942]/15 ${
                    isFeatured ? "size-12" : "size-11"
                  }`}
                >
                  <Icon className={isFeatured ? "size-6" : "size-5"} />
                </div>

                {/* Title */}
                <h3
                  className={`mt-4 font-bold leading-snug tracking-tight text-white ${
                    isFeatured ? "text-lg sm:text-xl" : "text-base"
                  }`}
                >
                  {benefit.title}
                </h3>

                {/* Description */}
                <p
                  className={`mt-2 leading-relaxed text-white/55 ${
                    isFeatured ? "text-sm sm:text-[15px]" : "text-[13px]"
                  }`}
                >
                  {benefit.description}
                </p>

                {/* Bottom check — pushed to bottom for equal-height alignment */}
                <div className="mt-auto flex items-center gap-1.5 pt-5 text-[11px] font-semibold text-[#f5b942]">
                  <RiCheckLine className="size-3.5" />
                  <span>Our service promise</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* ============================================================
            TRUST BAR + CTA — dark glass strip
        ============================================================ */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl sm:flex-row sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-start">
            {[
              "Expert Mechanics",
              "Transparent Quotes",
              "Doorstep Convenience",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/85"
              >
                <span className="flex size-4 items-center justify-center rounded-full bg-[#f5b942]/15 shadow-[0_0_12px_-2px_rgba(245,185,66,0.6)]">
                  <RiCheckLine className="size-2.5 text-[#f5b942]" />
                </span>
                {item}
              </span>
            ))}
          </div>

          <Link
            href="/services"
            className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] px-6 text-sm font-bold text-[#1a1305] shadow-[0_0_28px_-4px_rgba(245,185,66,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_rgba(245,185,66,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b] sm:w-auto"
          >
            Explore our services
            <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Bottom hairline glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#f5b942]/30 to-transparent"
      />
    </section>
  );
}

export default WhyChooseUs;