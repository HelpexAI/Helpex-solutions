import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { blogsData } from "@/data/blogsData";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle2,
  MessageCircle,
  User,
} from "lucide-react";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogsData.find((p) => p.slug === params.slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: `${post.title} | ${siteConfig.agencyName}`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: Props) {
  const post = blogsData.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const consultationUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I just read "${post.title}" and would like to discuss building a website.`
  );

  return (
    <div className="flex flex-col w-full">
      {/* Studio Article Header */}
      <section className="relative overflow-hidden -mt-20 pt-36 pb-14 sm:-mt-24 sm:pt-44 sm:pb-16 bg-gradient-to-br from-[#F2F5FA] via-[#FFFFFF] to-[#E6EDF7] dark:from-[#07080B] dark:via-[#0B1220] dark:to-[#0F172A] border-b border-slate-200/80 dark:border-brand-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-500 dark:text-primary-400 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Blogs</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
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
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {post.author}
            </span>
          </div>

          <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white leading-[1.15]">
            {post.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-14 sm:py-20 bg-white dark:bg-brand-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Key Takeaways */}
          <div className="rounded-2xl border border-primary-500/25 bg-[#F8FAFC] dark:bg-brand-dark p-6 sm:p-7 mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-primary-500 dark:text-primary-400">
              Key Takeaways
            </div>
            <ul className="mt-4 space-y-2.5">
              {post.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm font-medium text-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            {post.sections.map((section, idx) => (
              <section key={idx}>
                <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-slate-950 dark:text-white">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 rounded-3xl border border-slate-200/90 dark:border-brand-border bg-gradient-to-br from-[#F2F5FA] via-[#FFFFFF] to-[#E6EDF7] dark:from-brand-dark dark:to-brand-elevated p-8 sm:p-10">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              Ready to build a zero-commission digital system?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Explore our tailored solutions for restaurants and clinics or message our developer directly on WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 px-6 py-3 text-sm font-semibold !text-white transition-all"
              >
                <MessageCircle className="h-4 w-4 fill-white" />
                <span>Discuss on WhatsApp</span>
              </a>
              <Link
                href="/restaurants"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-brand-border bg-white dark:bg-brand-surface px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:border-primary-500/40 transition-all"
              >
                <span>Restaurant Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/clinics"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-brand-border bg-white dark:bg-brand-surface px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:border-primary-500/40 transition-all"
              >
                <span>Clinic Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
