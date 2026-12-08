import Link from "next/link";
import { PackageDetail } from "@/data/packagesData";
import { siteConfig, promotionalDiscount, getDiscountedPrice, packageDisplayConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { Check, ArrowRight, MessageCircle, Sparkles, Clock, Globe, Flame, Bot } from "lucide-react";

interface PackageCardProps {
  pkg: PackageDetail;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  const isPromo = promotionalDiscount.active;
  const discountedPrice = isPromo
    ? getDiscountedPrice(pkg.priceAmount, promotionalDiscount.percentage)
    : pkg.priceAmount;

  const whatsappUrl = isPromo
    ? getWhatsAppUrl(
        `Hi ${siteConfig.agencyName}! I want to claim the 40% Launch Discount for the ${pkg.name} (PKR ${discountedPrice.toLocaleString()} instead of PKR ${pkg.priceAmount.toLocaleString()}) for my restaurant.`
      )
    : getWhatsAppUrl(
        `Hi ${siteConfig.agencyName}! I would like to hire your agency for the ${pkg.name} (${pkg.priceCurrency} ${pkg.priceAmount.toLocaleString()}).`
      );

  return (
    <div
      className={`relative flex flex-col justify-between rounded-3xl p-5 sm:p-7 transition-all duration-300 ${
        pkg.isPopular
          ? "border-2 border-primary-500 bg-white dark:bg-brand-surface shadow-xl shadow-primary-500/10 lg:-translate-y-2"
          : "border border-slate-200/90 dark:border-brand-border bg-white dark:bg-brand-surface hover:border-primary-500/40 shadow-sm"
      }`}
    >
      {/* Floating Popular Badge */}
      {pkg.isPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-3.5 py-1 text-xs font-black uppercase tracking-wider !text-white shadow-md flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 fill-white" />
          <span>{pkg.badge || "Most Popular"}</span>
        </div>
      )}

      <div>
        {/* Package Title & Tagline */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-zinc-950 dark:text-white sm:text-2xl">
              {pkg.name}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-slate-400 sm:text-sm min-h-[40px]">
              {pkg.tagline}
            </p>
          </div>
        </div>

        {/* Pricing Block */}
        <div className="mt-5 rounded-2xl border border-slate-200/80 dark:border-brand-border/60 bg-[#F8FAFC] dark:bg-brand-dark/60 p-4">
          {/* 40% OFF Banner (One-click toggleable) */}
          {isPromo && (
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-extrabold text-amber-600 dark:text-amber-400">
                <Flame className="h-3 w-3 fill-amber-500 text-amber-500" />
                <span>40% OFF · First 5 Only</span>
              </span>
              <span className="rounded bg-primary-500/15 px-1.5 py-0.5 text-[10px] font-black uppercase text-primary-500 dark:text-primary-400 border border-primary-500/30">
                Save 40%
              </span>
            </div>
          )}

          <div className="flex items-baseline gap-2">
            <span className="text-xs font-bold text-primary-500 dark:text-primary-400 uppercase tracking-wider">
              {pkg.priceCurrency}
            </span>

            {isPromo ? (
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                  {discountedPrice.toLocaleString()}
                </span>
                <span className="text-sm font-semibold text-slate-400 line-through">
                  {pkg.priceAmount.toLocaleString()}
                </span>
              </div>
            ) : (
              <span className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                {pkg.priceAmount.toLocaleString()}
              </span>
            )}

            <span className="text-xs text-zinc-600 dark:text-slate-400 font-medium">
              / {pkg.billingFrequency}
            </span>
          </div>

          {pkg.domainNote && (
            <p className="mt-2 text-[11px] leading-tight text-amber-500/90 dark:text-amber-400/90 flex items-center gap-1 font-medium">
              <Globe className="h-3 w-3 shrink-0" />
              <span>{pkg.domainNote}</span>
            </p>
          )}

          {pkg.recurringAddonNote && (
            <p className="mt-1.5 text-[11px] leading-tight text-primary-500 dark:text-primary-400 flex items-center gap-1 font-semibold">
              <Bot className="h-3 w-3 shrink-0" />
              <span>{pkg.recurringAddonNote}</span>
            </p>
          )}

          <div className="mt-2 text-[11px] text-zinc-600 dark:text-slate-400 flex items-center gap-1 font-medium">
            <Clock className="h-3 w-3 text-primary-500 dark:text-primary-400 shrink-0" />
            <span>Delivery: {pkg.deliveryTimeline}</span>
          </div>
        </div>

        {/* Target Audience */}
        <div className="mt-5 text-xs text-zinc-700 dark:text-slate-300">
          <span className="font-bold text-zinc-900 dark:text-slate-400">Best Fit: </span>
          <span>{pkg.targetAudience}</span>
        </div>

        {/* Features Summary */}
        <div className="mt-6 border-t border-brand-border/80 pt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-slate-400">
            Agency Deliverables:
          </h4>
          <ul className="mt-3 space-y-2.5">
            {pkg.featuresSummary.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-800 dark:text-slate-300 font-medium">
                <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-500/15 text-primary-500 dark:text-primary-400">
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
          className={`flex w-full items-center justify-center gap-2 rounded-full py-3 px-4 text-center text-xs sm:text-sm font-bold transition-all ${
            pkg.isPopular
              ? "btn-primary-glow bg-primary-500 !text-white hover:bg-primary-600 shadow-primary-glow"
              : "bg-brand-elevated text-primary-500 dark:text-primary-400 border border-primary-500/30 hover:bg-primary-500 hover:!text-white"
          }`}
        >
          <MessageCircle className="h-4 w-4 fill-current" />
          <span>
            {isPromo ? `Claim 40% Off on WhatsApp` : pkg.ctaText}
          </span>
        </a>

        {/* View Details Link */}
        {packageDisplayConfig.showScopeDetails && (
          <Link
            href={`/packages/${pkg.slug}/`}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-brand-border bg-transparent py-2.5 px-4 text-center text-xs sm:text-sm font-semibold text-zinc-700 dark:text-slate-300 hover:border-primary-500/50 hover:bg-brand-surface hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <span>View Scope &amp; Specifications</span>
            <ArrowRight className="h-3.5 w-3.5 text-zinc-400" />
          </Link>
        )}
      </div>
    </div>
  );
}
