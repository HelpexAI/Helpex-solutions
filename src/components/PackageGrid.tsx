import { packagesData } from "@/data/packagesData";
import { siteConfig } from "@/data/siteConfig";
import PackageCard from "./PackageCard";

export default function PackageGrid() {
  return (
    <section id="packages" className="py-16 sm:py-24 bg-brand-dark relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
            <span>Bespoke Development · Fixed Project Scope · 0% Sales Cuts</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Choose Your Agency Development Package
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-300 sm:text-base md:text-lg">
            Hire {siteConfig.agencyName} to build your standalone restaurant website. We personally design, code, test, and hand over your finished project with zero monthly software platform fees.
          </p>
        </div>

        {/* Packages Grid: 2 per row on tablet and desktop */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 max-w-5xl mx-auto">
          {packagesData.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>

        {/* Bottom Agency Consultation Banner */}
        <div className="mt-12 text-center">
          <p className="text-xs text-slate-400 sm:text-sm">
            All one-time packages include custom frontend coding, WhatsApp order formatter logic, and QR code vector graphics. Need a multi-branch franchise architecture?{" "}
            <a
              href="#contact"
              className="font-semibold text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
            >
              Discuss your custom requirements directly with our developer
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
