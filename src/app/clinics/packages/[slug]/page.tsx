import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { clinicPackages } from "@/data/clinicPackagesData";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  RefreshCw,
  Sparkles,
  MessageCircle,
  ShieldCheck,
  Check,
  ChevronRight,
  Receipt,
  Layers,
  Stethoscope,
  UserCheck,
} from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return clinicPackages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pkg = clinicPackages.find((p) => p.slug === params.slug);
  if (!pkg) {
    return { title: "Package Not Found" };
  }
  return {
    title: `${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) | ${siteConfig.agencyName}`,
    description: `${pkg.tagline} Detailed scope of work, clinical deliverables, and itemized fee breakdown for ${pkg.name}.`,
    openGraph: {
      title: `${pkg.name} | ${siteConfig.agencyName}`,
      description: pkg.tagline,
    },
  };
}

export default function ClinicPackageDetailPage({ params }: Props) {
  const pkg = clinicPackages.find((p) => p.slug === params.slug);

  if (!pkg) {
    notFound();
  }

  const claimWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I want to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) for my medical/dental practice.`
  );

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400">
          <Link href="/" className="hover:text-emerald-400 transition-colors">
            {siteConfig.agencyName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <Link href="/clinics" className="hover:text-emerald-400 transition-colors">
            Clinics
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <span className="font-semibold text-zinc-900 dark:text-white">{pkg.name}</span>
        </nav>

        {/* Back Link */}
        <div className="mt-4">
          <Link
            href="/clinics#clinic-packages"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Clinic Packages</span>
          </Link>
        </div>

        {/* Package Header */}
        <div className="mt-6 border-b border-brand-border pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              <Stethoscope className="h-3.5 w-3.5" />
              Clinic Development Package
            </span>

            {pkg.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-black uppercase tracking-wider text-brand-dark">
                <Sparkles className="h-3 w-3 fill-brand-dark" />
                {pkg.badge}
              </span>
            )}

            <span className="rounded-md border border-slate-700 bg-brand-elevated px-2.5 py-0.5 text-xs font-medium text-slate-300">
              {pkg.billingFrequency}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            {pkg.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-zinc-700 dark:text-slate-300 leading-relaxed">
            {pkg.tagline}
          </p>
        </div>

        {/* Two-Column Split Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Scope & Boundaries (lg:col-span-8) */}
          <div className="space-y-12 lg:col-span-8">
            {/* 1. Target Fit Section */}
            <section className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Layers className="h-4 w-4" />
                <span>Practice Fit &amp; Match</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                Who is this package engineered for?
              </h2>
              <p className="mt-2 text-sm text-zinc-700 dark:text-slate-300">
                <strong className="text-zinc-900 dark:text-white">Target Practice: </strong>
                {pkg.targetAudience}
              </p>
            </section>

            {/* 2. What Is Included */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Comprehensive Practice Deliverables
                  </div>
                  <h2 className="text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                    What We Build &amp; Deploy
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  {pkg.whatsIncluded.length} Deliverable Modules
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.whatsIncluded.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-xl border border-brand-border bg-brand-surface p-5 transition-all hover:border-emerald-500/30"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                        <h3 className="text-sm font-bold text-zinc-950 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-slate-300">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. What Is Explicitly NOT Included */}
            <section className="space-y-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  Scope Boundaries &amp; Transparency
                </div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                  What Is Explicitly NOT Included
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-slate-400">
                  To ensure complete transparency and prevent scope creep, the following elements are outside this baseline service:
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.whatsNotIncluded.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-brand-border bg-brand-dark/90 p-5"
                  >
                    <div className="flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-slate-500 shrink-0" />
                      <h3 className="text-sm font-bold text-zinc-800 dark:text-slate-300">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-500 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Delivery Workflow */}
            <section className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Agency Production Execution
              </div>
              <h2 className="mt-1 text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                Development Workflow &amp; Milestones
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="relative rounded-xl border border-brand-border bg-brand-dark p-4">
                  <span className="text-xs font-mono font-bold text-emerald-500">Phase 01</span>
                  <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">Credentials &amp; Services Intake</h3>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                    You send doctor qualifications, clinic service lists, fees, photos, and reception contact numbers.
                  </p>
                </div>

                <div className="relative rounded-xl border border-brand-border bg-brand-dark p-4">
                  <span className="text-xs font-mono font-bold text-emerald-500">Phase 02</span>
                  <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">UI Design, Coding &amp; Triage</h3>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                    We code the responsive website, implement the pre-triage intake flow, and test WhatsApp dispatching.
                  </p>
                </div>

                <div className="relative rounded-xl border border-brand-border bg-brand-dark p-4">
                  <span className="text-xs font-mono font-bold text-emerald-500">Phase 03</span>
                  <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">Edge Launch &amp; Reception Handover</h3>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                    We deploy to Cloudflare Edge CDN, connect your custom domain, and train clinic reception on handling incoming triage leads.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Booking Card (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border-2 border-emerald-500/50 bg-brand-surface p-6 shadow-2xl shadow-emerald-500/10 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-brand-border pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Fixed Agency Fee
                </span>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  Zero Platform Fees
                </span>
              </div>

              {/* Price */}
              <div className="mt-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                    {pkg.priceCurrency}
                  </span>
                  <span className="text-4xl font-black text-zinc-950 dark:text-white">
                    {pkg.priceAmount.toLocaleString()}
                  </span>
                </div>
                <div className="text-xs font-medium text-zinc-500 dark:text-slate-400 mt-1">
                  Billing Term: <strong className="text-zinc-800 dark:text-slate-200">{pkg.billingFrequency}</strong>
                </div>
              </div>

              {/* Agency Handled Notice */}
              <div className="mt-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-2">
                <UserCheck className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  <strong>{siteConfig.agencyName}</strong> handles all design, frontend coding, patient intake logic, and edge deployment for you.
                </span>
              </div>

              {/* Turnaround & Revisions */}
              <div className="mt-4 space-y-2 rounded-xl bg-brand-dark/70 p-3 text-xs text-zinc-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>
                    <strong>Turnaround: </strong>
                    {pkg.deliveryTimeline}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>
                    <strong>Revisions: </strong>
                    {pkg.revisions}
                  </span>
                </div>
              </div>

              {/* Itemized Price Breakdown */}
              <div className="mt-6 border-t border-brand-border pt-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  <Receipt className="h-3.5 w-3.5" />
                  <span>Itemized Fee Breakdown</span>
                </div>
                <div className="mt-3 divide-y divide-brand-border text-xs">
                  {pkg.priceBreakdown.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2 text-zinc-600 dark:text-slate-300"
                    >
                      <span className="pr-2">{item.item}</span>
                      <span className="font-semibold text-zinc-900 dark:text-white whitespace-nowrap">
                        {item.cost}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6">
                <a
                  href={claimWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-emerald-glow flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 px-4 text-center text-sm font-bold text-brand-dark hover:bg-emerald-400 transition-all shadow-emerald-glow"
                >
                  <MessageCircle className="h-4 w-4 fill-brand-dark" />
                  <span>Book Package on WhatsApp</span>
                </a>
              </div>

              {/* Reassurance Notes */}
              <div className="mt-5 border-t border-brand-border/80 pt-4 space-y-2 text-[11px] text-zinc-500 dark:text-slate-400">
                <div className="flex items-center gap-2 text-zinc-600 dark:text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>100% upfront transparent scope</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-600 dark:text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>No ongoing per-doctor platform commissions</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-600 dark:text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Direct developer WhatsApp support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
