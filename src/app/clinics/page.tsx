import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { clinicPackages } from "@/data/clinicPackagesData";
import { siteConfig, verticalVisibility, packageDisplayConfig } from "@/data/siteConfig";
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
  Sparkles,
  MapPin,
  FileText,
  UserCheck,
  Activity,
  HeartPulse,
} from "lucide-react";
import ClinicShowcaseSection from "@/components/ClinicShowcaseSection";

export const metadata: Metadata = verticalVisibility.clinics
  ? {
      title: "Medical & Dental Clinic Web Development | HelpexAI Solutions",
      description:
        "Custom websites and patient triage systems engineered for dental, aesthetic, and medical practices. Zero monthly software fees.",
    }
  : {
      title: "Page Not Found | HelpexAI Solutions",
      robots: { index: false, follow: false },
    };

export default function ClinicsPage() {
  if (!verticalVisibility.clinics) {
    notFound();
  }

  const consultationWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I run a medical/dental clinic and would like to discuss developing a custom clinic website.`
  );

  return (
    <div className="flex flex-col w-full">
      {/* 1. Split Studio Hero (Text Left, Product Showcase Right) */}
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
                <Stethoscope className="h-3.5 w-3.5" />
                <span>Dental, Aesthetic &amp; Medical Practices</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[52px] leading-[1.1]">
                Patient triage websites for{" "}
                <span className="font-bold text-primary-500 dark:text-primary-400">
                  modern clinics
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Convert patient inquiries into confirmed appointments. We manually design and develop custom, high-speed clinic websites with doctor credentials, procedure guides, and frictionless WhatsApp appointment booking.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#clinic-packages"
                  className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>Explore Clinic Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={consultationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-brand-surface hover:border-primary-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-primary-500 dark:text-primary-400" />
                  <span>Discuss Practice Needs</span>
                </a>
              </div>
            </div>

            {/* Right Clinic Product Visual Column */}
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
                      <radialGradient id="clinicHeroGlow" cx="75%" cy="45%" r="65%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#18529b" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="600" height="420" fill="url(#clinicHeroGlow)" />
                    <path
                      d="M-40 310 C 120 220, 260 360, 420 220 C 510 140, 580 150, 640 110"
                      stroke="#60A5FA"
                      strokeOpacity="0.45"
                      strokeWidth="2.5"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="h-4 w-4 text-blue-300" />
                      <span className="text-[11px] font-semibold tracking-wide text-blue-200/80">
                        al-shifa-dental.pk
                      </span>
                    </div>
                    <span className="rounded-full bg-primary-500 px-3 py-1 text-[10px] font-bold !text-white">
                      0% SaaS Fees
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                      <CalendarCheck className="h-5 w-5 text-blue-300" />
                      <div className="mt-2.5 text-sm font-bold text-white">Pre-Triage Engine</div>
                      <p className="mt-1 text-xs text-blue-100/75">
                        Captures symptoms, doctor choice &amp; time slot before WhatsApp dispatch.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                      <UserCheck className="h-5 w-5 text-blue-300" />
                      <div className="mt-2.5 text-sm font-bold text-white">Verified Specialists</div>
                      <p className="mt-1 text-xs text-blue-100/75">
                        Showcase PMC credentials, consultation fees &amp; live OPD availability.
                      </p>
                    </div>

                    <div className="sm:col-span-2 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                          Reception Dispatch
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-white">
                          Structured Patient Booking Summaries
                        </div>
                      </div>
                      <span className="rounded-full bg-primary-500 px-3 py-1.5 text-xs font-bold !text-white shrink-0">
                        Instant
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Metrics Bar (Matching Restaurants MetricsBar) */}
      <section className="border-y border-slate-200/80 dark:border-brand-border bg-white dark:bg-brand-surface py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-slate-950 dark:text-white">
                Zero Monthly Software Fees
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                No recurring per-doctor software SaaS charges. You own your website completely with fixed upfront development pricing.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <CalendarCheck className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-slate-950 dark:text-white">
                Pre-Triage WhatsApp Routing
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Patients pre-select symptoms, preferred doctor, and time slot — dispatching clean, structured summaries to your reception desk.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-5 sm:p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-3">
                <Zap className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-bold text-slate-950 dark:text-white">
                Sub-Second Edge Hosting
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Cloudflare Edge CDN deployment delivers instantaneous loading even on mobile 3G/4G connections across Pakistan and internationally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Live Clinic Showcase */}
      <ClinicShowcaseSection />

      {/* 4. Why Healthcare Providers Choose Us */}
      <section className="py-16 sm:py-24 bg-white dark:bg-brand-surface border-b border-slate-200/80 dark:border-brand-border transition-colors">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-1 text-xs font-semibold text-primary-500 dark:text-primary-400">
              <span>Engineered for Healthcare</span>
            </div>
            <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
              Built to establish authority &amp; streamline appointments
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Generic WordPress templates confuse patients and require constant maintenance. Our bespoke medical websites are purpose-built for clinical clarity and conversion.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <UserCheck className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Doctor Credentials &amp; Authority
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Showcase degrees, PMC/PMDC registrations, clinical specialties, and patient testimonials to build immediate trust.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Pre-Consultation Patient Triage
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Filter patients by clinical concern and urgency so front desk staff can confirm bookings with minimal back-and-forth phone calls.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Clear Treatment &amp; Fee Catalogs
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Provide treatment explanations, pre-op guidelines, and transparent price ranges to set patient expectations upfront.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                1-Click Navigation &amp; Maps
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Integrated Google Maps with turn-by-turn navigation so arriving patients find your clinic or hospital branch without hassle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Packages Grid Section */}
      <section id="clinic-packages" className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-brand-dark border-b border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/25 bg-primary-500/10 px-3.5 py-1 text-xs font-semibold text-primary-500 dark:text-primary-400">
              <span>Bespoke Engineering · Fixed Project Cost · Zero Subscription Lock-in</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
              Clinic &amp; medical practice packages
            </h2>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 sm:text-base md:text-lg">
              Choose the package tailored to your practice size. We handle the complete UI design, responsive coding, triage forms, and deployment.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 max-w-6xl mx-auto items-stretch">
            {clinicPackages.map((pkg) => {
              const packageWhatsAppUrl = getWhatsAppUrl(
                `Hi ${siteConfig.agencyName}! I want to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) for my medical/dental practice.`
              );

              return (
                <div
                  key={pkg.slug}
                  className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all duration-300 ${
                    pkg.isPopular
                      ? "border-2 border-primary-500 bg-white dark:bg-brand-surface shadow-xl shadow-primary-500/10 lg:-translate-y-2"
                      : "border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface hover:border-primary-500/40 shadow-sm"
                  }`}
                >
                  {/* Popular / Recommended Badge */}
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-1.5 ${
                        pkg.isPopular
                          ? "bg-primary-500 !text-white"
                          : "bg-slate-100 dark:bg-brand-elevated text-primary-500 dark:text-primary-400 border border-slate-200 dark:border-brand-border"
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{pkg.badge}</span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="pt-2">
                      <h3 className="text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm min-h-[44px]">
                        {pkg.tagline}
                      </p>
                    </div>

                    {/* Pricing */}
                    <div className="mt-5 rounded-2xl border border-slate-200/80 dark:border-brand-border/60 bg-[#F8FAFC] dark:bg-brand-dark/60 p-4">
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

                      <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1 font-medium">
                        <Clock className="h-3 w-3 text-primary-500 dark:text-primary-400 shrink-0" />
                        <span>Delivery: {pkg.deliveryTimeline}</span>
                      </div>
                    </div>

                    {/* Best Fit */}
                    <div className="mt-5 text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-bold text-slate-900 dark:text-slate-200">Target Practice: </span>
                      <span>{pkg.targetAudience}</span>
                    </div>

                    {/* Features List */}
                    <div className="mt-6 border-t border-slate-200/80 dark:border-brand-border pt-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Practice Deliverables:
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

                  {/* Actions */}
                  <div className="mt-8 flex flex-col gap-2.5 border-t border-slate-200/80 dark:border-brand-border pt-5">
                    <a
                      href={packageWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-full py-3 px-4 text-center text-xs sm:text-sm font-bold transition-all ${
                        pkg.isPopular
                          ? "btn-primary-glow bg-primary-500 !text-white hover:bg-primary-600 shadow-primary-glow"
                          : "bg-slate-50 dark:bg-brand-elevated text-primary-500 dark:text-primary-400 border border-primary-500/30 hover:bg-primary-500 hover:!text-white"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 fill-current" />
                      <span>Book on WhatsApp</span>
                    </a>

                    {packageDisplayConfig.showScopeDetails && (
                      <Link
                        href={`/clinics/packages/${pkg.slug}/`}
                        className="flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-200 dark:border-brand-border bg-transparent py-2.5 px-4 text-center text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:border-primary-500/50 transition-all"
                      >
                        <span>View Scope &amp; Deliverables</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bottom Custom Practice Consultation */}
      <section className="py-16 sm:py-20 bg-white dark:bg-brand-surface">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-500 dark:text-primary-400 mx-auto mb-4">
            <HeartPulse className="h-6 w-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
            Need a Custom Polyclinic or Multi-Branch Hospital Portal?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            We architect bespoke web solutions for multi-city hospital networks, specialized surgical institutes, and diagnostic laboratories. Let’s discuss your practice requirements directly.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={consultationWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3 text-sm font-bold !text-white transition-all shadow-md shadow-primary-500/20"
            >
              <MessageCircle className="h-4 w-4 fill-white" />
              <span>Discuss Practice Requirements on WhatsApp</span>
            </a>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-brand-border bg-slate-50 dark:bg-brand-elevated px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:border-primary-500/40 transition-all"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
