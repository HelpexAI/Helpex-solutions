import { Check, Minus, Sparkles, HelpCircle } from "lucide-react";
import Link from "next/link";

interface FeatureRow {
  feature: string;
  tooltip?: string;
  starter: string | boolean;
  smart: string | boolean;
  brand: string | boolean;
  retainer: string | boolean;
}

export default function ComparisonMatrix() {
  const rows: FeatureRow[] = [
    {
      feature: "Setup Fee",
      starter: "PKR 5,000",
      smart: "PKR 10,000",
      brand: "PKR 15,000",
      retainer: "PKR 0 (With tier)",
    },
    {
      feature: "Monthly Platform Fee",
      starter: "PKR 0 (Free)",
      smart: "PKR 0 (Free)",
      brand: "PKR 0 (Free)",
      retainer: "PKR 3,500 / mo",
    },
    {
      feature: "Menu Web Page",
      starter: true,
      smart: true,
      brand: true,
      retainer: true,
    },
    {
      feature: "WhatsApp Cart Checkout",
      starter: true,
      smart: true,
      brand: true,
      retainer: true,
    },
    {
      feature: "Table QR Code Design",
      starter: true,
      smart: true,
      brand: true,
      retainer: true,
    },
    {
      feature: "Self-Service Live Admin Panel",
      starter: false,
      smart: true,
      brand: true,
      retainer: true,
    },
    {
      feature: "Custom Domain (.com) Support",
      starter: false,
      smart: false,
      brand: true,
      retainer: "Add-on / Existing",
    },
    {
      feature: "Included Free Hosting Period",
      starter: "1 Year Netlify",
      smart: "2 Years Cloudflare",
      brand: "2 Years Cloudflare",
      retainer: "Continuous Active",
    },
    {
      feature: "Turnaround Time",
      starter: "48 Hours",
      smart: "3–4 Days",
      brand: "5 Days",
      retainer: "24h Guaranteed",
    },
    {
      feature: "Price & Item Changes",
      starter: "PKR 500 / overhaul",
      smart: "Unlimited self-serve",
      brand: "Unlimited self-serve",
      retainer: "Unlimited via WhatsApp",
    },
  ];

  const renderCellContent = (value: string | boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <div className="flex items-center justify-center">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
            <Check className="h-4 w-4 stroke-[3]" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center text-slate-600">
          <Minus className="h-5 w-5 stroke-[2]" />
        </div>
      );
    }
    return (
      <span className="text-xs sm:text-sm font-medium text-slate-200">
        {value}
      </span>
    );
  };

  return (
    <section id="comparison" className="py-16 sm:py-24 border-t border-brand-border bg-brand-surface/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
            <span>Feature By Feature Transparency</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Compare All 4 Packages
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Know exactly what you are paying for with zero surprise invoices or hidden maintenance charges.
          </p>
          <p className="mt-2 text-xs text-slate-400 md:hidden">
            ← Swipe horizontally on mobile to view full matrix →
          </p>
        </div>

        {/* Matrix Container */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-2xl">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-brand-border bg-brand-dark/90">
                <th className="p-4 sm:p-5 font-bold text-white w-1/4">
                  Feature / Capability
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-slate-200">
                  Starter Digital
                  <div className="text-xs font-normal text-slate-400">PKR 5,000</div>
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-emerald-400 bg-emerald-950/20 border-x border-emerald-500/30 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-black uppercase text-brand-dark flex items-center gap-1">
                    <Sparkles className="h-2.5 w-2.5 fill-brand-dark" />
                    Popular
                  </div>
                  Smart Live Menu
                  <div className="text-xs font-normal text-emerald-300">PKR 10,000</div>
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-slate-200">
                  Full Brand Suite
                  <div className="text-xs font-normal text-slate-400">PKR 15,000</div>
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-slate-200">
                  Hands-Free Partner
                  <div className="text-xs font-normal text-slate-400">PKR 3,500/mo</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="transition-colors hover:bg-brand-elevated/50"
                >
                  <td className="p-4 sm:p-5 font-semibold text-slate-200 text-xs sm:text-sm">
                    {row.feature}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {renderCellContent(row.starter)}
                  </td>
                  <td className="p-4 sm:p-5 text-center bg-emerald-950/10 border-x border-emerald-500/20">
                    {renderCellContent(row.smart)}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {renderCellContent(row.brand)}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {renderCellContent(row.retainer)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-brand-border bg-brand-dark/70">
                <td className="p-4 sm:p-5 font-semibold text-slate-400 text-xs">
                  Detailed Scope
                </td>
                <td className="p-4 sm:p-5 text-center">
                  <Link
                    href="/packages/starter-menu/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Terms →
                  </Link>
                </td>
                <td className="p-4 sm:p-5 text-center bg-emerald-950/20 border-x border-emerald-500/30">
                  <Link
                    href="/packages/smart-live-menu/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Terms →
                  </Link>
                </td>
                <td className="p-4 sm:p-5 text-center">
                  <Link
                    href="/packages/full-brand-suite/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Terms →
                  </Link>
                </td>
                <td className="p-4 sm:p-5 text-center">
                  <Link
                    href="/packages/hands-free-retainer/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Terms →
                  </Link>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
