import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig, promotionalDiscount } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  UtensilsCrossed,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageCircle,
  Sparkles,
  Flame,
  Code2,
  Cpu,
  Coins,
  Check,
  Clock,
  PhoneCall,
  Mail,
  MapPin,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "HelpexAI Solutions | Bespoke Web Development & Business Automation Agency",
  description:
    "We design, build, and deploy custom standalone websites with WhatsApp ordering and appointment triage for restaurants, cafes, and medical clinics. Zero ongoing commission.",
};

export default function MasterAgencyHomePage() {
  const generalWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I'm interested in hiring your agency for custom web development and automation.`
  );

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 bg-brand-dark">
        <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            <Code2 className="h-4 w-4" />
            <span>Bespoke Digital Engineering Agency · Islamabad &amp; Worldwide</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-6 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl leading-[1.12]">
            High-Performance Websites &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400">
              WhatsApp Automation
            </span>{" "}
            for Local Enterprises
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg md:text-xl text-zinc-700 dark:text-slate-300 leading-relaxed">
            We manually design, code, and deploy standalone, lightning-fast digital storefronts and patient booking portals. Zero recurring software platform subscriptions. Complete business ownership.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#verticals"
              className="btn-emerald-glow flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 text-sm sm:text-base font-bold text-brand-dark hover:bg-emerald-400 transition-all shadow-emerald-glow"
            >
              <span>Select Your Business Vertical</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-elevated px-7 py-3.5 text-sm sm:text-base font-semibold text-zinc-800 dark:text-white hover:border-emerald-500/50 hover:bg-brand-surface transition-all"
            >
              <MessageCircle className="h-4 w-4 text-emerald-500" />
              <span>Direct WhatsApp Consultation</span>
            </a>
          </div>

          {/* Key Metrics / Highlights */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-4xl mx-auto">
            <div className="rounded-xl border border-brand-border bg-brand-surface/70 p-4">
              <div className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white">0%</div>
              <div className="text-xs text-zinc-600 dark:text-slate-400 mt-0.5">Order &amp; Booking Cut</div>
            </div>
            <div className="rounded-xl border border-brand-border bg-brand-surface/70 p-4">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">&lt; 1s</div>
              <div className="text-xs text-zinc-600 dark:text-slate-400 mt-0.5">Cloud Edge Load Speed</div>
            </div>
            <div className="rounded-xl border border-brand-border bg-brand-surface/70 p-4">
              <div className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white">100%</div>
              <div className="text-xs text-zinc-600 dark:text-slate-400 mt-0.5">Custom Code Ownership</div>
            </div>
            <div className="rounded-xl border border-brand-border bg-brand-surface/70 p-4">
              <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">24/7</div>
              <div className="text-xs text-zinc-600 dark:text-slate-400 mt-0.5">WhatsApp Lead Flow</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dual-Niche Vertical Selector Section */}
      <section id="verticals" className="py-16 sm:py-24 bg-brand-surface border-y border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>Industry-Tailored Engineering</span>
            </div>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
              Choose Your Industry Solution
            </h2>
            <p className="mt-4 text-sm sm:text-base md:text-lg text-zinc-600 dark:text-slate-400">
              Each vertical features bespoke workflows engineered specifically for that industry’s operations and customer journey.
            </p>
          </div>

          {/* Dual Cards */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-5xl mx-auto items-stretch">
            {/* Card 1: Restaurants & Food */}
            <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-brand-border bg-brand-dark p-7 sm:p-9 transition-all duration-300 hover:border-emerald-500/80 hover:shadow-2xl hover:shadow-emerald-500/10">
              {promotionalDiscount.active && (
                <div className="absolute -top-3.5 left-8 rounded-full bg-amber-500 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-brand-dark shadow-md flex items-center gap-1">
                  <Flame className="h-3 w-3 fill-brand-dark" />
                  <span>40% Launch Discount Active</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-brand-dark transition-all">
                    <UtensilsCrossed className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-brand-elevated border border-brand-border px-3 py-1 text-xs font-bold text-slate-400">
                    Restaurants &amp; Cafes
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white">
                  Restaurants, Cafes &amp; Bakeries
                </h3>
                <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-slate-400 leading-relaxed">
                  Direct ordering websites with table QR codes and instant WhatsApp order cart formatting. Eliminate Foodpanda &amp; delivery app commissions.
                </p>

                <div className="mt-6 rounded-2xl border border-brand-border/80 bg-brand-surface/70 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Included Capabilities:
                  </div>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-zinc-800 dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Dynamic visual food menu &amp; deals</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Table QR code ordering for dine-in guests</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>Direct WhatsApp cart checkout with delivery location</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>0% food commission · Keep 100% of revenue</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-xs uppercase font-bold text-zinc-500 dark:text-slate-400">Packages From:</span>
                  <span className="text-2xl font-extrabold text-zinc-950 dark:text-white">
                    {promotionalDiscount.active ? "PKR 3,000" : "PKR 5,000"}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-slate-400">One-Time Project Fee</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-brand-border">
                <Link
                  href="/restaurants"
                  className="btn-emerald-glow flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 px-5 text-sm font-bold text-brand-dark hover:bg-emerald-400 transition-all shadow-emerald-glow"
                >
                  <span>Explore Restaurant Solutions &amp; Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Card 2: Medical & Dental Clinics */}
            <div className="group relative flex flex-col justify-between rounded-3xl border-2 border-brand-border bg-brand-dark p-7 sm:p-9 transition-all duration-300 hover:border-teal-500/80 hover:shadow-2xl hover:shadow-teal-500/10">
              <div className="absolute -top-3.5 left-8 rounded-full bg-teal-500 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-brand-dark shadow-md flex items-center gap-1">
                <Sparkles className="h-3 w-3 fill-brand-dark" />
                <span>New Healthcare Vertical</span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-400 group-hover:bg-teal-500 group-hover:text-brand-dark transition-all">
                    <Stethoscope className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-brand-elevated border border-brand-border px-3 py-1 text-xs font-bold text-slate-400">
                    Medical &amp; Dental
                  </span>
                </div>

                <h3 className="mt-6 text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white">
                  Dental, Aesthetic &amp; Medical Clinics
                </h3>
                <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-slate-400 leading-relaxed">
                  Interactive patient pre-triage portals, verified doctor credential showcases, and automated WhatsApp appointment routing.
                </p>

                <div className="mt-6 rounded-2xl border border-brand-border/80 bg-brand-surface/70 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    Included Capabilities:
                  </div>
                  <ul className="mt-3 space-y-2 text-xs sm:text-sm text-zinc-800 dark:text-slate-300">
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-teal-500 shrink-0" />
                      <span>Doctor qualifications &amp; PMC registration display</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-teal-500 shrink-0" />
                      <span>Pre-triage symptom intake &amp; slot selection form</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-teal-500 shrink-0" />
                      <span>Structured reception WhatsApp booking dispatch</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-teal-500 shrink-0" />
                      <span>Zero recurring monthly software SaaS fees</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-xs uppercase font-bold text-zinc-500 dark:text-slate-400">Packages From:</span>
                  <span className="text-2xl font-extrabold text-zinc-950 dark:text-white">PKR 15,000</span>
                  <span className="text-xs text-zinc-500 dark:text-slate-400">One-Time Project Fee</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-brand-border">
                <Link
                  href="/clinics"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 py-3.5 px-5 text-sm font-bold text-brand-dark hover:bg-teal-400 transition-all shadow-md shadow-teal-500/20"
                >
                  <span>Explore Clinic Solutions &amp; Triage</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Agency Value Pillars Section */}
      <section className="py-16 sm:py-24 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              The HelpexAI Standard
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white">
              Why Businesses Hire Our Engineering Agency
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-slate-400">
              We do not build flimsy templates on slow page builders. We engineer lightweight, resilient digital assets designed to convert visitors directly into revenue.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                <Code2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Clean Handcrafted Code
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Built with modern React, Next.js, and Tailwind CSS. Zero sluggish plugins, vulnerabilities, or page-builder code bloat.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 mb-4">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Cloudflare Edge Delivery
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Pages load in under 1 second on mobile networks worldwide. Extreme speed means lower bounce rates and higher conversion.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 mb-4">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                WhatsApp Lead Automation
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Customers and patients dislike complex signups. Orders and appointments route into your WhatsApp as formatted, ready-to-process text.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                <Coins className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                0% Ongoing Commission
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                You pay a transparent one-time development fee. Keep 100% of your customer orders and patient consultation earnings forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Live Prototype Spotlight */}
      <section className="py-14 sm:py-16 bg-brand-surface border-t border-brand-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-emerald-500/40 bg-brand-dark p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                Live Interactive Demonstration
              </span>
              <h2 className="mt-4 text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white">
                Experience Our Live Interactive Prototype
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-slate-400 leading-relaxed">
                Test our live Cheezious prototype with a realistic mobile ordering experience, direct WhatsApp checkout, and Cloudflare Edge-powered admin view.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="https://sample.helpexai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-emerald-glow inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-brand-dark hover:bg-emerald-400 transition-all shadow-emerald-glow"
                >
                  <span>Launch Live Prototype (sample.helpexai.com)</span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <Link
                  href="/restaurants#demo"
                  className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-brand-elevated px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-white hover:bg-brand-surface transition-all"
                >
                  <span>View Interactive Showcase Section</span>
                  <ArrowRight className="h-4 w-4 text-emerald-500" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Master Agency Contact Section */}
      <section id="contact" className="py-16 sm:py-20 bg-brand-dark">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Get Started Directly
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white">
              Speak Directly with Our Lead Developer
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-slate-400">
              No account managers or call center queues. Reach out on WhatsApp or email to discuss your business website and automation timeline.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 mx-auto mb-3">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white">WhatsApp Direct</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-slate-400">Fastest response · Instant voice or text</p>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-bold text-xs text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-500 mx-auto mb-3">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white">Official Email</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-slate-400">For proposals &amp; formal briefs</p>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="mt-3 inline-block font-bold text-xs text-zinc-800 dark:text-slate-200 hover:text-emerald-400"
              >
                {siteConfig.supportEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500 mx-auto mb-3">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold text-zinc-950 dark:text-white">Agency Location</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-slate-400">Islamabad, Pakistan</p>
              <span className="mt-3 inline-block text-xs text-zinc-600 dark:text-slate-300">
                {siteConfig.officeLocation}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
