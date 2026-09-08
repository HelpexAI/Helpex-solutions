import { Check, Minus, Sparkles } from "lucide-react";
import Link from "next/link";

interface FeatureRow {
  service: string;
  starter: string | boolean;
  pro: string | boolean;
  premium: string | boolean;
  retainer: string | boolean;
}

export default function ComparisonMatrix() {
  const rows: FeatureRow[] = [
    {
      service: "Custom Menu & Contact Pages",
      starter: true,
      pro: true,
      premium: true,
      retainer: true,
    },
    {
      service: "WhatsApp Cart Ordering System",
      starter: true,
      pro: true,
      premium: true,
      retainer: true,
    },
    {
      service: "Custom Table QR Code Design",
      starter: true,
      pro: true,
      premium: true,
      retainer: true,
    },
    {
      service: "Live Admin Dashboard for Instant Updates",
      starter: false,
      pro: true,
      premium: true,
      retainer: true,
    },
    {
      service: "Custom Brand Theme",
      starter: false,
      pro: true,
      premium: true,
      retainer: true,
    },
    {
      service: "Custom Domain Attachment (.com / .pk)",
      starter: false,
      pro: false,
      premium: true,
      retainer: "Add-on / Existing",
    },
    {
      service: "Free Hosting Duration",
      starter: "1 Year Setup Included",
      pro: "2 Years Setup Included",
      premium: "2 Years Setup Included",
      retainer: "Continuous Active Care",
    },
    {
      service: "Delivery Timeframe",
      starter: "48 Hours",
      pro: "3–4 Business Days",
      premium: "4–5 Business Days",
      retainer: "Within 24h of WhatsApp text",
    },
    {
      service: "Total Agency Fee",
      starter: "PKR 5,000",
      pro: "PKR 10,000",
      premium: "PKR 15,000",
      retainer: "PKR 3,000 / mo",
    },
  ];

  const renderCellContent = (value: string | boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <div className="flex items-center justify-center">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
            <Check className="h-4 w-4 stroke-[3]" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center text-slate-400">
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
            <span>Clear Scope Boundaries &amp; Deliverables</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Compare Our Agency Packages
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Detailed breakdown of what our developers build, configure, and maintain for your restaurant.
          </p>
          <p className="mt-2 text-xs text-slate-400 md:hidden">
            ← Swipe horizontally on mobile to view all packages →
          </p>
        </div>

        {/* Matrix Container */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-2xl">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-brand-border bg-brand-dark/90">
                <th className="p-4 sm:p-5 font-bold text-white w-1/4">
                  Agency Services Included
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-slate-200">
                  Starter Website
                  <div className="text-xs font-normal text-slate-400">PKR 5,000 (One-Time)</div>
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-emerald-400 bg-emerald-950/20 border-x border-emerald-500/30 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-black uppercase text-brand-dark flex items-center gap-1">
                    <Sparkles className="h-2.5 w-2.5 fill-brand-dark" />
                    Popular
                  </div>
                  Pro Dynamic Menu
                  <div className="text-xs font-normal text-emerald-300">PKR 10,000 (One-Time)</div>
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-slate-200">
                  Premium Business
                  <div className="text-xs font-normal text-slate-400">PKR 15,000 (One-Time)</div>
                </th>
                <th className="p-4 sm:p-5 text-center font-bold text-slate-200">
                  Monthly Retainer
                  <div className="text-xs font-normal text-slate-400">PKR 3,000 / mo</div>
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
                    {row.service}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {renderCellContent(row.starter)}
                  </td>
                  <td className="p-4 sm:p-5 text-center bg-emerald-950/10 border-x border-emerald-500/20">
                    {renderCellContent(row.pro)}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {renderCellContent(row.premium)}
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
                  Full Scope Document
                </td>
                <td className="p-4 sm:p-5 text-center">
                  <Link
                    href="/packages/starter-agency-website/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Scope →
                  </Link>
                </td>
                <td className="p-4 sm:p-5 text-center bg-emerald-950/20 border-x border-emerald-500/30">
                  <Link
                    href="/packages/pro-dynamic-website/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Scope →
                  </Link>
                </td>
                <td className="p-4 sm:p-5 text-center">
                  <Link
                    href="/packages/premium-business-suite/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Scope →
                  </Link>
                </td>
                <td className="p-4 sm:p-5 text-center">
                  <Link
                    href="/packages/managed-agency-retainer/"
                    className="text-xs font-bold text-emerald-400 hover:underline"
                  >
                    View Scope →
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
