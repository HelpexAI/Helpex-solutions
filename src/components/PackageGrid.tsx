import { packagesData } from "@/data/packagesData";
import PackageCard from "./PackageCard";

export default function PackageGrid() {
  return (
    <section id="packages" className="py-16 sm:py-24 bg-brand-dark relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
            <span>Transparent One-Time Pricing · Zero Hidden Costs</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Choose Your Restaurant&apos;s Digital Tier
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-300 sm:text-base md:text-lg">
            Whether you run a single takeaway kiosk or an established multi-branch dining chain, our packages are built with complete scope transparency and zero recurring platform commissions.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {packagesData.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 sm:text-sm">
            All one-time packages include initial QR generation, mobile checkout engine, and deployment. Need a custom franchise setup?{" "}
            <a
              href="#contact"
              className="font-semibold text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
            >
              Speak directly with our engineering team
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
