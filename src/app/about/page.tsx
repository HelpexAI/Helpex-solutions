import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  ArrowRight,
  Code2,
  Coins,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap,
  UtensilsCrossed,
  Stethoscope,
} from "lucide-react";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.agencyName}`,
  description: `Learn about ${siteConfig.agencyName} — a bespoke web development and automation agency based in Islamabad building zero-commission ordering websites, clinic triage systems, inventory panels, and AI receptionists.`,
};

export default function AboutPage() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I read about your agency and would like to discuss building a custom website for my business.`
  );

  const principles = [
    {
      icon: Code2,
      title: "Handcrafted Engineering, Zero Templates",
      description:
        "We manually design and write clean React, Next.js, and Tailwind CSS code tailored to your brand instead of relying on bloated drag-and-drop page builders.",
    },
    {
      icon: Coins,
      title: "0% Commission Ownership",
      description:
        "Local businesses should not lose 25–30% of every order to third-party platforms. You pay a transparent one-time development fee and keep 100% of your revenue.",
    },
    {
      icon: Zap,
      title: "Sub-Second Cloud Edge Speed",
      description:
        "Every storefront is deployed on high-speed global edge infrastructure so mobile guests and patients can browse menus, scan QR codes, and submit bookings instantaneously.",
    },
    {
      icon: MessageCircle,
      title: "Direct Developer Collaboration",
      description:
        "You speak directly with the engineers building your product over WhatsApp and email—no call center queues, middlemen, or slow support tickets.",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. Split Studio Hero (Text Left, Visual Right) */}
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
                <Sparkles className="h-3.5 w-3.5" />
                <span>About {siteConfig.agencyName}</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[52px] leading-[1.1]">
                Independent engineering for{" "}
                <span className="font-bold text-primary-500 dark:text-primary-400">
                  modern brands
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Based in {siteConfig.officeLocation}, {siteConfig.agencyName} builds fast, standalone websites, WhatsApp ordering and patient triage systems, inventory panels, and AI tools that put businesses back in control.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>Talk to Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/restaurants"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-brand-surface hover:border-primary-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                </Link>
              </div>
            </div>

            {/* Right Studio Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div
                  className="absolute -bottom-6 left-8 right-8 h-10 rounded-full bg-slate-900/15 dark:bg-black/50 blur-xl"
                  aria-hidden="true"
                />

                <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-[#0A192F] p-5 sm:p-7 shadow-[0_24px_60px_-15px_rgba(24,82,155,0.35)] overflow-hidden">
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                    viewBox="0 0 600 420"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="aboutWaveGlow" cx="75%" cy="45%" r="65%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#18529b" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="600" height="420" fill="url(#aboutWaveGlow)" />
                    <path
                      d="M-40 310 C 120 220, 260 360, 420 220 C 510 140, 580 150, 640 110"
                      stroke="#60A5FA"
                      strokeOpacity="0.45"
                      strokeWidth="2.5"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="text-xs font-semibold text-blue-200">
                      HelpexAI Studio · Islamabad
                    </span>
                    <span className="rounded-full bg-primary-500 px-3 py-1 text-[10px] font-bold !text-white">
                      100% Custom Code
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 grid grid-cols-2 gap-3.5">
                    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                      <UtensilsCrossed className="h-5 w-5 text-blue-300" />
                      <div className="mt-2.5 text-sm font-bold text-white">Restaurants</div>
                      <p className="mt-1 text-xs text-blue-100/75">
                        Digital menus, QR ordering, inventory &amp; AI receptionist.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                      <Stethoscope className="h-5 w-5 text-blue-300" />
                      <div className="mt-2.5 text-sm font-bold text-white">Clinics</div>
                      <p className="mt-1 text-xs text-blue-100/75">
                        Doctor credentials, pre-triage &amp; WhatsApp booking.
                      </p>
                    </div>
                    <div className="col-span-2 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                          Modern Stack
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-white">
                          React · Next.js · Tailwind · Cloudflare Edge
                        </div>
                      </div>
                      <span className="text-lg font-bold text-blue-300">0% Cut</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 sm:py-24 bg-white dark:bg-brand-surface border-y border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
              How We Build
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
              Built for Speed, Ownership &amp; Clarity
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Every project is scoped transparently upfront, delivered rapidly, and engineered so your staff can run daily operations effortlessly.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-6 sm:p-8 transition-all hover:border-primary-500/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Studio Info & CTA */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-brand-dark">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface p-8 sm:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Direct Engineering Studio</span>
                </div>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                  Ready to launch your platform?
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                  <span>{siteConfig.officeLocation}</span>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-bold !text-white shadow-md shadow-primary-500/25 transition-all"
                >
                  <MessageCircle className="h-4 w-4 fill-white" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-brand-border bg-slate-50 dark:bg-brand-elevated px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white hover:border-primary-500/40 transition-all"
                >
                  Contact Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
