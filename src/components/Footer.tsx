"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { Code2, Heart, MessageCircle, Zap, Activity } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const isClinic = pathname?.startsWith("/clinics");

  const whatsappUrl = getWhatsAppUrl(
    isClinic
      ? `Hi ${siteConfig.agencyName}! I have a clinical website inquiry from your footer.`
      : `Hi ${siteConfig.agencyName}! I have a question from your website footer.`
  );

  return (
    <footer
      className={`border-t pt-12 pb-24 sm:pb-12 transition-colors ${
        isClinic
          ? "border-[#E7E5E4] dark:border-[#292524] bg-[#FAF8F5] dark:bg-[#0C0A09] text-[#78716C] dark:text-[#A8A29E]"
          : "border-brand-border bg-brand-dark text-slate-400"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Col 1: Brand Pitch */}
          <div className="md:col-span-2">
            <Link href={isClinic ? "/clinics" : "/"} className="inline-flex items-center gap-2">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm transition-all ${
                  isClinic
                    ? "bg-white dark:bg-[#1C1917] border-amber-500/30 text-[#D97706] dark:text-[#F59E0B]"
                    : "bg-brand-elevated border-emerald-500/30 text-emerald-500"
                }`}
              >
                {isClinic ? <Activity className="h-5 w-5" /> : <Code2 className="h-5 w-5" />}
              </div>
              <span
                className={`text-lg font-black tracking-tight ${
                  isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-white"
                }`}
              >
                {siteConfig.agencyName}
              </span>
            </Link>
            <p
              className={`mt-3 text-xs sm:text-sm leading-relaxed max-w-sm ${
                isClinic ? "text-[#57534E] dark:text-[#A8A29E]" : "text-slate-400"
              }`}
            >
              {isClinic
                ? "High-performance digital engineering for healthcare practices. Patient WhatsApp pre-triage, instant doctor availability toggles, and zero recurring SaaS fees."
                : siteConfig.agencyPitch}
            </p>
            <div
              className={`mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                isClinic
                  ? "border-amber-500/30 bg-[#FEF3C7] dark:bg-amber-500/10 text-[#C2410C] dark:text-[#F59E0B]"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
              }`}
            >
              <Zap className="h-3 w-3" />
              <span>
                {isClinic
                  ? "Handcrafted clinical websites · Cloudflare speed · 0% SaaS fees"
                  : "Handcrafted websites · Cloudflare speed · 0% commission"}
              </span>
            </div>
          </div>

          {/* Col 2: Clinic Packages */}
          <div>
            <div
              className={`text-xs font-bold uppercase tracking-wider ${
                isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-white"
              }`}
            >
              Medical &amp; Dental
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/clinics"
                  className={`transition-colors font-medium ${
                    isClinic
                      ? "text-[#1C1917] dark:text-[#F5F5F4] hover:text-[#D97706] dark:hover:text-[#F59E0B]"
                      : "text-slate-300 hover:text-emerald-400"
                  }`}
                >
                  Clinic Vertical Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/clinics/packages/starter-clinic/"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Starter Clinic (PKR 15K)
                </Link>
              </li>
              <li>
                <Link
                  href="/clinics/packages/smart-practice/"
                  className={`transition-colors font-medium ${
                    isClinic
                      ? "text-[#D97706] dark:text-[#F59E0B] hover:text-[#EA580C]"
                      : "text-teal-400 hover:text-emerald-400"
                  }`}
                >
                  Smart Practice (PKR 30K)
                </Link>
              </li>
              <li>
                <Link
                  href="/clinics/packages/flagship-center/"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Flagship Center (PKR 50K)
                </Link>
              </li>
              <li>
                <Link
                  href="/clinics#clinic-demo"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Live Doctor Triage Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Restaurant Packages */}
          <div>
            <div
              className={`text-xs font-bold uppercase tracking-wider ${
                isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-white"
              }`}
            >
              Food &amp; Dining
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/restaurants"
                  className={`transition-colors font-medium ${
                    isClinic
                      ? "text-[#57534E] dark:text-[#A8A29E] hover:text-[#D97706] dark:hover:text-[#F59E0B]"
                      : "text-slate-300 hover:text-emerald-400"
                  }`}
                >
                  Restaurant Vertical Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/starter-agency-website/"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Starter Website (PKR 5K)
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/pro-dynamic-website/"
                  className={`transition-colors ${
                    isClinic
                      ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]"
                      : "text-emerald-400 hover:text-emerald-300 font-medium"
                  }`}
                >
                  Pro Dynamic Menu (PKR 10K)
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/premium-business-suite/"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Premium Business (PKR 15K)
                </Link>
              </li>
              <li>
                <Link
                  href="/restaurants#demo"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Live Cheezious Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Agency Navigation */}
          <div>
            <div
              className={`text-xs font-bold uppercase tracking-wider ${
                isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-white"
              }`}
            >
              Agency Navigation
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Agency Main Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/clinics"
                  className={`transition-colors ${
                    isClinic ? "text-[#D97706] dark:text-[#F59E0B] font-medium" : "hover:text-emerald-400"
                  }`}
                >
                  Medical &amp; Dental Clinics
                </Link>
              </li>
              <li>
                <Link
                  href="/restaurants"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Restaurants &amp; Cafes
                </Link>
              </li>
              <li>
                <a
                  href="https://sample-clinic.helpexai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Al-Shifa Complex Demo ↗
                </a>
              </li>
              <li>
                <a
                  href="https://sample-clinic.helpexai.com/admin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors ${
                    isClinic ? "hover:text-[#D97706] dark:hover:text-[#F59E0B]" : "hover:text-emerald-400"
                  }`}
                >
                  Staff Reception Portal ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div>
            <div
              className={`text-xs font-bold uppercase tracking-wider ${
                isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-white"
              }`}
            >
              Direct Contact
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li
                className={`font-medium ${
                  isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-slate-300"
                }`}
              >
                {siteConfig.phoneDisplay}
              </li>
              <li className="break-all">{siteConfig.supportEmail}</li>
              <li className={`text-xs ${isClinic ? "text-[#78716C] dark:text-[#A8A29E]" : "text-slate-500"}`}>
                {siteConfig.officeLocation}
              </li>
              <li className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${
                    isClinic
                      ? "text-[#D97706] dark:text-[#F59E0B] hover:text-[#EA580C]"
                      : "text-emerald-400 hover:text-emerald-300"
                  }`}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Open WhatsApp Chat →</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
            isClinic
              ? "border-t border-[#E7E5E4] dark:border-[#292524] text-[#78716C] dark:text-[#A8A29E]"
              : "border-t border-brand-border text-slate-500"
          }`}
        >
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.agencyName}. Bespoke web development and business automation.
          </p>
          <div className="flex items-center gap-4">
            <span>Client Scope Agreement</span>
            <span>·</span>
            <span>Privacy Policy</span>
            <span>·</span>
            <span
              className={`flex items-center gap-1 ${
                isClinic ? "text-[#57534E] dark:text-[#A8A29E]" : "text-slate-400"
              }`}
            >
              Crafted with{" "}
              <Heart
                className={`h-3 w-3 ${
                  isClinic ? "fill-[#EA580C] text-[#EA580C]" : "fill-red-500 text-red-500"
                }`}
              />{" "}
              {isClinic ? "for Healthcare Practices" : "for Local Enterprises"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

