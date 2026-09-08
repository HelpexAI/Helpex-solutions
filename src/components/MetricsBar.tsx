import { Percent, Zap, Smartphone, Clock } from "lucide-react";

export default function MetricsBar() {
  const metrics = [
    {
      value: "0%",
      label: "Commission Fees",
      subtext: "Keep 100% of your customer bills",
      icon: Percent,
    },
    {
      value: "< 200ms",
      label: "Edge Load Speed",
      subtext: "Cloudflare global edge network",
      icon: Zap,
    },
    {
      value: "100%",
      label: "Mobile Optimized",
      subtext: "Flawless touch & cart experience",
      icon: Smartphone,
    },
    {
      value: "24–48h",
      label: "Fast Turnaround",
      subtext: "From paper menu to live QR in 2 days",
      icon: Clock,
    },
  ];

  return (
    <section id="features" className="border-y border-brand-border bg-brand-surface/40 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-xl border border-brand-border bg-brand-surface/70 p-4 sm:p-6 transition-all hover:border-emerald-500/40 hover:bg-brand-elevated"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {metric.value}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-2 text-sm font-semibold text-emerald-400 sm:text-base">
                  {metric.label}
                </div>
                <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                  {metric.subtext}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
