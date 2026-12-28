// app/(marketing)/_components/who-we-are.tsx

import Link from "next/link";
import Image from "next/image";
import {
    RiArrowRightLine,
    RiArrowRightUpLine,
    RiShieldCheckFill,
    RiTimeFill,
    RiUserStarFill,
    RiMapPinFill,
    RiCheckLine,
    RiBatteryChargeFill,
    RiVerifiedBadgeFill,
    RiFlashlightFill,
    RiPhoneFill,
    RiStarFill,
    RiToolsFill,
    RiCustomerServiceFill,
    RiDoubleQuotesL,
    RiArrowDownLine,
} from "@remixicon/react";
import { SiteConfig } from "@/config/siteConfig";
import { aboutUs } from "@/data/businessInfo";
import { banners} from "@/config/imageConfig";

const HIGHLIGHTS = [
    {
        icon: RiTimeFill,
        value: "5–30",
        unit: "min",
        label: "Response Time",
    },
    {
        icon: RiUserStarFill,
        value: "500+",
        unit: "",
        label: "Happy Drivers",
    },
    {
        icon: RiMapPinFill,
        value: "16+",
        unit: "",
        label: "Service Areas",
    },
    {
        icon: RiShieldCheckFill,
        value: "100%",
        unit: "",
        label: "Guaranteed Work",
    },
];

const CORE_VALUES = [
    {
        icon: RiToolsFill,
        title: "Certified Technicians",
        description:
            "Multi-brand ASE-trained mechanics with years of hands-on expertise.",
        stat: "15+ yrs",
        statLabel: "avg experience",
    },
    {
        icon: RiFlashlightFill,
        title: "Dealer-Grade Equipment",
        description:
            "State-of-the-art diagnostic scanners and specialized tools on every van.",
        stat: "90%",
        statLabel: "onsite fix rate",
    },
    {
        icon: RiBatteryChargeFill,
        title: "Genuine OEM Parts",
        description:
            "Only authentic Varta, Amaron & ACDelco batteries and components.",
        stat: "100%",
        statLabel: "genuine parts",
    },
    {
        icon: RiCustomerServiceFill,
        title: "24/7 Emergency Coverage",
        description:
            "Dedicated rescue teams operating round-the-clock, all year long.",
        stat: "365",
        statLabel: "days open",
    },
];

