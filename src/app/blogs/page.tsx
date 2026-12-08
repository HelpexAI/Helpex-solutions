import Link from "next/link";
import type { Metadata } from "next";
import { blogsData } from "@/data/blogsData";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: `Blogs & Insights | ${siteConfig.agencyName}`,
  description:
    "Practical guides and insights on restaurant ordering websites, table QR menus, clinic patient triage, inventory automation, and WhatsApp lead workflows.",
};

export default function BlogsPage() {
  const featuredPost = blogsData[0];
  const consultationUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I read your blog and want to discuss a custom website for my business.`
  );

  return (
    <div className="flex flex-col w-full">
      {/* 1. Split Studio Hero (Text Left, Featured Visual Right) */}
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
                <BookOpen className="h-3.5 w-3.5" />
                <span>Insights &amp; Engineering Guides</span>
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-5xl lg:text-[52px] leading-[1.1]">
                Practical insights for{" "}
                <span className="font-bold text-primary-500 dark:text-primary-400">
                  modern businesses
                </span>
                .
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Explore guides on eliminating aggregator commissions, streamlining WhatsApp ordering for restaurants, and automating patient triage for medical and dental clinics.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/blogs/${featuredPost.slug}/`}
                  className="btn-primary-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3.5 text-sm font-semibold !text-white shadow-lg shadow-primary-500/25 transition-all"
                >
                  <span>Read Featured Article</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={consultationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-brand-surface hover:border-primary-500/50 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white shadow-sm transition-all"
                >
                  <MessageCircle className="h-4 w-4 text-primary-500 dark:text-primary-400" />
                  <span>Talk to Our Team</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div
                  className="absolute -bottom-6 left-8 right-8 h-10 rounded-full bg-slate-900/15 dark:bg-black/50 blur-xl"
                  aria-hidden="true"
                />

                <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-[#0A192F] p-6 sm:p-7 shadow-[0_24px_60px_-15px_rgba(24,82,155,0.35)] overflow-hidden">
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                    viewBox="0 0 600 420"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="blogWaveGlow" cx="75%" cy="40%" r="65%">
                        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
                        <stop offset="50%" stopColor="#18529b" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#0A192F" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <rect width="600" height="420" fill="url(#blogWaveGlow)" />
                    <path
                      d="M-30 300 C 140 210, 280 350, 440 210 C 520 140, 580 150, 640 120"
                      stroke="#60A5FA"
                      strokeOpacity="0.45"
                      strokeWidth="2.5"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                      <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                      Featured Brief
                    </span>
                    <span className="rounded-full bg-primary-500 px-3 py-1 text-[10px] font-bold !text-white">
                      {featuredPost.category}
                    </span>
                  </div>

                  <div className="relative z-10 mt-5">
                    <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {featuredPost.title}
                    </h2>
                    <div className="mt-4 space-y-2">
                      {featuredPost.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-blue-100/85">
                          <CheckCircle2 className="h-3.5 w-3.5 text-blue-300 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-blue-200/80">
                      <span>{featuredPost.publishedAt}</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Articles Listing Section */}
      <section className="py-16 sm:py-24 bg-white dark:bg-brand-surface border-t border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 dark:border-brand-border pb-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
                Latest Articles
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
                Published Guides
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {blogsData.length} {blogsData.length === 1 ? "Article" : "Articles"} Available
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 max-w-3xl">
            {blogsData.map((post) => (
              <article
                key={post.slug}
                className="group rounded-3xl border border-slate-200/90 dark:border-brand-border bg-[#F8FAFC] dark:bg-brand-dark p-7 sm:p-9 transition-all hover:border-primary-500/50 hover:shadow-lg hover:shadow-primary-500/5"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="rounded-full bg-primary-500/10 border border-primary-500/25 px-3 py-1 font-semibold text-primary-500 dark:text-primary-400">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                  <Link href={`/blogs/${post.slug}/`}>{post.title}</Link>
                </h3>

                <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-brand-border flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    By {post.author}
                  </span>
                  <Link
                    href={`/blogs/${post.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-500 dark:text-primary-400 hover:underline"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
