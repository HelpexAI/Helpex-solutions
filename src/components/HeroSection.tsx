import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { ArrowRight, MessageCircle, Code2, QrCode, UtensilsCrossed, Bot } from "lucide-react";

export default function HeroSection() {
  const developerChatUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}, I need a website for my restaurant.`
  );

  return (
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
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>Restaurants, Cafes &amp; Bakeries</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[52px] leading-[1.1]">
              Custom ordering websites for{" "}
              <span className="font-bold text-primary-500 dark:text-primary-400">
                restaurants
              </span>
              .
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Stop giving away 25% of your margins to food aggregators. {siteConfig.agencyName} builds fast digital menu websites with WhatsApp ordering, table QR codes, inventory management, and optional AI receptionists.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#packages"
                className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-primary-500/25 transition-all"
              >
                <span>View Restaurant Packages</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={developerChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-brand-surface hover:border-primary-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all"
              >
                <MessageCircle className="h-4 w-4 text-primary-500 dark:text-primary-400" />
                <span>Chat with Developer</span>
              </a>
            </div>
          </div>

          {/* Right Product Showcase Visual */}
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
                    <radialGradient id="restHeroGlow" cx="75%" cy="45%" r="65%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="#18529b" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="600" height="420" fill="url(#restHeroGlow)" />
                  <path
                    d="M-40 310 C 120 220, 260 360, 420 220 C 510 140, 580 150, 640 110"
                    stroke="#60A5FA"
                    strokeOpacity="0.45"
                    strokeWidth="2.5"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-blue-300" />
                    <span className="text-[11px] font-semibold tracking-wide text-blue-200/80">
                      royal-bistro.pk
                    </span>
                  </div>
                  <span className="rounded-full bg-primary-500 px-3 py-1 text-[10px] font-bold !text-white">
                    0% Commission
                  </span>
                </div>

                <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                    <QrCode className="h-5 w-5 text-blue-300" />
                    <div className="mt-2.5 text-sm font-bold text-white">Table QR Ordering</div>
                    <p className="mt-1 text-xs text-blue-100/75">
                      Scan-to-order dine-in menu synced straight to cashier WhatsApp.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
                    <Bot className="h-5 w-5 text-blue-300" />
                    <div className="mt-2.5 text-sm font-bold text-white">Inventory &amp; AI</div>
                    <p className="mt-1 text-xs text-blue-100/75">
                      Real-time stock panel + optional 24/7 AI Receptionist assistant.
                    </p>
                  </div>

                  <div className="sm:col-span-2 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-blue-200">
                        WhatsApp Checkout
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-white">
                        Sub-200ms Mobile Menu · 48–72h Launch
                      </div>
                    </div>
                    <span className="rounded-full bg-primary-500 px-3 py-1.5 text-xs font-bold !text-white shrink-0">
                      Live
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
