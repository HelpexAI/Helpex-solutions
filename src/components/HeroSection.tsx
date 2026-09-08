import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { ArrowRight, ShieldCheck, Zap, Sparkles, Smartphone, QrCode } from "lucide-react";

export default function HeroSection() {
  const demoWhatsAppUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I'd like to try the live interactive demo menu for my restaurant.`
  );

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] sm:h-[600px] sm:w-[600px] rounded-full bg-emerald-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-400 sm:text-sm backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>✦ Modern Restaurant Technology · 0% Aggregator Commission</span>
        </div>

        {/* Main H1 Heading */}
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-tight sm:leading-tight">
          Turn Your Dine-In Tables Into{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-300 bg-clip-text text-transparent drop-shadow-sm">
            Direct WhatsApp Revenue.
          </span>
        </h1>

        {/* Lead Paragraph */}
        <p className="mx-auto mt-6 max-w-3xl text-base text-slate-300 sm:text-lg md:text-xl leading-relaxed">
          {siteConfig.agencyName} builds mobile-first digital menus that empower customers to scan table QR codes, explore high-res food photos, and checkout straight to your WhatsApp counter. Say goodbye to 25–30% Foodpanda commissions, costly paper reprinting, and outdated menu prices.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <a
            href="#packages"
            className="btn-emerald-glow flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-brand-dark sm:w-auto sm:text-base hover:bg-emerald-400 transition-all shadow-emerald-glow"
          >
            <span>View Packages &amp; Pricing</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={demoWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-brand-surface px-6 py-3.5 text-sm font-semibold text-slate-200 sm:w-auto sm:text-base hover:border-emerald-500/50 hover:bg-brand-elevated transition-colors"
          >
            <Smartphone className="h-4 w-4 text-emerald-400" />
            <span>Try Live Demo Menu</span>
          </a>
        </div>

        {/* Trust Proof Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-400 sm:gap-8 sm:text-sm">
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/60 px-3 py-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>100% Free Hosting Architecture</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/60 px-3 py-1.5">
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span>0% Sales Cut</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/60 px-3 py-1.5">
            <Zap className="h-4 w-4 text-emerald-400" />
            <span>Instant Setup in 24–48h</span>
          </div>
        </div>

        {/* Visual Mockup Preview */}
        <div className="mt-12 mx-auto max-w-4xl rounded-2xl border border-brand-border/80 bg-brand-surface/70 p-3 sm:p-5 shadow-2xl backdrop-blur-xl">
          <div className="rounded-xl border border-slate-800 bg-brand-dark p-4 sm:p-6 text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">helpeai.menu/royal-cafe</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Cloud Sync
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-800/80 bg-brand-surface/80 p-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Dine-In Table 04</span>
                  <QrCode className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-2 text-sm font-bold text-white">Instant Table Scan</div>
                <div className="text-xs text-slate-400 mt-1">No app download required. Instant 180ms load.</div>
              </div>
              <div className="rounded-lg border border-slate-800/80 bg-brand-surface/80 p-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Order Cart</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-400 font-bold">3 Items</span>
                </div>
                <div className="mt-2 text-sm font-bold text-white">1x Smoked Burger + 2x Mint Margarita</div>
                <div className="text-xs text-emerald-400 font-semibold mt-1">Total: PKR 1,650</div>
              </div>
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3.5">
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>WhatsApp Dispatch</span>
                  <span className="text-[10px] bg-emerald-500 text-brand-dark px-1.5 py-0.5 font-bold rounded">Instant</span>
                </div>
                <div className="mt-2 text-sm font-bold text-white">Formatted Kitchen Order</div>
                <div className="text-xs text-slate-400 mt-1">Direct to cashier WhatsApp phone with zero cuts.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
