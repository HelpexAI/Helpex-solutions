import { FileText, Code2, Rocket, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export default function HowItWorks() {
  const steps = [
    {
      stepNumber: "01",
      icon: FileText,
      title: "You Share Your Menu & Brand",
      description:
        "Send us your menu (PDF or photos), logo, pricing, and restaurant details over WhatsApp. Our team reviews your dishes and organizes your item categories.",
      benefit: "Zero technical work required from you",
    },
    {
      stepNumber: "02",
      icon: Code2,
      title: "We Design & Code Your Website",
      description:
        "Our developers build your custom mobile menu, configure the WhatsApp checkout logic, generate your high-res table QR codes, and set up your private admin panel.",
      benefit: "Bespoke development tailored to your brand",
    },
    {
      stepNumber: "03",
      icon: Rocket,
      title: "Review, Launch & Handover",
      description:
        "We review the finished site together, perform any adjustments during your included revision round, and deliver your live website and print-ready QR code assets.",
      benefit: "Full client handover · 100% finished & ready",
    },
  ];

  return (
    <section id="how-we-work" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
            <span>Bespoke Agency Workflow</span>
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Our 3-Step Development Process
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base md:text-lg">
            You don&apos;t need to learn complicated software or manage servers. You hire our agency, send us your menu, and we deliver your finished website.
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

        {/* Agency Value Comparison Banner */}
        <div className="mt-12 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-brand-surface via-brand-surface to-brand-elevated p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-400">
                Why Hire Our Agency?
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl md:text-3xl">
                Tired of giving 25% to 30% of your earnings to food delivery aggregators?
              </h3>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Third-party delivery apps eat up your profit margins on every order. When {siteConfig.agencyName} develops your direct ordering website, your customers order straight to your kitchen. You own the customer relationship, retain 100% of your ticket price, and pay zero recurring platform commissions.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-4 text-center">
                <div className="text-xs font-bold uppercase tracking-wider text-red-400">Aggregator Apps</div>
                <div className="mt-2 text-2xl font-black text-red-300 sm:text-3xl">-25% to -30%</div>
                <div className="text-xs text-slate-400 mt-1">Per Order Commission Cut</div>
              </div>
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 text-center shadow-emerald-glow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">Your Own Website</div>
                <div className="mt-2 text-2xl font-black text-emerald-400 sm:text-3xl">0% Cut</div>
                <div className="text-xs text-emerald-300/80 mt-1">100% Retained by You</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
