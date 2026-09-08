import { QrCode, ShoppingCart, MessageSquareShare, ArrowRight, ShieldCheck, TrendingUp, DollarSign } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      stepNumber: "01",
      icon: QrCode,
      title: "Scan & Browse Instantly",
      description:
        "Customer points their mobile phone camera at your branded table QR code. The menu loads in under 200ms without downloading any mobile app or registering.",
      benefit: "No app download · 100% device compatible",
    },
    {
      stepNumber: "02",
      icon: ShoppingCart,
      title: "Cart & Customization",
      description:
        "Customers browse high-definition food photos, select spice levels or beverage add-ons, and enter their table number or takeaway address.",
      benefit: "Accurate item customization · Reduced ordering errors",
    },
    {
      stepNumber: "03",
      icon: MessageSquareShare,
      title: "Direct WhatsApp Order",
      description:
        "Tapping 'Place Order' automatically opens WhatsApp with an itemized, pre-calculated order bill sent directly to your restaurant phone or counter cashier.",
      benefit: "0% aggregator cuts · Instant cash-on-delivery ready",
    },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
            <span>Seamless 3-Step Ordering Architecture</span>
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            How HelpeAI Powers Your Restaurant
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base md:text-lg">
            A frictionless mobile ordering workflow engineered to increase table turnover, boost average order values, and eliminate aggregator commissions.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-brand-border bg-brand-surface p-6 transition-all hover:border-emerald-500/40 hover:bg-brand-elevated sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:text-brand-dark transition-colors">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-3xl font-black text-slate-700 group-hover:text-emerald-500/30 transition-colors">
                      {step.stepNumber}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-white sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4 text-xs font-medium text-emerald-400 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{step.benefit}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Value Comparison Banner */}
        <div className="mt-12 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-brand-surface via-brand-surface to-brand-elevated p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-400">
                Stop Aggregator Margin Drain
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl md:text-3xl">
                Tired of losing PKR 250 to 300 on every PKR 1,000 order?
              </h3>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Food delivery aggregators charge up to 30% on your hard-earned sales. With a direct HelpeAI WhatsApp menu, customers order directly from your kitchen. You own the customer relationship, retain 100% of the ticket price, and build genuine brand loyalty.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-4 text-center">
                <div className="text-xs font-bold uppercase tracking-wider text-red-400">Aggregators</div>
                <div className="mt-2 text-2xl font-black text-red-300 sm:text-3xl">-25% to -30%</div>
                <div className="text-xs text-slate-400 mt-1">Per Order Commission</div>
              </div>
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 text-center shadow-emerald-glow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">HelpeAI Menus</div>
                <div className="mt-2 text-2xl font-black text-emerald-400 sm:text-3xl">0% Cut</div>
                <div className="text-xs text-emerald-300/80 mt-1">100% Kept by Restaurant</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
