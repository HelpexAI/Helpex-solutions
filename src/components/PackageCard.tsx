import Link from "next/link";
import { PackageDetail } from "@/data/packagesData";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { Check, ArrowRight, MessageCircle, Sparkles, Clock, Globe } from "lucide-react";

interface PackageCardProps {
  pkg: PackageDetail;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I would like to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}).`
  );

  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl p-5 sm:p-7 transition-all duration-300 ${
        pkg.isPopular
          ? "border-2 border-emerald-500 bg-brand-surface shadow-xl shadow-emerald-500/10 lg:-translate-y-2"
          : "border border-brand-border bg-brand-surface/80 hover:border-slate-700 hover:bg-brand-elevated"
      }`}
    >
      {/* Floating Popular Badge */}
      {pkg.isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-brand-dark shadow-md flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 fill-brand-dark" />
          <span>{pkg.badge || "Most Popular"}</span>
        </div>
      )}

      <div>
        {/* Package Title & Tagline */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              {pkg.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm min-h-[40px]">
              {pkg.tagline}
            </p>
          </div>
        </div>

        {/* Pricing Block */}
        <div className="mt-5 rounded-xl border border-brand-border/60 bg-brand-dark/60 p-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
              {pkg.priceCurrency}
            </span>
            <span className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {pkg.priceAmount.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              / {pkg.billingFrequency}
            </span>
          </div>

          {pkg.domainNote && (
            <p className="mt-2 text-[11px] leading-tight text-amber-400/90 flex items-center gap-1">
              <Globe className="h-3 w-3 shrink-0" />
              <span>{pkg.domainNote}</span>
            </p>
          )}

          <div className="mt-2 text-[11px] text-slate-400 flex items-center gap-1">
            <Clock className="h-3 w-3 text-emerald-400 shrink-0" />
            <span>Delivery: {pkg.deliveryTimeline}</span>
          </div>
        </div>

        {/* Target Audience */}
        <div className="mt-5 text-xs text-slate-300">
          <span className="font-semibold text-slate-400">Best Fit: </span>
          <span>{pkg.targetAudience}</span>
        </div>

        {/* Features Summary */}
        <div className="mt-6 border-t border-brand-border/80 pt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Agency Deliverables:
          </h4>
          <ul className="mt-3 space-y-2.5">
            {pkg.featuresSummary.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <Check className="h-3 w-3 stroke-[3]" />
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action CTAs */}
      <div className="mt-8 flex flex-col gap-2.5 border-t border-brand-border/80 pt-5">
        {/* Hire Us on WhatsApp CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 px-4 text-center text-xs sm:text-sm font-bold transition-all ${
            pkg.isPopular
              ? "btn-emerald-glow bg-emerald-500 text-brand-dark hover:bg-emerald-400 shadow-emerald-glow"
              : "bg-brand-elevated text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500 hover:text-brand-dark"
          }`}
        >
          <MessageCircle className="h-4 w-4 fill-current" />
          <span>{pkg.ctaText}</span>
        </a>

        {/* View Details Link */}
        <Link
          href={`/packages/${pkg.slug}/`}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-transparent py-2.5 px-4 text-center text-xs sm:text-sm font-medium text-slate-300 hover:border-slate-700 hover:bg-brand-surface hover:text-white transition-colors"
        >
          <span>View Scope &amp; Specifications</span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
        </Link>
      </div>
    </div>
  );
}
