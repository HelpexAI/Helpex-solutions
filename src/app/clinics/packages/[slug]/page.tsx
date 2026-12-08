import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { clinicPackages } from "@/data/clinicPackagesData";
import { siteConfig, verticalVisibility, packageDisplayConfig } from "@/data/siteConfig";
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
  if (!verticalVisibility.clinics || !packageDisplayConfig.showScopeDetails) {
    return {
      title: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }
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
  if (!verticalVisibility.clinics || !packageDisplayConfig.showScopeDetails) {
    notFound();
  }

  const pkg = clinicPackages.find((p) => p.slug === params.slug);

  if (!pkg) {
    notFound();
  }

  const claimWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I want to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) for my medical/dental practice.`
  );

  return (
    <div className="py-8 sm:py-12 lg:py-16 bg-[#FAF8F5] dark:bg-[#0C0A09] text-[#1C1917] dark:text-[#F5F5F4] min-h-screen transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#78716C] dark:text-[#A8A29E]">
          <Link href="/" className="hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors">
            {siteConfig.agencyName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A8A29E] dark:text-[#57534E]" />
          <Link href="/clinics" className="hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors">
            Clinics
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A8A29E] dark:text-[#57534E]" />
          <span className="font-semibold text-[#1C1917] dark:text-[#F5F5F4]">{pkg.name}</span>
        </nav>

        {/* Back Link */}
        <div className="mt-4">
          <Link
            href="/clinics#clinic-packages"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#D97706] dark:text-[#F59E0B] hover:text-[#EA580C] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Clinic Packages</span>
          </Link>
        </div>

        {/* Package Header */}
        <div className="mt-6 border-b border-[#E7E5E4] dark:border-[#292524] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] dark:bg-[rgba(245,158,11,0.1)] px-3 py-1 text-xs font-bold text-[#C2410C] dark:text-[#F59E0B] border border-[#D97706]/30">
              <Stethoscope className="h-3.5 w-3.5" />
              Clinic Development Package
            </span>

            {pkg.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#D97706] to-[#EA580C] px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow-sm">
                <Sparkles className="h-3 w-3 fill-white" />
                {pkg.badge}
              </span>
            )}

            <span className="rounded-md border border-[#E7E5E4] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#292524] px-2.5 py-0.5 text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
              {pkg.billingFrequency}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-[#1C1917] dark:text-[#F5F5F4] sm:text-4xl md:text-5xl">
            {pkg.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            {pkg.tagline}
          </p>
        </div>

        {/* Two-Column Split Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Scope & Boundaries (lg:col-span-8) */}
          <div className="space-y-12 lg:col-span-8">
            {/* 1. Target Fit Section */}
            <section className="rounded-2xl border border-[#E7E5E4] dark:border-[#292524] bg-[#FFFFFF] dark:bg-[#1C1917] p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#F59E0B]">
                <Layers className="h-4 w-4" />
                <span>Practice Fit &amp; Match</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#1C1917] dark:text-[#F5F5F4] sm:text-2xl">
                Who is this package engineered for?
              </h2>
              <p className="mt-2 text-sm text-[#57534E] dark:text-[#A8A29E]">
                <strong className="text-[#1C1917] dark:text-[#F5F5F4]">Target Practice: </strong>
                {pkg.targetAudience}
              </p>
            </section>

            {/* 2. What Is Included */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#F59E0B]">
                    Comprehensive Practice Deliverables
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1917] dark:text-[#F5F5F4] sm:text-2xl">
                    What We Build &amp; Deploy
                  </h2>
                </div>
                <span className="rounded-full bg-[#FEF3C7] dark:bg-[rgba(245,158,11,0.1)] px-3 py-1 text-xs font-bold text-[#C2410C] dark:text-[#F59E0B] border border-[#D97706]/30">
                  {pkg.whatsIncluded.length} Deliverable Modules
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.whatsIncluded.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-xl border border-[#E7E5E4] dark:border-[#292524] bg-[#FFFFFF] dark:bg-[#1C1917] p-5 transition-all hover:border-[#D97706]/40 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0" />
                        <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F5F5F4]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#78716C] dark:text-[#A8A29E]">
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
                <div className="text-xs font-bold uppercase tracking-wider text-[#D97706] dark:text-[#F59E0B]">
                  Scope Boundaries &amp; Transparency
                </div>
                <h2 className="text-xl font-bold text-[#1C1917] dark:text-[#F5F5F4] sm:text-2xl">
                  What Is Explicitly NOT Included
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#78716C] dark:text-[#A8A29E]">
                  To ensure complete transparency and prevent scope creep, the following elements are outside this baseline service:
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.whatsNotIncluded.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#E7E5E4] dark:border-[#292524] bg-[#F5F5F4] dark:bg-[#1C1917] p-5"
                  >
                    <div className="flex items-center gap-2">
                      <XCircle className="h-5 w-5 text-[#F43F5E] shrink-0" />
                      <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F5F5F4]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#78716C] dark:text-[#A8A29E]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Delivery Workflow */}
            <section className="rounded-2xl border border-[#E7E5E4] dark:border-[#292524] bg-[#FFFFFF] dark:bg-[#1C1917] p-6 sm:p-8 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C2410C] dark:text-[#F59E0B]">
                Agency Production Execution
              </div>
              <h2 className="mt-1 text-xl font-bold text-[#1C1917] dark:text-[#F5F5F4] sm:text-2xl">
                Development Workflow &amp; Milestones
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="relative rounded-xl border border-[#E7E5E4] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#292524] p-4">
                  <span className="text-xs font-mono font-bold text-[#D97706] dark:text-[#F59E0B]">Phase 01</span>
                  <h3 className="mt-1 text-sm font-bold text-[#1C1917] dark:text-[#F5F5F4]">Credentials &amp; Services Intake</h3>
                  <p className="mt-2 text-xs text-[#78716C] dark:text-[#A8A29E] leading-relaxed">
                    You send doctor qualifications, clinic service lists, fees, photos, and reception contact numbers.
                  </p>
                </div>

                <div className="relative rounded-xl border border-[#E7E5E4] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#292524] p-4">
                  <span className="text-xs font-mono font-bold text-[#D97706] dark:text-[#F59E0B]">Phase 02</span>
                  <h3 className="mt-1 text-sm font-bold text-[#1C1917] dark:text-[#F5F5F4]">UI Design, Coding &amp; Triage</h3>
                  <p className="mt-2 text-xs text-[#78716C] dark:text-[#A8A29E] leading-relaxed">
                    We code the responsive website, implement the pre-triage intake flow, and test WhatsApp dispatching.
                  </p>
                </div>

                <div className="relative rounded-xl border border-[#E7E5E4] dark:border-[#44403C] bg-[#F5F5F4] dark:bg-[#292524] p-4">
                  <span className="text-xs font-mono font-bold text-[#D97706] dark:text-[#F59E0B]">Phase 03</span>
                  <h3 className="mt-1 text-sm font-bold text-[#1C1917] dark:text-[#F5F5F4]">Edge Launch &amp; Reception Handover</h3>
                  <p className="mt-2 text-xs text-[#78716C] dark:text-[#A8A29E] leading-relaxed">
                    We deploy to Cloudflare Edge CDN, connect your custom domain, and train clinic reception on handling incoming triage leads.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Booking Card (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border-2 border-[#D97706] bg-[#FFFFFF] dark:bg-[#1C1917] p-6 shadow-2xl shadow-amber-600/10 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-[#E7E5E4] dark:border-[#292524] pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E]">
                  Fixed Agency Fee
                </span>
                <span className="rounded-full bg-[#FEF3C7] dark:bg-[rgba(245,158,11,0.1)] px-2.5 py-0.5 text-xs font-semibold text-[#C2410C] dark:text-[#F59E0B] border border-[#D97706]/30">
                  Zero Platform Fees
                </span>
              </div>

              {/* Price */}
              <div className="mt-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-bold text-[#D97706] dark:text-[#F59E0B]">
                    {pkg.priceCurrency}
                  </span>
                  <span className="text-4xl font-black text-[#1C1917] dark:text-[#F5F5F4]">
                    {pkg.priceAmount.toLocaleString()}
                  </span>
                </div>
                <div className="text-xs font-medium text-[#78716C] dark:text-[#A8A29E] mt-1">
                  Billing Term: <strong className="text-[#1C1917] dark:text-[#F5F5F4]">{pkg.billingFrequency}</strong>
                </div>
              </div>

              {/* Agency Handled Notice */}
              <div className="mt-4 rounded-xl bg-[#FEF3C7] dark:bg-amber-500/10 border border-[#D97706]/20 p-3 text-xs text-[#C2410C] dark:text-[#F59E0B] flex items-start gap-2">
                <UserCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#D97706] dark:text-[#F59E0B]" />
                <span>
                  <strong>{siteConfig.agencyName}</strong> handles all design, frontend coding, patient intake logic, and edge deployment for you.
                </span>
              </div>

              {/* Turnaround & Revisions */}
              <div className="mt-4 space-y-2 rounded-xl bg-[#F5F5F4] dark:bg-[#292524] p-3 text-xs text-[#57534E] dark:text-[#A8A29E]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
                  <span>
                    <strong className="text-[#1C1917] dark:text-[#F5F5F4]">Turnaround: </strong>
                    {pkg.deliveryTimeline}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
                  <span>
                    <strong className="text-[#1C1917] dark:text-[#F5F5F4]">Revisions: </strong>
                    {pkg.revisions}
                  </span>
                </div>
              </div>

              {/* Itemized Price Breakdown */}
              <div className="mt-6 border-t border-[#E7E5E4] dark:border-[#292524] pt-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#78716C] dark:text-[#A8A29E]">
                  <Receipt className="h-3.5 w-3.5" />
                  <span>Itemized Fee Breakdown</span>
                </div>
                <div className="mt-3 divide-y divide-[#E7E5E4] dark:divide-[#292524] text-xs">
                  {pkg.priceBreakdown.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2 text-[#78716C] dark:text-[#A8A29E]"
                    >
                      <span className="pr-2">{item.item}</span>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F5F5F4] whitespace-nowrap">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#F59E0B] py-3.5 px-4 text-center text-sm font-bold text-white transition-all shadow-lg shadow-amber-600/20 hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4 fill-white" />
                  <span>Book Package on WhatsApp</span>
                </a>
              </div>

              {/* Reassurance Notes */}
              <div className="mt-5 border-t border-[#E7E5E4] dark:border-[#292524] pt-4 space-y-2 text-[11px] text-[#78716C] dark:text-[#A8A29E]">
                <div className="flex items-center gap-2 text-[#57534E] dark:text-[#A8A29E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>100% upfront transparent scope</span>
                </div>
                <div className="flex items-center gap-2 text-[#57534E] dark:text-[#A8A29E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
                  <span>No ongoing per-doctor platform commissions</span>
                </div>
                <div className="flex items-center gap-2 text-[#57534E] dark:text-[#A8A29E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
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
