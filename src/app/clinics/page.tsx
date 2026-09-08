import Link from "next/link";
import type { Metadata } from "next";
import { clinicPackages } from "@/data/clinicPackagesData";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  Stethoscope,
  CalendarCheck,
  ShieldCheck,
  Zap,
  MessageCircle,
  ArrowRight,
  Check,
  Clock,
  CheckCircle2,
  Sparkles,
  MapPin,
  FileText,
  UserCheck,
  Activity,
  HeartPulse,
} from "lucide-react";
import ClinicShowcaseSection from "@/components/ClinicShowcaseSection";

export const metadata: Metadata = {
  title: "Medical & Dental Clinic Web Development | HelpexAI Solutions",
  description:
    "Custom websites and patient triage systems engineered for dental, aesthetic, and medical practices. Zero monthly software fees.",
};

export default function ClinicsPage() {
  const consultationWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I run a medical/dental clinic and would like to discuss developing a custom clinic website.`
  );

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 bg-brand-dark">
        <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Category Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            <Stethoscope className="h-4 w-4" />
            <span>Healthcare Digital Engineering · Dental, Aesthetic &amp; Medical Practices</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-6 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl leading-[1.15]">
            Modern Web Presence &amp; Patient Triage Systems for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400">
              Clinics &amp; Medical Practices
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-3xl text-base sm:text-lg md:text-xl text-zinc-700 dark:text-slate-300 leading-relaxed">
            Convert patient inquiries into confirmed appointments. We manually design and develop custom, high-speed clinic websites with doctor credentials, procedure guides, and frictionless WhatsApp appointment booking.
          </p>

          {/* Dual Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#clinic-packages"
              className="btn-emerald-glow flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 text-sm sm:text-base font-bold text-brand-dark hover:bg-emerald-400 transition-all shadow-emerald-glow"
            >
              <span>Explore Clinic Packages</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={consultationWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-elevated px-7 py-3.5 text-sm sm:text-base font-semibold text-zinc-800 dark:text-white hover:border-emerald-500/50 hover:bg-brand-surface transition-all"
            >
              <MessageCircle className="h-4 w-4 text-emerald-500" />
              <span>Discuss Practice Needs on WhatsApp</span>
            </a>
          </div>

          {/* 3 Value Pillars Bar */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-brand-border bg-brand-surface/90 p-5 text-left">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-3">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-white">
                Zero Monthly Software Fees
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                No recurring per-doctor software SaaS charges. You own your website completely with fixed upfront development pricing.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface/90 p-5 text-left">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500 mb-3">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-white">
                Pre-Triage WhatsApp Routing
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                Patients pre-select symptoms, preferred doctor, and time slot — dispatching clean, structured summaries to your reception desk.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-surface/90 p-5 text-left">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500 mb-3">
                <Zap className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-zinc-950 dark:text-white">
                Sub-Second Edge Hosting
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                Cloudflare Edge CDN deployment delivers instantaneous loading even on mobile 3G/4G connections across Pakistan and internationally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Live Clinic Showcase */}
      <ClinicShowcaseSection />

      {/* 3. Why Healthcare Providers Choose Us */}
      <section className="py-16 sm:py-20 bg-brand-surface border-y border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Engineered for Healthcare
            </div>
            <h2 className="mt-2 text-2xl sm:text-4xl font-black text-zinc-950 dark:text-white">
              Built to Establish Authority &amp; Streamline Appointments
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-slate-400">
              Generic WordPress templates confuse patients and require constant maintenance. Our bespoke medical websites are purpose-built for clinical clarity and conversion.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-brand-border bg-brand-elevated p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 mb-4">
                <UserCheck className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Doctor Credentials &amp; Authority
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Showcase degrees, PMC/PMDC registrations, clinical specialties, and patient testimonials to build immediate trust.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-elevated p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-500 mb-4">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Pre-Consultation Patient Triage
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Filter patients by clinical concern and urgency so front desk staff can confirm bookings with minimal back-and-forth phone calls.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-elevated p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-500 mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                Clear Treatment &amp; Fee Catalogs
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Provide treatment explanations, pre-op guidelines, and transparent price ranges to set patient expectations upfront.
              </p>
            </div>

            <div className="rounded-2xl border border-brand-border bg-brand-elevated p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                1-Click Navigation &amp; Maps
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Integrated Google Maps with turn-by-turn navigation so arriving patients find your clinic or hospital branch without hassle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Packages Grid Section */}
      <section id="clinic-packages" className="py-16 sm:py-24 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span>Bespoke Engineering · Fixed Project Cost · Zero Subscription Lock-in</span>
            </div>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
              Clinic &amp; Medical Practice Packages
            </h2>
            <p className="mt-4 text-sm text-zinc-700 dark:text-slate-300 sm:text-base md:text-lg">
              Choose the package tailored to your practice size. We handle the complete UI design, responsive coding, triage forms, and deployment.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 max-w-7xl mx-auto items-stretch">
            {clinicPackages.map((pkg) => {
              const packageWhatsAppUrl = getWhatsAppUrl(
                `Hi ${siteConfig.agencyName}! I want to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) for my medical/dental practice.`
              );

              return (
                <div
                  key={pkg.slug}
                  className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                    pkg.isPopular
                      ? "border-2 border-emerald-500 bg-brand-surface shadow-xl shadow-emerald-500/10 lg:-translate-y-2"
                      : "border border-brand-border bg-brand-surface/80 hover:border-slate-700 hover:bg-brand-elevated"
                  }`}
                >
                  {/* Popular / Recommended Badge */}
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-3.5 py-1 text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5 ${
                        pkg.isPopular
                          ? "bg-emerald-500 text-brand-dark"
                          : "bg-brand-elevated text-emerald-400 border border-emerald-500/30"
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="pt-2">
                      <h3 className="text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-slate-400 sm:text-sm min-h-[44px]">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Pricing */}
                    <div className="mt-5 rounded-xl border border-brand-border/60 bg-brand-dark/60 p-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                          {pkg.priceCurrency}
                        </span>
                        <span className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                          {pkg.priceAmount.toLocaleString()}
                        </span>
                        <span className="text-xs text-zinc-600 dark:text-slate-400 font-medium">
                          / {pkg.billingFrequency}
                        </span>
                      </div>

                      <div className="mt-2 text-[11px] text-zinc-600 dark:text-slate-400 flex items-center gap-1 font-medium">
                        <Clock className="h-3 w-3 text-emerald-500 shrink-0" />
                        <span>Delivery: {pkg.deliveryTimeline}</span>
                      </div>
                    </div>

                    {/* Best Fit */}
                    <div className="mt-5 text-xs text-zinc-700 dark:text-slate-300">
                      <span className="font-bold text-zinc-900 dark:text-slate-400">Target Practice: </span>
                      <span>{pkg.targetAudience}</span>
                    </div>

                    {/* Features List */}
                    <div className="mt-6 border-t border-brand-border/80 pt-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-slate-400">
                        Practice Deliverables:
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {pkg.featuresSummary.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-zinc-800 dark:text-slate-300 font-medium"
                          >
                            <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                              <Check className="h-3 w-3 stroke-[3]" />
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-col gap-2.5 border-t border-brand-border/80 pt-5">
                    <a
                      href={packageWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 px-4 text-center text-xs sm:text-sm font-bold transition-all ${
                        pkg.isPopular
                          ? "btn-emerald-glow bg-emerald-500 text-brand-dark hover:bg-emerald-400 shadow-emerald-glow"
                          : "bg-brand-elevated text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-brand-dark"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 fill-current" />
                      <span>Book on WhatsApp</span>
                    </a>

                    <Link
                      href={`/clinics/packages/${pkg.slug}/`}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-transparent py-2.5 px-4 text-center text-xs sm:text-sm font-semibold text-zinc-700 dark:text-slate-300 hover:border-emerald-500/50 hover:bg-brand-surface hover:text-zinc-950 dark:hover:text-white transition-colors"
                    >
                      <span>View Scope &amp; Deliverables</span>
                      <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Bottom Custom Practice Consultation */}
      <section className="py-14 sm:py-16 bg-brand-surface border-t border-brand-border">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 mx-auto mb-4">
            <HeartPulse className="h-6 w-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white">
            Need a Custom Polyclinic or Multi-Branch Hospital Portal?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-slate-400 max-w-2xl mx-auto">
            We architect bespoke web solutions for multi-city hospital networks, specialized surgical institutes, and diagnostic laboratories. Let’s discuss your practice requirements directly.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={consultationWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald-glow inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-brand-dark hover:bg-emerald-400 transition-all shadow-emerald-glow"
            >
              <MessageCircle className="h-4 w-4 fill-brand-dark" />
              <span>Discuss Practice Requirements on WhatsApp</span>
            </a>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-brand-elevated px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-slate-200 hover:bg-brand-surface transition-all"
            >
              <span>Back to Agency Hub</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
