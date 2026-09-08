import { Code2, Percent, Clock, Zap } from "lucide-react";

export default function MetricsBar() {
  const metrics = [
    {
      value: "100%",
      label: "Custom Developed",
      subtext: "Bespoke website tailored to your brand",
      icon: Code2,
    },
    {
      value: "0%",
      label: "Food Commission",
      subtext: "Keep 100% of all customer bills",
      icon: Percent,
    },
    {
      value: "48–72h",
      label: "Rapid Delivery",
      subtext: "From menu photos to live site in 2–3 days",
      icon: Clock,
    },
    {
      value: "< 200ms",
      label: "Edge Load Speed",
      subtext: "High-speed cloud hosting included",
      icon: Zap,
    },
  ];

  return (
    <section id="services" className="border-y border-brand-border bg-brand-surface/40 py-8 sm:py-12">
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
