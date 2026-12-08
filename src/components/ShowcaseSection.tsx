"use client";

import React from "react";
import {
  ExternalLink,
  Smartphone,
  Zap,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function ShowcaseSection() {
  const sampleUrl = "https://sample.helpexai.com";
  const adminUrl = "https://sample.helpexai.com/admin";

  return (
    <section
      id="demo"
      className="py-16 sm:py-24 bg-[#F8FAFC] dark:bg-brand-dark border-b border-slate-200/80 dark:border-brand-border relative overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[380px] bg-primary-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/25 text-primary-500 dark:text-primary-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary-500 dark:text-primary-400" />
            <span>Interactive Live Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 dark:text-white tracking-[-0.025em] leading-tight">
            See exactly what we build for{" "}
            <span className="text-primary-500 dark:text-primary-400">
              your restaurant
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Test our live prototype modeled after Pakistan&apos;s leading fast-food chain.
            Experience sub-second loading, automated WhatsApp checkout, and instant price updates via Cloudflare Edge.
          </p>
        </div>

        {/* Showcase Grid: Features on Left, Phone Mockup on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Feature Highlights & CTA Cards (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-brand-surface border border-slate-200/90 dark:border-brand-border rounded-3xl p-6 sm:p-8 hover:border-primary-500/30 transition-all shadow-sm">
              
              {/* Card Top Pill & Title */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                    Live Agency Prototype
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mt-1">
                    Cheezious Official Layout Clone
                  </h3>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/15 text-primary-500 dark:text-primary-400 border border-primary-500/30">
                  <span className="w-2 h-2 rounded-full bg-primary-500 dark:bg-primary-400 animate-ping" />
                  <span>Fully Functional</span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                We rebuilt the authentic Cheezious menu experience from scratch. Every dish, category pill, 
                cart animation, and admin action runs on lightweight, serverless cloud architecture with zero monthly aggregator fees.
              </p>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Sub-200ms Mobile Speed</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Static CDN edge delivery. No app downloads required.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Formatted WhatsApp Orders</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Calculates subtotals, delivery fees, and sends clean bills.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Live Phone Admin Panel</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Change item prices and sold-out status from your smartphone.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-brand-elevated border border-slate-200/80 dark:border-brand-border">
                  <div className="p-2 rounded-xl bg-primary-500/10 text-primary-500 dark:text-primary-400 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">0% Commission Model</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">Keep 100% of profits with zero Foodpanda cut.</p>
                  </div>
                </div>
              </div>

              {/* Quick Checklist */}
              <div className="border-t border-slate-200/80 dark:border-brand-border pt-5 mb-7">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Included in Live Demonstration:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Crown Crust &amp; Bazinga Burger items</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Dine-In Table &amp; Delivery toggles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Live Cloudflare KV database sync</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-500 dark:text-primary-400 shrink-0" />
                    <span>Table QR Code vector ready</span>
                  </div>
                </div>
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={sampleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-glow flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-primary-500 hover:bg-primary-600 !text-white font-extrabold text-sm tracking-wide shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>Launch Customer Menu Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <a
                  href={adminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-slate-50 dark:bg-brand-elevated hover:bg-white dark:hover:bg-brand-surface text-slate-800 dark:text-slate-200 font-bold text-sm border border-slate-200 dark:border-brand-border hover:border-primary-500/40 transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  <span>Test Admin Portal</span>
                  <ArrowRight className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Mobile Device Frame Simulation (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[320px] rounded-[44px] p-3.5 bg-gradient-to-b from-zinc-800 via-zinc-900 to-black border-4 border-zinc-700/70 shadow-2xl shadow-primary-950/35">
              
              {/* Phone Speaker Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-4 bg-zinc-950 rounded-full z-20 flex items-center justify-center">
                <div className="w-10 h-1 bg-zinc-800 rounded-full" />
              </div>

              {/* Inner Screen Frame */}
              <div className="relative rounded-[34px] overflow-hidden border border-zinc-800 bg-[#101217] text-white">
                
                {/* Cheezious Brand Bar */}
                <div className="pt-8 pb-3 px-4 bg-[#171922] border-b border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black tracking-wider text-amber-400 uppercase">
                      CHEEZIOUS
                    </span>
                    <p className="text-[10px] font-medium text-zinc-400">F-7 Markaz / Blue Area</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                    OPEN
                  </span>
                </div>

                {/* Horizontal Category Bar */}
                <div className="flex gap-1.5 px-3 py-2 overflow-hidden border-b border-zinc-800/80 bg-zinc-900/80 text-[10px]">
                  <span className="px-2.5 py-1 rounded-full bg-amber-400 text-black font-extrabold">Pizza</span>
                  <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300">Burgers</span>
                  <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300">Platters</span>
                  <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300">Starters</span>
                </div>

                {/* Sample Food Cards */}
                <div className="p-3 space-y-2.5">
                  {/* Dish 1 */}
                  <div className="p-2.5 rounded-2xl bg-[#181B24] border border-zinc-800 flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-xl shrink-0">
                      🍕
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-[11px] font-bold text-white truncate">Crown Crust Pizza</p>
                        <span className="text-[8px] px-1 py-0.5 bg-red-500/20 text-red-400 rounded">Hot</span>
                      </div>
                      <p className="text-[9px] text-zinc-400 line-clamp-1">Crown filled with creamy cheese</p>
                      <p className="text-[11px] font-black text-amber-400 mt-0.5">Rs. 2,050</p>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-extrabold flex items-center justify-center text-xs shrink-0">
                      +
                    </span>
                  </div>

                  {/* Dish 2 */}
                  <div className="p-2.5 rounded-2xl bg-[#181B24] border border-zinc-800 flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-xl shrink-0">
                      🍔
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-[11px] font-bold text-white truncate">Bazinga Burger</p>
                        <span className="text-[8px] px-1 py-0.5 bg-amber-500/20 text-amber-400 rounded">Top</span>
                      </div>
                      <p className="text-[9px] text-zinc-400 line-clamp-1">Crispy boneless whole thigh fillet</p>
                      <p className="text-[11px] font-black text-amber-400 mt-0.5">Rs. 560</p>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-extrabold flex items-center justify-center text-xs shrink-0">
                      +
                    </span>
                  </div>

                  {/* Dish 3 */}
                  <div className="p-2.5 rounded-2xl bg-[#181B24] border border-zinc-800 flex gap-3 items-center">
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-xl shrink-0">
                      🍗
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold text-white truncate">Flaming Wings (6 pcs)</p>
                      <p className="text-[9px] text-zinc-400 line-clamp-1">Crispy fried with spicy glaze</p>
                      <p className="text-[11px] font-black text-amber-400 mt-0.5">Rs. 650</p>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-amber-400 text-black font-extrabold flex items-center justify-center text-xs shrink-0">
                      +
                    </span>
                  </div>
                </div>

                {/* Bottom Callout in Mockup */}
                <div className="p-3 bg-[#171922] border-t border-zinc-800 text-center">
                  <a
                    href={sampleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-2.5 px-3 rounded-xl bg-primary-500 hover:bg-primary-600 !text-white font-bold text-[11px] shadow-md transition-all"
                  >
                    Open Live Customer Demo ↗
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
