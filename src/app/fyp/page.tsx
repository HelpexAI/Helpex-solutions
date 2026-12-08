import Link from "next/link";
import type { Metadata } from "next";
import { fypPackages } from "@/data/fypPackagesData";
import { siteConfig, verticalVisibility } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { notFound } from "next/navigation";
import {
  GraduationCap,
  Code2,
  BookOpen,
  Globe,
  Bot,
  MessageCircle,
  ArrowRight,
  Check,
  Clock,
  Sparkles,
  Presentation,
  FileText,
  AlertCircle,
  Cpu,
  Smartphone,
  LayoutDashboard,
} from "lucide-react";

export const metadata: Metadata = {
  title: `University FYP Help & Projects | ${siteConfig.agencyName}`,
  description:
    "We build IoT systems, Mobile Apps, Web Apps, AI projects, and any custom university Final Year Project (FYP) with full source code, tutorials, documentation, free hosting, and viva demo prep.",
};

export default function FypHelpPage() {
  if (!verticalVisibility.fyp) {
    notFound();
  }

  const consultationWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I am a university student looking for help with my Final Year Project (FYP).`
  );

  return (
    <div className="flex flex-col w-full">
      {/* 1. Split Studio Hero (Text Left, Showcase Visual Right) */}
      <section className="relative overflow-hidden -mt-20 pt-36 pb-20 sm:-mt-24 sm:pt-48 sm:pb-28 bg-gradient-to-br from-[#F2F5FA] via-[#FFFFFF] to-[#E6EDF7] dark:from-[#07080B] dark:via-[#0B1220] dark:to-[#0F172A]">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-primary-500/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-1 text-xs font-semibold text-primary-500 dark:text-primary-400">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>IoT · Mobile Apps · Web Apps · AI &amp; Any FYP</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[52px] leading-[1.1]">
                IoT, Mobile, Web &amp;{" "}
                <span className="font-bold text-primary-500 dark:text-primary-400">
                  any FYP project
                </span>{" "}
                built right.
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Whether your university project is an IoT system, Mobile App, Web App, Management System, or AI solution — we build your complete FYP with source code, tutorials, documentation, free hosting, and viva demo preparation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#fyp-packages"
                  className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>View FYP Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={consultationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-brand-surface hover:border-primary-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-primary-500 dark:text-primary-400" />
                  <span>Discuss Your FYP Idea</span>
                </a>
              </div>
            </div>

            {/* Right FYP Showcase Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div
                  className="absolute -bottom-6 left-8 right-8 h-10 rounded-full bg-slate-900/15 dark:bg-black/50 blur-xl"
                  aria-hidden="true"
                />

                <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-[#0A192F] p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(24,82,155,0.35)] overflow-hidden">
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                    viewBox="0 0 600 420"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="fypHeroGlow" cx="75%" cy="45%" r="65%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#18529b" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="600" height="420" fill="url(#fypHeroGlow)" />
                    <path
                      d="M-40 310 C 120 220, 260 360, 420 220 C 510 140, 580 150, 640 110"
                      stroke="#60A5FA"
                      strokeOpacity="0.45"
                      strokeWidth="2.5"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-blue-300" />
                      <span className="text-[11px] font-semibold tracking-wide text-blue-200/80">
                        fyp-project-delivery
                      </span>
                    </div>
                    <span className="rounded-full bg-primary-500 px-3 py-1 text-[10px] font-bold !text-white">
                      Full Code + Tutorial
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                      <Cpu className="h-5 w-5 text-blue-300" />
                      <div className="mt-2.5 text-sm font-bold text-white">IoT &amp; Hardware</div>
                      <p className="mt-1 text-xs text-blue-100/75">
                        Sensor dashboards, ESP32/Arduino sync &amp; cloud telemetry.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                      <Smartphone className="h-5 w-5 text-blue-300" />
                      <div className="mt-2.5 text-sm font-bold text-white">Mobile &amp; Web Apps</div>
                      <p className="mt-1 text-xs text-blue-100/75">
                        React, Next.js, Flutter/Mobile &amp; full-stack AI systems.
                      </p>
                    </div>

                    <div className="sm:col-span-2 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                          Complete Student Delivery
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-white">
                          Source Code + Tutorial + Docs + Free Hosting
                        </div>
                      </div>
                      <span className="rounded-full bg-primary-500 px-3 py-1.5 text-xs font-bold !text-white shrink-0">
                        Viva Ready
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Key Highlights Strip: Project Categories We Build */}
      <section className="border-y border-slate-200/80 dark:border-brand-border bg-white dark:bg-brand-surface py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
              Any Domain, Any Tech Stack
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
              We build IoT, Mobile Apps, Web Apps &amp; custom FYPs
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                IoT &amp; Smart Systems
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Hardware-integrated IoT projects with live sensor dashboards, alerts, and cloud connectivity.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <Smartphone className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                Mobile App FYPs
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Cross-platform Android/iOS mobile applications connected to real-time APIs and databases.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                Web Apps &amp; Portals
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Full-stack web platforms, ERP/management systems, SaaS dashboards, and role-based portals.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <Bot className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                AI &amp; Any Custom FYP
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                AI chatbots, computer vision, ML predictions, or any custom supervisor-approved university topic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Students Get */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-brand-dark border-b border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-1 text-xs font-semibold text-primary-500 dark:text-primary-400">
              <span>Built for Student Understanding</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
              Not just code — complete guidance until your final defense
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              We make sure you understand the architecture, database, and AI integration inside out before presenting to your supervisor or external panel.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Complete Source Code
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Clean frontend, backend, and AI integration source code structured for easy local execution and panel inspection.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Full Code Tutorials
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Guided walkthrough of every module, API route, and AI workflow so you can confidently answer technical questions.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Documentation Support
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                System overview, architecture diagrams, feature documentation, and report materials in the Professional Suite.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <Presentation className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Free Demo &amp; Hosting
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Free live cloud hosting URL plus dedicated viva demo preparation in the Professional FYP Suite.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FYP Packages Grid */}
      <section id="fyp-packages" className="py-16 sm:py-24 bg-white dark:bg-brand-surface border-b border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-1 text-xs font-semibold text-primary-500 dark:text-primary-400">
              <span>Transparent Student Pricing · Full Ownership</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
              Choose your university FYP package
            </h2>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 sm:text-base md:text-lg">
              Pick the package that fits your project scope, documentation requirements, and viva preparation needs.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-5xl mx-auto items-stretch">
            {fypPackages.map((pkg) => {
              const packageWhatsAppUrl = getWhatsAppUrl(
                `Hi ${siteConfig.agencyName}! I want to book the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) for my University FYP.`
              );

              return (
                <div
                  key={pkg.slug}
                  className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                    pkg.isPopular
                      ? "border-2 border-primary-500 bg-[#F8FAFC] dark:bg-brand-dark shadow-xl shadow-primary-500/10"
                      : "border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark hover:border-primary-500/40 shadow-sm"
                  }`}
                >
                  {pkg.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-4 py-1 text-xs font-bold uppercase tracking-wider !text-white shadow-md flex items-center gap-1.5 whitespace-nowrap">
                      <Sparkles className="h-3.5 w-3.5 fill-white" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    <div className="pt-2">
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm min-h-[44px]">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Pricing Block */}
                    <div className="mt-5 rounded-2xl border border-slate-200/80 dark:border-brand-border bg-white dark:bg-brand-surface p-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-primary-500 dark:text-primary-400 uppercase tracking-wider">
                          {pkg.priceCurrency}
                        </span>
                        <span className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                          {pkg.priceAmount.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          / {pkg.billingFrequency}
                        </span>
                      </div>

                      {pkg.extraNote && (
                        <p className="mt-2 text-[11px] leading-tight text-amber-600 dark:text-amber-400 flex items-center gap-1.5 font-semibold">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{pkg.extraNote}</span>
                        </p>
                      )}

                      <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Delivery: {pkg.deliveryTimeline}</span>
                      </div>
                    </div>

                    {/* Best Fit */}
                    <div className="mt-5 text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-bold text-slate-900 dark:text-slate-200">Best Fit: </span>
                      <span>{pkg.targetAudience}</span>
                    </div>

                    {/* Deliverables Bullets */}
                    <div className="mt-6 border-t border-slate-200/80 dark:border-brand-border pt-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Included Deliverables:
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {pkg.featuresSummary.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium"
                          >
                            <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-primary-500 dark:text-primary-400">
                              <Check className="h-3 w-3 stroke-[3]" />
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-200/80 dark:border-brand-border">
                    <a
                      href={packageWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 px-4 text-center text-xs sm:text-sm font-bold transition-all ${
                        pkg.isPopular
                          ? "btn-primary-glow bg-primary-500 !text-white hover:bg-primary-600 shadow-primary-glow"
                          : "bg-white dark:bg-brand-elevated text-primary-500 dark:text-primary-400 border border-primary-500/30 hover:bg-primary-500 hover:!text-white"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 fill-current" />
                      <span>Book FYP Package on WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Custom FYP Topic CTA */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-brand-dark">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mx-auto mb-4">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
            Have an Approved FYP Proposal or Need Topic Help?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Send us your university proposal, supervisor feedback, or project requirements on WhatsApp and our developers will give you a clear timeline and quote.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={consultationWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3 text-sm font-bold !text-white transition-all shadow-md shadow-primary-500/20"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>Discuss Your FYP on WhatsApp</span>
            </a>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-brand-border bg-white dark:bg-brand-surface px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:border-primary-500/40 transition-all"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
