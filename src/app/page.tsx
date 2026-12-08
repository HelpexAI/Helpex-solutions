import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig, promotionalDiscount, verticalVisibility } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import FaqAccordion from "@/components/FaqAccordion";
import {
  UtensilsCrossed,
  Stethoscope,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Flame,
  Check,
  Mail,
  MapPin,
  ExternalLink,
  QrCode,
  Bot,
  PackageCheck,
  GraduationCap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "HelpexAI Solutions | Bespoke Web Development & Business Automation Agency",
  description: verticalVisibility.clinics
    ? "We design, build, and deploy custom standalone websites with WhatsApp ordering and appointment triage for restaurants, cafes, and medical clinics. Zero ongoing commission."
    : "We design, build, and deploy custom standalone websites with WhatsApp ordering, table QR menus, inventory management, and AI receptionists for restaurants and cafes.",
};

export default function MasterAgencyHomePage() {
  const generalWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I'm interested in hiring your agency for custom web development and automation.`
  );

  return (
    <div className="flex flex-col w-full">
      {/* 1. Studio Light-First Split Hero Section */}
      <section className="relative overflow-hidden -mt-20 pt-40 pb-24 sm:-mt-24 sm:pt-56 sm:pb-32 bg-gradient-to-br from-[#F2F5FA] via-[#FFFFFF] to-[#E6EDF7] dark:from-[#07080B] dark:via-[#0B1220] dark:to-[#0F172A]">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-primary-500/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 text-left">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[52px] leading-[1.1]">
                Digital systems that turn
                <br />
                visitors into{" "}
                <span className="font-bold text-primary-500 dark:text-primary-400">
                  direct revenue
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {verticalVisibility.clinics
                  ? "We design and launch high-speed websites with WhatsApp ordering, table QR menus, inventory dashboards, AI receptionists, and clinic booking portals — built to help you keep 100% of every sale."
                  : "We design and launch high-speed restaurant websites with WhatsApp ordering, table QR menus, inventory dashboards, and AI receptionists — built to help you keep 100% of every sale."}
              </p>

              {/* Pill Action CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#verticals"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-brand-surface hover:border-primary-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all"
                >
                  <span>View Services</span>
                  <ArrowRight className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right Relevant Product Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                {/* Ambient studio shadow */}
                <div
                  className="absolute -bottom-6 left-8 right-8 h-10 rounded-full bg-slate-900/15 dark:bg-black/50 blur-xl"
                  aria-hidden="true"
                />

                {/* Angled SaaS / Restaurant Platform Showcase */}
                <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-[#0A192F] p-7 sm:p-9 shadow-[0_24px_60px_-15px_rgba(24,82,155,0.35)] overflow-hidden">
                  {/* Abstract Cobalt Blue Wave Glow */}
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                    viewBox="0 0 600 420"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="heroWaveGlow" cx="75%" cy="45%" r="65%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#18529b" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="600" height="420" fill="url(#heroWaveGlow)" />
                    <path
                      d="M-40 310 C 120 220, 260 360, 420 220 C 510 140, 580 150, 640 110"
                      stroke="#60A5FA"
                      strokeOpacity="0.45"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M-20 350 C 140 260, 290 390, 460 250 C 540 185, 600 185, 650 155"
                      stroke="#93C5FD"
                      strokeOpacity="0.25"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Mock Top Navigation Bar */}
                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                      <span className="ml-2 text-[11px] font-semibold tracking-wide text-blue-200/80">
                        helpexai-digital-suite
                      </span>
                    </div>
                    <span className="rounded-full bg-primary-500 px-3 py-1 text-[10px] font-bold !text-white shadow-sm">
                      0% Commission
                    </span>
                  </div>

                  {/* Screen Main Content */}
                  <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                    <div className="sm:col-span-7">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-blue-200 border border-white/10">
                        <UtensilsCrossed className="h-3 w-3" />
                        {verticalVisibility.clinics ? "Restaurants & Clinics Suite" : "Restaurant Digital Suite"}
                      </span>
                      <h2 className="mt-3 text-xl sm:text-2xl font-bold text-white leading-snug">
                        {verticalVisibility.clinics
                          ? "Ordering, Triage, Inventory & AI."
                          : "Menu, Inventory & AI Receptionist."}
                      </h2>
                      <p className="mt-2 text-xs text-blue-100/80 leading-relaxed">
                        {verticalVisibility.clinics
                          ? "Direct WhatsApp ordering, clinic pre-triage booking, live stock control, and QR menus on cloud edge."
                          : "Direct WhatsApp ordering, live stock control, and table QR menus running on sub-second cloud edge."}
                      </p>

                      <div className="mt-4 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-3.5 py-1.5 text-[11px] font-bold !text-white">
                          Live WhatsApp Flow
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>

                    {/* Mini Interactive Feature Cards */}
                    <div className="sm:col-span-5 space-y-2.5">
                      <div className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-md p-3">
                        <div className="flex items-center justify-between text-[11px] font-bold text-white">
                          <span className="flex items-center gap-1.5">
                            <QrCode className="h-3.5 w-3.5 text-blue-300" />
                            Table QR Ordering
                          </span>
                          <span className="text-[10px] text-blue-200">&lt;200ms</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                          <div className="h-full w-4/5 rounded-full bg-blue-400" />
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-md p-3">
                        <div className="flex items-center justify-between text-[11px] font-bold text-white">
                          <span className="flex items-center gap-1.5">
                            <PackageCheck className="h-3.5 w-3.5 text-blue-300" />
                            Inventory Sync
                          </span>
                          <span className="text-[10px] text-blue-200">In Stock</span>
                        </div>
                        <div className="mt-1 text-[10px] text-blue-100/75">
                          Real-time admin stock control
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-md p-3">
                        <div className="flex items-center justify-between text-[11px] font-bold text-white">
                          <span className="flex items-center gap-1.5">
                            <Bot className="h-3.5 w-3.5 text-blue-300" />
                            AI Receptionist
                          </span>
                          <span className="rounded bg-blue-400/20 px-1.5 py-0.5 text-[9px] text-blue-200">
                            24/7
                          </span>
                        </div>
                        <div className="mt-1 text-[10px] text-blue-100/75">
                          Instant menu &amp; order assistance
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trusted Brands Strip (Matching Reference Layout) */}
      <section className="bg-white dark:bg-brand-surface border-y border-slate-200/80 dark:border-brand-border py-7">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="shrink-0 text-sm font-bold leading-snug text-slate-700 dark:text-slate-300">
              Trusted by
              <br className="hidden md:inline" /> the best
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 items-center flex-1 md:pl-8">
              {/* Brand 1: Cheezious Demo */}
              <div className="flex items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-500/15 text-amber-600 font-black text-xs">
                  C
                </span>
                <span className="text-sm font-black tracking-tight text-slate-800 dark:text-slate-200">
                  CHEEZIOUS
                </span>
              </div>

              {/* Brand 2: Royal Bistro */}
              <div className="flex items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary-500 text-primary-500 font-bold text-[10px]">
                  RB
                </span>
                <span className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-200">
                  Royal Bistro
                </span>
              </div>

              {/* Brand 3: Crust & Craft */}
              <div className="flex items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
                <span className="text-sm font-black tracking-tight text-red-600 dark:text-red-400">
                  Crust<span className="text-slate-800 dark:text-slate-200">&amp;Craft</span>
                </span>
              </div>

              {/* Brand 4: Spice Route */}
              <div className="flex items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
                <span className="h-2.5 w-2.5 rounded-full bg-primary-500" />
                <span className="text-sm font-semibold tracking-wide text-slate-700 dark:text-slate-300">
                  spiceroute
                </span>
              </div>

              {/* Brand 5: Urban Karahi */}
              <div className="flex items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
                <span className="rounded bg-slate-900 dark:bg-slate-200 px-1.5 py-0.5 text-[10px] font-black text-white dark:text-slate-900">
                  UK
                </span>
                <span className="text-sm font-extrabold tracking-tight text-slate-800 dark:text-slate-200">
                  UrbanKarahi
                </span>
              </div>

              {/* Brand 6: BrewHouse */}
              <div className="flex items-center justify-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity">
                <span className="text-sm font-black tracking-widest uppercase text-primary-500 dark:text-primary-400">
                  BREW<span className="font-medium text-slate-600 dark:text-slate-400">CO</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vertical Selector Section */}
      <section id="verticals" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-brand-dark border-b border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-1 text-xs font-semibold text-primary-500 dark:text-primary-400">
              <span>Industry-Tailored Engineering</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
              Choose Your Industry Solution
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400">
              Each vertical features bespoke workflows engineered specifically for that industry’s operations and customer journey.
            </p>
          </div>

          {/* Industry Vertical Cards */}
          <div
            className={`mt-12 grid grid-cols-1 gap-8 mx-auto items-stretch ${
              verticalVisibility.clinics && verticalVisibility.fyp
                ? "lg:grid-cols-2 max-w-5xl"
                : verticalVisibility.clinics || verticalVisibility.fyp
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2 max-w-5xl"
            }`}
          >
            {/* Card 1: Restaurants & Food */}
            <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-7 sm:p-9 shadow-sm transition-all duration-300 hover:border-primary-500/70 hover:shadow-xl hover:shadow-primary-500/10">
              {promotionalDiscount.active && (
                <div className="absolute -top-3.5 left-8 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-brand-dark shadow-md flex items-center gap-1">
                  <Flame className="h-3 w-3 fill-brand-dark" />
                  <span>40% Launch Discount Active</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 group-hover:bg-primary-500 group-hover:!text-white transition-all">
                    <UtensilsCrossed className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-brand-elevated border border-slate-200 dark:border-brand-border px-3 py-1 text-xs font-bold text-slate-600 dark:text-slate-400">
                    Restaurants &amp; Cafes
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                  Restaurants, Cafes &amp; Bakeries
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  Direct ordering websites with table QR codes, inventory management, AI receptionist, and instant WhatsApp checkout. Eliminate Foodpanda commissions.
                </p>

                <div className="mt-6 rounded-2xl border border-slate-200/80 dark:border-brand-border/80 bg-slate-50 dark:bg-brand-dark/60 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                    Included Capabilities:
                  </div>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>Dynamic visual food menu &amp; deals</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>Table QR code ordering for dine-in guests</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>Admin panel, inventory &amp; optional AI receptionist</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>0% food commission · Keep 100% of revenue</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Packages From:</span>
                  <span className="text-2xl font-extrabold text-slate-950 dark:text-white">
                    {promotionalDiscount.active ? "PKR 3,000" : "PKR 5,000"}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">One-Time Project Fee</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-brand-border">
                <Link
                  href="/restaurants"
                  className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 py-3.5 px-5 text-sm font-bold !text-white transition-all shadow-md shadow-primary-500/20"
                >
                  <span>Explore Restaurant Solutions &amp; Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Card 2: Medical & Dental Clinics */}
            {verticalVisibility.clinics && (
              <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-7 sm:p-9 shadow-sm transition-all duration-300 hover:border-primary-500/70 hover:shadow-xl hover:shadow-primary-500/10">
                <div className="absolute -top-3.5 left-8 rounded-full bg-primary-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider !text-white shadow-md flex items-center gap-1">
                  <Sparkles className="h-3 w-3 fill-white" />
                  <span>Healthcare Vertical</span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 group-hover:bg-primary-500 group-hover:!text-white transition-all">
                      <Stethoscope className="h-7 w-7" />
                    </div>
                    <span className="rounded-full bg-slate-100 dark:bg-brand-elevated border border-slate-200 dark:border-brand-border px-3 py-1 text-xs font-bold text-slate-600 dark:text-slate-400">
                      Medical &amp; Dental
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                    Dental, Aesthetic &amp; Medical Clinics
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    Interactive patient pre-triage portals, verified doctor credential showcases, and automated WhatsApp appointment routing.
                  </p>

                  <div className="mt-6 rounded-2xl border border-slate-200/80 dark:border-brand-border/80 bg-slate-50 dark:bg-brand-dark/60 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                      Included Capabilities:
                    </div>
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Doctor qualifications &amp; PMC registration display</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Pre-triage symptom intake &amp; slot selection form</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Structured reception WhatsApp booking dispatch</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Zero recurring monthly software SaaS fees</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Packages From:</span>
                    <span className="text-2xl font-extrabold text-slate-950 dark:text-white">PKR 15,000</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">One-Time Project Fee</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-brand-border">
                  <Link
                    href="/clinics"
                    className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 py-3.5 px-5 text-sm font-bold !text-white transition-all shadow-md shadow-primary-500/20"
                  >
                    <span>Explore Clinic Solutions &amp; Triage</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* Card 3: AI Receptionist Standalone */}
            <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-7 sm:p-9 shadow-sm transition-all duration-300 hover:border-primary-500/70 hover:shadow-xl hover:shadow-primary-500/10">
              <div className="absolute -top-3.5 left-8 rounded-full bg-primary-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider !text-white shadow-md flex items-center gap-1">
                <Bot className="h-3 w-3" />
                <span>Standalone AI</span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 group-hover:bg-primary-500 group-hover:!text-white transition-all">
                    <Bot className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-brand-elevated border border-slate-200 dark:border-brand-border px-3 py-1 text-xs font-bold text-slate-600 dark:text-slate-400">
                    24/7 AI Assistant
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                  AI Receptionist (Standalone)
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  Dedicated AI receptionist that handles customer inquiries, qualifies bookings or orders, and responds instantly around the clock.
                </p>

                <div className="mt-6 rounded-2xl border border-slate-200/80 dark:border-brand-border/80 bg-slate-50 dark:bg-brand-dark/60 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                    Included Capabilities:
                  </div>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>24/7 automated customer inquiry handling</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>Trained on your menu, services &amp; timings</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>Works standalone with any existing business</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                      <span>Instant appointment &amp; order routing</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Deployment:</span>
                  <span className="text-xl font-extrabold text-slate-950 dark:text-white">Standalone Platform</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-brand-border">
                <a
                  href="https://receptionist.helpexai.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 py-3.5 px-5 text-sm font-bold !text-white transition-all shadow-md shadow-primary-500/20"
                >
                  <span>Explore AI Receptionist</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Card 4: University FYP Help */}
            {verticalVisibility.fyp && (
              <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-7 sm:p-9 shadow-sm transition-all duration-300 hover:border-primary-500/70 hover:shadow-xl hover:shadow-primary-500/10">
                <div className="absolute -top-3.5 left-8 rounded-full bg-primary-500 px-3.5 py-1 text-xs font-bold uppercase tracking-wider !text-white shadow-md flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>For University Students</span>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 group-hover:bg-primary-500 group-hover:!text-white transition-all">
                      <GraduationCap className="h-7 w-7" />
                    </div>
                    <span className="rounded-full bg-slate-100 dark:bg-brand-elevated border border-slate-200 dark:border-brand-border px-3 py-1 text-xs font-bold text-slate-600 dark:text-slate-400">
                      CS, SE &amp; IT
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
                    University FYP Help
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                    IoT systems, Mobile Apps, Web Apps, AI projects, and any custom FYP — delivered with source code, documentation, tutorials, free hosting, and viva prep.
                  </p>

                  <div className="mt-6 rounded-2xl border border-slate-200/80 dark:border-brand-border/80 bg-slate-50 dark:bg-brand-dark/60 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                      Included Capabilities:
                    </div>
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Full management system + AI integration code</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Full source code tutorial &amp; walkthrough</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Complete FYP documentation (Pro Suite)</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Free live hosting &amp; viva demo prep (Pro Suite)</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400">Packages From:</span>
                    <span className="text-2xl font-extrabold text-slate-950 dark:text-white">PKR 10,000</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">One-Time Project Fee</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-brand-border">
                  <Link
                    href="/fyp"
                    className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 py-3.5 px-5 text-sm font-bold !text-white transition-all shadow-md shadow-primary-500/20"
                  >
                    <span>Explore FYP Help &amp; Packages</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Clean Minimalist FAQ Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-brand-surface border-b border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion />
        </div>
      </section>

      {/* 5. Master Agency Contact Section */}
      <section id="contact" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-brand-dark">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
              Get Started Directly
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
              Speak Directly with Our Lead Developer
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              No account managers or call center queues. Reach out on WhatsApp or email to discuss your business website and automation timeline.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 text-center shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mx-auto mb-3">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">WhatsApp Direct</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Fastest response · Instant voice or text</p>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-bold text-xs text-primary-500 dark:text-primary-400 hover:underline"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 text-center shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mx-auto mb-3">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">Official Email</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">For proposals &amp; formal briefs</p>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="mt-3 inline-block font-bold text-xs text-slate-800 dark:text-slate-200 hover:text-primary-500 dark:hover:text-primary-400"
              >
                {siteConfig.supportEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 text-center shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mx-auto mb-3">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">Agency Location</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Islamabad, Pakistan</p>
              <span className="mt-3 inline-block text-xs text-slate-600 dark:text-slate-300">
                {siteConfig.officeLocation}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
