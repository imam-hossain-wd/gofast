// app/(marketing)/projects/page.tsx

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiFlashlightFill,
  RiTimeFill,
  RiCarFill,
  RiMapPinFill,
  RiGridFill,
  RiPhoneFill,
  RiVerifiedBadgeFill,
  RiStarFill,
  RiWhatsappFill,
  RiRadarFill,
  RiArrowDownSLine,
} from "@remixicon/react";

import { SiteConfig } from "@/config/siteConfig";
import { Project } from "@/types/project";
import ProjectCard from "@/components/shared/Card/ProjectCard";
import ProjectModal from "@/components/shared/Modal/ProjectModal";
import { projectData } from "@/data/ProjectData";

/* ============================================================
   Category grouping
   ============================================================ */
type Category = {
  id: string;
  label: string;
  blurb: string;
  icon: React.ElementType;
};

const CATEGORIES: Category[] = [
  {
    id: "Brake & Safety Systems",
    label: "Brake & safety systems",
    blurb: "ABS diagnostics, module repair, pad replacement",
    icon: RiFlashlightFill,
  },
  {
    id: "Electrical & Battery",
    label: "Electrical & battery",
    blurb: "Battery swaps, BMS resets, headlight restoration",
    icon: RiCarFill,
  },
  {
    id: "Climate Control",
    label: "Climate control",
    blurb: "AC compressors, gas refills, system overhauls",
    icon: RiTimeFill,
  },
  {
    id: "Engine Diagnostics",
    label: "Engine diagnostics",
    blurb: "No-start, misfires, cylinder head, compression",
    icon: RiRadarFill,
  },
  {
    id: "Preventative Maintenance",
    label: "Preventative maintenance",
    blurb: "Major service, cooling, routine care",
    icon: RiVerifiedBadgeFill,
  },
  {
    id: "Emergency Roadside",
    label: "Emergency roadside",
    blurb: "Belt snaps, parking-lot rescue, mobile dispatch",
    icon: RiMapPinFill,
  },
];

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

/* ============================================================
   Page
   ============================================================ */
