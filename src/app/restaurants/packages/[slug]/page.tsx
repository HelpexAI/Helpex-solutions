import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { packagesData } from "@/data/packagesData";
import { siteConfig, promotionalDiscount, getDiscountedPrice, packageDisplayConfig } from "@/data/siteConfig";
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
  UtensilsCrossed,
  UserCheck,
} from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return packagesData.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!packageDisplayConfig.showScopeDetails) {
    return {
      title: "Page Not Found",
      robots: { index: false, follow: false },
    };
  }
  const pkg = packagesData.find((p) => p.slug === params.slug);
  if (!pkg || (!packageDisplayConfig.showMaintenancePackage && pkg.slug === "managed-agency-retainer")) {
    return { title: "Package Not Found" };
  }
  return {
    title: `${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) | ${siteConfig.agencyName}`,
    description: `${pkg.tagline} Full scope of work, itemized pricing, and agency deliverables for ${pkg.name}.`,
    openGraph: {
      title: `${pkg.name} | ${siteConfig.agencyName}`,
      description: pkg.tagline,
    },
  };
}

export default function RestaurantPackageDetailPage({ params }: Props) {
  if (!packageDisplayConfig.showScopeDetails) {
    notFound();
  }

  const pkg = packagesData.find((p) => p.slug === params.slug);

  if (!pkg || (!packageDisplayConfig.showMaintenancePackage && pkg.slug === "managed-agency-retainer")) {
    notFound();
  }

  const isPromo = promotionalDiscount.active;
  const discountedPrice = isPromo
    ? getDiscountedPrice(pkg.priceAmount, promotionalDiscount.percentage)
    : pkg.priceAmount;

  const claimWhatsAppUrl = isPromo
    ? getWhatsAppUrl(
        `Hi ${siteConfig.agencyName}! I want to claim the 40% Launch Discount for the ${pkg.name} (PKR ${discountedPrice.toLocaleString()} instead of PKR ${pkg.priceAmount.toLocaleString()}) for my restaurant.`
      )
    : getWhatsAppUrl(
        `Hi ${siteConfig.agencyName}! I want to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}) for my restaurant.`
      );

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-400">
          <Link href="/" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
            {siteConfig.agencyName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <Link href="/restaurants" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
            Restaurants
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-600" />
          <span className="font-semibold text-zinc-900 dark:text-white">{pkg.name}</span>
        </nav>

        {/* Back Link */}
        <div className="mt-4">
          <Link
            href="/restaurants#packages"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Restaurant Packages</span>
          </Link>
        </div>

        {/* Package Header */}
        <div className="mt-6 border-b border-brand-border pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/10 px-3 py-1 text-xs font-bold text-primary-500 dark:text-primary-400 border border-primary-500/30">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              Restaurant Package
            </span>

            {pkg.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-500 px-3 py-1 text-xs font-black uppercase tracking-wider !text-white">
                <Sparkles className="h-3 w-3 fill-white" />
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
          {/* Left Column (lg:col-span-8) */}
          <div className="space-y-12 lg:col-span-8">
            {/* 1. Target Fit Section */}
            <section className="rounded-2xl border border-brand-border bg-brand-surface p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                <Layers className="h-4 w-4" />
                <span>Client Profile &amp; Ideal Match</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                Who is this package engineered for?
              </h2>
              <p className="mt-2 text-sm text-zinc-700 dark:text-slate-300">
                <strong className="text-zinc-900 dark:text-white">Target Restaurant Type: </strong>
                {pkg.targetAudience}
              </p>

              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Ideal Rationale:
                </h3>
                <ul className="mt-3 space-y-3">
                  {pkg.idealFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-zinc-800 dark:text-slate-200">
                      <div className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-primary-500 dark:text-primary-400">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 2. What Is Included */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                    Comprehensive Agency Deliverables
                  </div>
                  <h2 className="text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                    What We Build &amp; Deliver
                  </h2>
                </div>
                <span className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-bold text-primary-500 dark:text-primary-400 border border-primary-500/30">
                  {pkg.whatsIncluded.length} Deliverable Modules
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pkg.whatsIncluded.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-xl border border-brand-border bg-brand-surface p-5 transition-all hover:border-primary-500/30"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary-500 dark:text-primary-400 shrink-0" />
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
                  Scope Boundaries &amp; Clarity
                </div>
                <h2 className="text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                  What Is Explicitly NOT Included
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-slate-400">
                  To ensure complete transparency and prevent scope disputes, the following items are outside the baseline scope of this package:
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
              <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                Agency Production Execution
              </div>
              <h2 className="mt-1 text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
                Development Workflow &amp; Milestones
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="relative rounded-xl border border-brand-border bg-brand-dark p-4">
                  <span className="text-xs font-mono font-bold text-primary-500 dark:text-primary-400">Phase 01</span>
                  <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">Menu Assets &amp; Logo Receipt</h3>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                    You send us your current menu PDF/photos, logo, and phone number over WhatsApp.
                  </p>
                </div>

                <div className="relative rounded-xl border border-brand-border bg-brand-dark p-4">
                  <span className="text-xs font-mono font-bold text-primary-500 dark:text-primary-400">Phase 02</span>
                  <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">Design, Coding &amp; Review</h3>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                    We code your site and test WhatsApp checkout. You review on your mobile phone and provide feedback.
                  </p>
                </div>

                <div className="relative rounded-xl border border-brand-border bg-brand-dark p-4">
                  <span className="text-xs font-mono font-bold text-primary-500 dark:text-primary-400">Phase 03</span>
                  <h3 className="mt-1 text-sm font-bold text-zinc-950 dark:text-white">Live Launch &amp; QR Delivery</h3>
                  <p className="mt-2 text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                    We deploy to high-speed cloud edge servers and hand over your print-ready table QR codes.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Booking Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border-2 border-primary-500/50 bg-brand-surface p-6 shadow-2xl shadow-primary-500/10 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-brand-border pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  Fixed Agency Fee
                </span>
                <span className="rounded-full bg-primary-500/10 px-2.5 py-0.5 text-xs font-semibold text-primary-500 dark:text-primary-400 border border-primary-500/30">
                  0% Food Commission
                </span>
              </div>

              {/* Price */}
              <div className="mt-4">
                {isPromo && (
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-extrabold text-amber-600 dark:text-amber-400">
                      🔥 40% OFF · First 5 Only
                    </span>
                    <span className="rounded bg-primary-500/15 px-1.5 py-0.5 text-[10px] font-black uppercase text-primary-500 dark:text-primary-400 border border-primary-500/30">
                      Save 40%
                    </span>
                  </div>
                )}

                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-bold text-primary-500 dark:text-primary-400">
                    {pkg.priceCurrency}
                  </span>
                  {isPromo ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-zinc-950 dark:text-white">
                        {discountedPrice.toLocaleString()}
                      </span>
                      <span className="text-base font-semibold text-slate-400 line-through">
                        {pkg.priceAmount.toLocaleString()}
                      </span>
                    </div>
                  ) : (
                    <span className="text-4xl font-black text-zinc-950 dark:text-white">
                      {pkg.priceAmount.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="text-xs font-medium text-zinc-500 dark:text-slate-400 mt-1">
                  Billing Term: <strong className="text-zinc-800 dark:text-slate-200">{pkg.billingFrequency}</strong>
                </div>
              </div>

              {/* Agency Handled Notice */}
              <div className="mt-4 rounded-xl bg-primary-500/10 border border-primary-500/20 p-3 text-xs text-primary-500 dark:text-primary-400 flex items-start gap-2">
                <UserCheck className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  <strong>{siteConfig.agencyName}</strong> handles all the design, coding, testing, and cloud deployment for you.
                </span>
              </div>

              {/* Turnaround & Revisions */}
              <div className="mt-4 space-y-2 rounded-xl bg-brand-dark/70 p-3 text-xs text-zinc-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                  <span>
                    <strong>Turnaround: </strong>
                    {pkg.deliveryTimeline}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                  <span>
                    <strong>Revisions: </strong>
                    {pkg.revisions}
                  </span>
                </div>
              </div>

              {/* Itemized Breakdown */}
              <div className="mt-6 border-t border-brand-border pt-5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                  <Receipt className="h-3.5 w-3.5" />
                  <span>Itemized Agency Breakdown</span>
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

              {/* Booking CTA */}
              <div className="mt-6">
                <a
                  href={claimWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 py-3.5 px-4 text-center text-sm font-bold !text-white hover:bg-primary-600 transition-all shadow-primary-glow"
                >
                  <MessageCircle className="h-4 w-4 fill-white" />
                  <span>Book This Development Package on WhatsApp</span>
                </a>
              </div>

              {/* Reassurance Notes */}
              <div className="mt-5 border-t border-brand-border/80 pt-4 space-y-2 text-[11px] text-zinc-500 dark:text-slate-400">
                <div className="flex items-center gap-2 text-zinc-600 dark:text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary-500 dark:text-primary-400 shrink-0" />
                  <span>Zero hidden costs · 100% transparent scope</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-600 dark:text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary-500 dark:text-primary-400 shrink-0" />
                  <span>No ongoing platform commission on customer orders</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-600 dark:text-slate-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary-500 dark:text-primary-400 shrink-0" />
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
