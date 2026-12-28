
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
  },
  {
    icon: RiComputerLine,
    title: "Advanced Diagnostics",
    description: "Accurate fault detection for smarter repairs.",
  },
  {
    icon: RiMoneyDollarCircleLine,
    title: "Transparent Upfront Pricing",
    description: "Clear estimates with no surprise charges.",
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
      className="relative isolate overflow-hidden bg-background py-8"
    >
      {/* Subtle background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 right-0 size-80 rounded-full bg-primary/[0.07] blur-[100px]" />
        <div className="absolute -bottom-32 left-0 size-72 rounded-full bg-primary/[0.05] blur-[100px]" />
      </div>

      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto w-[90%] text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            Why Drivers Choose Us · {city}
          </span>

          <h2
            id="why-title"
            className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[42px]"
          >
            Car Care Made{" "}
            <span className="text-primary">Simple.</span>
            <br className="hidden sm:block" />
            Service You Can Trust.
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Expert mobile mechanics, honest pricing and reliable car repairs
            delivered right to your location.
          </p>
        </div>

        {/* Benefit cards */}
        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">

          {BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group relative flex min-w-0 flex-col rounded-2xl border border-border/80 bg-card/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/[0.06] sm:p-5 lg:p-6"
              >
                {/* Icon */}
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-white transition-all duration-300  sm:size-11">
                  <Icon className="size-5" />
                </div>

                {/* Content */}
                <h3 className="mt-4 text-sm font-bold leading-snug text-foreground sm:text-base">
                  {benefit.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {benefit.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-4 flex items-center gap-1.5 text-[10px] font-semibold text-primary sm:text-xs">
                  <RiCheckLine className="size-3.5" />
                  <span>Our service promise</span>
                </div>

                {/* Hover accent */}
                <span className="absolute inset-x-4 bottom-0 h-[2px] origin-left scale-x-100 rounded-full bg-primary transition-transform duration-300 sm:inset-x-6" />
              </article>
            );
          })}

        </div>

        {/* Compact trust & CTA */}
        <div className="mx-auto mt-6 flex max-w-5xl flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card/70 p-4 sm:mt-8 sm:flex-row sm:px-6 sm:py-5">

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-start">
            {[
              "Expert Mechanics",
              "Transparent Quotes",
              "Doorstep Convenience",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground sm:text-xs"
              >
                <RiCheckLine className="size-3.5 text-primary" />
                {item}
              </span>
            ))}
          </div>

          <Link
            href="/services"
            className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:brightness-110 sm:w-auto"
          >
            Explore Our Services
            <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