export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const {
    city,
    responseTime,
    serviceAreas,
    displayNumber,
    numberCallLink,
    whatsappCallLink,
  } = SiteConfig;

  const openProject = (project: Project) => {
    const idx = projectData.findIndex((p) => p.id === project.id);
    setCurrentIndex(idx >= 0 ? idx : 0);
    setSelectedProject(project);
    document.body.style.overflow = "hidden";
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = "";
  };

  const navigateProject = (direction: "next" | "prev") => {
    if (direction === "next" && currentIndex < projectData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedProject(projectData[currentIndex + 1]);
    }
    if (direction === "prev" && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedProject(projectData[currentIndex - 1]);
    }
  };

  const featured = projectData[0];
  const rest = projectData.slice(1);

  return (
    <main className="relative w-full overflow-hidden bg-[#0a0a0b] text-white">
      {/* ============================================================
          MASTHEAD — editorial hero + log at a glance
      ============================================================ */}
      <section
        aria-labelledby="projects-title"
        className="relative isolate overflow-hidden"
      >
        <SectionBackdrop />

        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left — headline */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)] backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  Repair log · {city}
                </span>
              </div>

              <h1
                id="projects-title"
                className="mt-6 font-serif text-[clamp(2.4rem,6vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white"
              >
                Real repairs,
                <br />
                <span className="italic text-[#f5b942] drop-shadow-[0_0_30px_rgba(245,185,66,0.45)]">
                  documented
                </span>{" "}
                in full.
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55">
                {projectData.length} verified mobile repair cases from real
                drivers across {city} — each with full diagnostics, the exact
                parts used, and the outcomes we delivered.
              </p>

              {/* Trust chips */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {[
                  { icon: RiVerifiedBadgeFill, label: "Verified outcomes" },
                  { icon: RiFlashlightFill, label: "Full diagnostics" },
                  { icon: RiTimeFill, label: "Onsite repairs" },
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

            {/* Right — stat card */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -right-3 -top-3 hidden h-full w-full rounded-2xl border border-[#f5b942]/25 sm:block" />
                <div className="absolute -inset-6 -z-10 rounded-[36px] bg-[#f5b942]/[0.08] blur-3xl" />

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141416]/85 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                  <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-5 py-3">
                    <div className="flex items-center gap-2">
                      <RiRadarFill className="size-3.5 text-[#f5b942]" />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                        Log at a glance
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#f5b942]">
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#f5b942]/60" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[#f5b942]" />
                      </span>
                      Live
                    </span>
                  </div>

                  <dl className="divide-y divide-white/[0.06]">
                    {[
                      { label: "Cases", value: String(projectData.length) },
                      { label: "Categories", value: String(CATEGORIES.length) },
                      { label: "Coverage", value: `${serviceAreas.length}+` },
                      {
                        label: "Response",
                        value: responseTime.split(" ")[0],
                        sub: "min",
                      },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
                      >
                        <dt className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/45">
                          {s.label}
                        </dt>
                        <dd className="font-mono text-[15px] font-bold tabular-nums text-white">
                          {s.value}
                          {s.sub && (
                            <span className="ml-0.5 text-[11px] font-semibold text-white/50">
                              {s.sub}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-5 py-3">
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/50">
                      <RiMapPinFill className="size-3 text-[#f5b942]" />
                      {city}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#f5b942]">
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
          FEATURED CASE — asymmetric split
      ============================================================ */}
      <section className="relative isolate w-full overflow-hidden border-t border-white/[0.06]">
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  Featured case
                </span>
              </div>
              <h2 className="mt-5 font-serif text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white">
                The most recent{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                  repair
                </span>
                .
              </h2>
            </div>

            <div className="flex items-center gap-3 lg:col-span-5 lg:justify-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur">
                <RiFlashlightFill className="size-3 text-[#f5b942]" />
                <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-white/55">
                  Latest · {featured.area}
                </span>
              </span>
            </div>
          </div>

          {/* Featured split — image+title card + narrative panel */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            {/* Featured card (5 cols) */}
            <div className="lg:col-span-5">
              <ProjectCard
                project={featured}
                index={0}
                variant="featured"
                className="h-full"
              />
            </div>

            {/* Narrative panel (7 cols) */}
            <div className="lg:col-span-7">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#141416]/85 p-6 backdrop-blur-xl sm:p-8">
                {/* Corner crop marks */}
                <div className="pointer-events-none absolute right-3 top-3 size-6">
                  <span className="absolute right-0 top-0 h-px w-4 bg-[#f5b942]/60" />
                  <span className="absolute right-0 top-0 h-4 w-px bg-[#f5b942]/60" />
                </div>
                <div className="pointer-events-none absolute bottom-3 left-3 size-6">
                  <span className="absolute bottom-0 left-0 h-px w-4 bg-[#f5b942]/40" />
                  <span className="absolute bottom-0 left-0 h-4 w-px bg-[#f5b942]/40" />
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/10 px-2.5 py-1 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)]">
                    <RiFlashlightFill className="size-3 text-[#f5b942]" />
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#f5b942]">
                      Featured case · Case 01
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">
                    {featured.title}
                  </h3>

                  {featured.problemAnalysis && (
                    <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-white/55">
                      {featured.problemAnalysis
                        .split(". ")
                        .slice(0, 2)
                        .join(". ")}
                      .
                    </p>
                  )}
                </div>

                {/* Spec ledger */}
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/[0.08] pt-5 sm:grid-cols-4">
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Vehicle
                    </dt>
                    <dd className="mt-0.5 truncate text-[12.5px] font-bold text-white">
                      {featured.clientOverview?.carModel ?? "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Area
                    </dt>
                    <dd className="mt-0.5 truncate text-[12.5px] font-bold text-white">
                      {featured.area}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Response
                    </dt>
                    <dd className="mt-0.5 truncate text-[12.5px] font-bold text-white">
                      {featured.clientOverview?.responseTimeMinutes ?? 30} min
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
                      Completed
                    </dt>
                    <dd className="mt-0.5 truncate text-[12.5px] font-bold text-white">
                      {featured.clientOverview?.completionTimeHours ??
                        "Same day"}
                    </dd>
                  </div>
                </dl>

                {/* CTA row */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openProject(featured)}
                    className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-gradient-to-b from-[#f7c65a] to-[#e0a52e] px-5 text-sm font-bold text-[#1a1305] shadow-[0_0_24px_-4px_rgba(245,185,66,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_32px_-4px_rgba(245,185,66,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                  >
                    Read full case
                    <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <Link
                    href="/contact"
                    className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-bold text-white backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-[#f5b942]/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0b]"
                  >
                    Book similar fix
                    <RiArrowRightUpLine className="size-3.5 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          LOG — grouped by category
      ============================================================ */}
      <section className="relative isolate w-full overflow-hidden border-t border-white/[0.06]">
        <SectionBackdrop />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {/* Header */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#f5b942]/30 bg-[#f5b942]/[0.08] px-3 py-1 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-[#f5b942]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b942]">
                  Repair log
                </span>
              </div>
              <h2 className="mt-5 font-serif text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.04] tracking-[-0.025em] text-white">
                Every case,{" "}
                <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                  categorized
                </span>
                .
              </h2>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/55">
                Grouped the same way we dispatch — brake systems first, then
                electrical, climate, engine, maintenance, and emergency.
              </p>
            </div>

            {/* Stat rail */}
            <div className="grid grid-cols-3 divide-x divide-white/[0.08] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl lg:col-span-5">
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Cases
                </p>
                <p className="mt-1 font-serif text-lg font-bold leading-none text-white">
                  {String(projectData.length).padStart(2, "0")}
                </p>
              </div>
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Categories
                </p>
                <p className="mt-1 font-serif text-lg font-bold leading-none text-white">
                  {String(CATEGORIES.length).padStart(2, "0")}
                </p>
              </div>
              <div className="px-4 py-4 sm:px-5">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/45">
                  Areas
                </p>
                <p className="mt-1 font-serif text-lg font-bold leading-none text-white">
                  {serviceAreas.length}+
                </p>
              </div>
            </div>
          </div>

          {/* Category groups */}
          <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-16">
            {CATEGORIES.map((cat, catIdx) => {
              const Icon = cat.icon;
              const catProjects = rest.filter((p) => p.category === cat.id);
              if (catProjects.length === 0) return null;

              return (
                <div key={cat.id}>
                  {/* Category header */}
                  <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#f5b942]/25 bg-[#f5b942]/10 shadow-[0_0_20px_-6px_rgba(245,185,66,0.5)]">
                        <Icon className="size-5 text-[#f5b942]" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold tabular-nums text-[#f5b942]/60">
                            {String(catIdx + 1).padStart(2, "0")}
                          </span>
                          <h3 className="text-[14px] font-bold tracking-tight text-white sm:text-[15px]">
                            {cat.label}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-[11.5px] text-white/50">
                          {cat.blurb}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#f5b942]/25 bg-[#f5b942]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#f5b942] shadow-[0_0_16px_-4px_rgba(245,185,66,0.5)] sm:self-auto">
                      <span className="font-mono tabular-nums">
                        {String(catProjects.length).padStart(2, "0")}
                      </span>
                      cases
                    </span>
                  </div>

                  {/* Cards grid */}
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4">
                    {catProjects.map((project) => {
                      const globalIndex = projectData.findIndex(
                        (p) => p.id === project.id
                      );
                      return (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          index={globalIndex}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SIGN-OFF — glass terminal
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
                  Want your case{" "}
                  <span className="italic text-[#f5b942] drop-shadow-[0_0_24px_rgba(245,185,66,0.4)]">
                    featured
                  </span>
                  ?
                </h2>

                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-white/55 sm:text-[15px]">
                  Book a repair and join the {projectData.length} documented
                  cases from real drivers across {city}.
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
                </div>
              </div>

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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          MODAL
      ============================================================ */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          currentIndex={currentIndex}
          totalProjects={projectData.length}
          onClose={closeProject}
          onNavigate={navigateProject}
        />
      )}
    </main>
  );
}