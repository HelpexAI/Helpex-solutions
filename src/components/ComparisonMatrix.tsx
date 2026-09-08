import { Check, Minus, ArrowLeftRight } from "lucide-react";
import Link from "next/link";

interface FeatureRow {
  service: string;
  starter: string | boolean;
  pro: string | boolean;
  premium: string | boolean;
}

export default function ComparisonMatrix() {
  const rows: FeatureRow[] = [
    {
      service: "Custom Menu & Contact Pages",
      starter: true,
      pro: true,
      premium: true,
    },
    {
      service: "WhatsApp Cart Ordering System",
      starter: true,
      pro: true,
      premium: true,
    },
    {
      service: "Custom Table QR Code Design",
      starter: true,
      pro: true,
      premium: true,
    },
    {
      service: "Live Admin Dashboard for Instant Updates",
      starter: false,
      pro: true,
      premium: true,
    },
    {
      service: "Custom Brand Theme",
      starter: false,
      pro: true,
      premium: true,
    },
    {
      service: "Custom Domain Attachment (.com / .pk)",
      starter: false,
      pro: false,
      premium: true,
    },
    {
      service: "Free Hosting Duration",
      starter: "1 Year Setup Included",
      pro: "2 Years Setup Included",
      premium: "2 Years Setup Included",
    },
    {
      service: "Delivery Timeframe",
      starter: "48 Hours",
      pro: "3–4 Business Days",
      premium: "4–5 Business Days",
    },
    {
      service: "Total Agency Fee",
      starter: "PKR 5,000",
      pro: "PKR 10,000",
      premium: "PKR 15,000",
    },
  ];

  const renderCellContent = (value: string | boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <div className="flex items-center justify-center">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4 stroke-[3]" />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center text-zinc-400 dark:text-slate-600">
          <Minus className="h-5 w-5 stroke-[2.5]" />
        </div>
      );
    }
    return (
      <span className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-slate-200">
        {value}
      </span>
    );
  };

  return (
    <section id="comparison" className="py-16 sm:py-24 border-t border-brand-border bg-brand-surface/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <span>Clear Scope Boundaries &amp; Deliverables</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-4xl md:text-5xl">
            Compare Our Agency Packages
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-zinc-700 dark:text-slate-300 sm:text-base">
            Detailed breakdown of what our developers build, configure, and deliver for your restaurant.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-slate-400 md:hidden bg-brand-elevated px-3 py-1 rounded-full border border-brand-border">
            <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-500" />
            <span>Swipe horizontally on mobile to view full matrix</span>
          </div>
        </div>

        {/* Matrix Container */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-brand-border bg-brand-surface shadow-2xl">
          <table className="w-full min-w-[560px] sm:min-w-[620px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-brand-border bg-brand-elevated/80 dark:bg-brand-dark/90">
                <th className="p-3.5 sm:p-5 font-black text-zinc-950 dark:text-white w-1/3 text-xs sm:text-sm uppercase tracking-wider">
                  Agency Services Included
                </th>
                <th className="p-3.5 sm:p-5 text-center font-black text-zinc-950 dark:text-white">
                  <div className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white">
                    Starter Website
                  </div>
                  <div className="text-xs font-bold text-zinc-800 dark:text-slate-400 mt-1">
                    PKR 5,000 (One-Time)
                  </div>
                </th>
                <th className="p-3.5 sm:p-5 text-center font-black text-zinc-950 dark:text-white bg-emerald-500/5 dark:bg-emerald-950/20 border-x border-emerald-500/20">
                  <div className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white">
                    Pro Dynamic Menu
                  </div>
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                    PKR 10,000 (One-Time)
                  </div>
                </th>
                <th className="p-3.5 sm:p-5 text-center font-black text-zinc-950 dark:text-white">
                  <div className="text-sm sm:text-base font-extrabold text-zinc-950 dark:text-white">
                    Premium Business
                  </div>
                  <div className="text-xs font-bold text-zinc-800 dark:text-slate-400 mt-1">
                    PKR 15,000 (One-Time)
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className="transition-colors hover:bg-brand-elevated/60"
                >
                  <td className="p-3.5 sm:p-5 font-bold text-zinc-950 dark:text-slate-200 text-xs sm:text-sm">
                    {row.service}
                  </td>
                  <td className="p-3.5 sm:p-5 text-center">
                    {renderCellContent(row.starter)}
                  </td>
                  <td className="p-3.5 sm:p-5 text-center bg-emerald-500/5 dark:bg-emerald-950/10 border-x border-emerald-500/20">
                    {renderCellContent(row.pro)}
                  </td>
                  <td className="p-3.5 sm:p-5 text-center">
                    {renderCellContent(row.premium)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-brand-border bg-brand-elevated/80 dark:bg-brand-dark/70">
                <td className="p-3.5 sm:p-5 font-bold text-zinc-800 dark:text-slate-400 text-xs">
                  Full Scope Document
                </td>
                <td className="p-3.5 sm:p-5 text-center">
                  <Link
                    href="/packages/starter-agency-website/"
                    className="inline-flex items-center text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    View Scope →
                  </Link>
                </td>
                <td className="p-3.5 sm:p-5 text-center bg-emerald-500/5 dark:bg-emerald-950/20 border-x border-emerald-500/20">
                  <Link
                    href="/packages/pro-dynamic-website/"
                    className="inline-flex items-center text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    View Scope →
                  </Link>
                </td>
                <td className="p-3.5 sm:p-5 text-center">
                  <Link
                    href="/packages/premium-business-suite/"
                    className="inline-flex items-center text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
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