export default function WhoWeAre() {
    const { foundedYear, brandName, city } = SiteConfig;

    return (
        <section className="relative overflow-hidden bg-background py-10">
            {/* ============================================================
                BACKGROUND — Layered editorial atmosphere
            ============================================================ */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-40 top-1/4 h-[600px] w-[600px] rounded-full bg-primary/[0.05] blur-[140px]" />
                <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-primary/[0.04] blur-[120px]" />

                <div
                    className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
                    style={{
                        backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                        backgroundSize: "80px 80px",
                        maskImage:
                            "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 70% 60% at 50% 40%, black 20%, transparent 75%)",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* ============================================================
                    PART 1 — IMAGE + MANIFESTO SPREAD
                ============================================================ */}
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">

                    {/* LEFT: Layered image composition (5 cols) */}
                    <div className="relative order-2 lg:order-1 lg:col-span-5">
                        <div className="relative mx-auto max-w-md lg:max-w-none">

                            {/* Decorative dotted ring behind */}
                            <div className="pointer-events-none absolute -inset-6 hidden lg:block">
                                <div className="absolute inset-0 rounded-[2.5rem] border border-dashed border-primary/15" />
                            </div>

                            {/* Offset accent frame */}
                            <div className="absolute -left-3 -top-3 hidden h-full w-full rounded-3xl border-2 border-primary/25 sm:block" />

                            {/* Main image */}
                            <div className="relative aspect-[4/5] w-full overflow-hidden rounded bg-muted shadow-2xl shadow-primary/10">
                                <Image
                                    src={banners?.aboutUs}
                                    alt={`Certified mobile car mechanic team in ${city}`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                                {/* Corner marks */}
                                <div className="pointer-events-none absolute left-4 top-4">
                                    <div className="absolute left-0 top-0 h-px w-8 bg-primary/70" />
                                    <div className="absolute left-0 top-0 h-8 w-px bg-primary/70" />
                                </div>

                                {/* Top-right rating badge */}
                                <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 backdrop-blur-md">
                                    <div className="flex items-center gap-1.5">
                                        <RiStarFill className="size-3 text-primary" />
                                        <span className="text-[10px] font-bold text-white">
                                            5.0
                                        </span>
                                        <span className="text-[9px] text-white/60">
                                            rating
                                        </span>
                                    </div>
                                </div>

                                {/* Bottom: Certified team label */}
                                <div className="absolute inset-x-0 bottom-0 p-5">
                                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-md">
                                        <RiVerifiedBadgeFill className="size-3.5 text-primary" />
                                        <span className="text-[10px] font-bold uppercase tracking-wider text-white">
                                            Certified Team
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating: Founded since badge */}
                            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-border bg-card p-3.5 shadow-xl shadow-black/[0.08] dark:shadow-black/40 sm:-left-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary">
                                        <RiShieldCheckFill className="size-5 text-primary-foreground" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                                            Trusted Since
                                        </p>
                                        <p className="text-lg font-black leading-none text-foreground">
                                            {foundedYear}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating: 24/7 circular badge */}
                            <div className="absolute -right-3 -top-3 hidden size-24 flex-col items-center justify-center rounded-full border-4 border-background bg-foreground text-center shadow-xl sm:-right-5 sm:-top-5 sm:flex">
                                <span className="text-[9px] font-bold uppercase tracking-wider text-background/60">
                                    Serving
                                </span>
                                <span className="text-lg font-black leading-none text-background">
                                    Dubai
                                </span>
                                <span className="text-[9px] font-bold uppercase tracking-wider text-background/60">
                                    24/7
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: Manifesto content (7 cols) */}
                    <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
                        {/* Headline with serif italic accent */}
                        <h2 className="text-[2.2rem] font-bold leading-[1.02] -tracking-[0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                            Dubai's Most{" "}
                            <span className="relative inline-block">
                                <span className="relative z-10 italic text-primary">
                                    Trusted
                                </span>
                                <svg
                                    className="absolute -bottom-1.5 left-0 h-3 w-full text-primary/25"
                                    viewBox="0 0 300 12"
                                    fill="none"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M3 9C60 3 140 2 297 6"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </span>{" "}
                            Mobile Car Repair Team
                        </h2>

                        {/* Pull-quote block — premium editorial moment */}
                        <div className="relative mt-8 max-w-2xl">
                            <RiDoubleQuotesL
                                className="absolute -left-2 -top-4 size-8 text-primary/15"
                                aria-hidden="true"
                            />
                            <p className="pl-6 font-serif text-base italic leading-relaxed text-foreground/90 sm:text-lg">
                                A fully equipped garage on wheels — dispatched
                                directly to your exact GPS location, wherever
                                you are in Dubai.
                            </p>
                        </div>

                        {/* Body paragraphs */}
                        <div className="mt-6 space-y-4">
                            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                                {aboutUs.para1}
                            </p>
                            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                                {aboutUs.para2}
                            </p>
                        </div>

                        {/* Mini stat strip — inline proof points */}
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-border/60 py-4">
                            {[
                                { value: `${foundedYear}`, label: "Founded" },
                                { value: "500+", label: "Drivers helped" },
                                { value: "16+", label: "Areas covered" },
                                { value: "24/7", label: "Dispatch" },
                            ].map((stat, i) => (
                                <div key={i} className="flex items-baseline gap-1.5">
                                    <span className="text-lg font-black leading-none text-foreground">
                                        {stat.value}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}