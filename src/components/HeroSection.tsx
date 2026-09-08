import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { ArrowRight, CheckCircle2, MessageCircle, Code2, QrCode } from "lucide-react";

export default function HeroSection() {
  const developerChatUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}, I need a website for my restaurant.`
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
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>✦ Custom Web Development Agency for Restaurants</span>
        </div>

        {/* Main H1 Heading */}
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-tight sm:leading-tight">
          We Design &amp; Build{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-300 bg-clip-text text-transparent drop-shadow-sm">
            Custom Websites for Restaurants &amp; Cafes.
          </span>
        </h1>

        {/* Subheading Lead Paragraph */}
        <p className="mx-auto mt-6 max-w-3xl text-base text-slate-300 sm:text-lg md:text-xl leading-relaxed">
          Stop relying on paper menus and giving away 25% of your margins to food aggregators. {siteConfig.agencyName} personally designs, builds, and launches high-speed digital menu websites with instant WhatsApp ordering and table QR codes for your restaurant.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <a
            href="#packages"
            className="btn-emerald-glow flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-brand-dark sm:w-auto sm:text-base hover:bg-emerald-400 transition-all shadow-emerald-glow"
          >
            <span>View Agency Packages</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={developerChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-brand-surface px-6 py-3.5 text-sm font-semibold text-slate-200 sm:w-auto sm:text-base hover:border-emerald-500/50 hover:bg-brand-elevated transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400 fill-emerald-400/20" />
            <span>Chat with Our Developer</span>
          </a>
        </div>

        {/* Agency Credibility Highlights */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-slate-300">
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/70 px-3.5 py-1.5 shadow-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>100% Custom Developed</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/70 px-3.5 py-1.5 shadow-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>0% Food Commission</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/70 px-3.5 py-1.5 shadow-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Turnaround in 48–72 Hours</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface/70 px-3.5 py-1.5 shadow-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Free Hosting Included</span>
          </div>
        </div>

        {/* Agency Work Showcase Preview */}
        <div className="mt-12 mx-auto max-w-4xl rounded-2xl border border-brand-border/80 bg-brand-surface/70 p-3 sm:p-5 shadow-2xl backdrop-blur-xl">
          <div className="rounded-xl border border-slate-800 bg-brand-dark p-4 sm:p-6 text-left">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">client-project: royal-bistro.pk</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                Hand-Coded Client Delivery
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-800/80 bg-brand-surface/80 p-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Dine-In Table Tent</span>
                  <QrCode className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-2 text-sm font-bold text-white">Custom Table QR Asset</div>
                <div className="text-xs text-slate-400 mt-1">High-res vector PDF branded with restaurant logo.</div>
              </div>
              <div className="rounded-lg border border-slate-800/80 bg-brand-surface/80 p-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Frontend Architecture</span>
                  <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-400 font-bold">Fast</span>
                </div>
                <div className="mt-2 text-sm font-bold text-white">Mobile-First Digital Menu</div>
                <div className="text-xs text-slate-400 mt-1">Coded for sub-200ms mobile browser speed.</div>
              </div>
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3.5">
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>WhatsApp Cart Logic</span>
                  <span className="text-[10px] bg-emerald-500 text-brand-dark px-1.5 py-0.5 font-bold rounded">Live</span>
                </div>
                <div className="mt-2 text-sm font-bold text-white">Instant Kitchen Orders</div>
                <div className="text-xs text-slate-400 mt-1">Clean itemized bill sent to cashier with 0% cut.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
