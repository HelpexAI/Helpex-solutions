"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import { MessageCircle, Menu, X, ArrowRight, Code2, Sparkles, Activity } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isClinic = pathname?.startsWith("/clinics");

  const navLinks = isClinic
    ? [
        { label: "Clinic Solutions", href: "/clinics" },
        { label: "Doctor Triage Demo", href: "/clinics#clinic-demo", isHighlight: true },
        { label: "Clinic Packages", href: "/clinics#clinic-packages" },
        { label: "Restaurants", href: "/restaurants" },
        { label: "Agency Hub", href: "/" },
      ]
    : [
        { label: "Restaurants", href: "/restaurants" },
        { label: "Clinics", href: "/clinics" },
        { label: "Live Demo", href: "/restaurants#demo", isHighlight: true },
        { label: "Agency Hub", href: "/" },
        { label: "Contact", href: "/#contact" },
      ];

  const whatsappDirectUrl = getWhatsAppUrl(
    isClinic
      ? `Hi ${siteConfig.agencyName}! I want to discuss a custom medical/dental clinic website and WhatsApp triage system.`
      : `Hi ${siteConfig.agencyName}! I want to discuss a custom website and automation for my business.`
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-all ${
        isClinic
          ? "border-[#E7E5E4] dark:border-[#292524] bg-[#FAF8F5]/90 dark:bg-[#0C0A09]/90"
          : "border-brand-border bg-brand-surface/85"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href={isClinic ? "/clinics" : "/"} className="group flex items-center gap-2.5 focus:outline-none">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm transition-all ${
              isClinic
                ? "bg-white dark:bg-[#1C1917] border-amber-500/30 text-[#D97706] dark:text-[#F59E0B] group-hover:border-amber-500/60"
                : "bg-brand-elevated border-emerald-500/30 text-emerald-500 group-hover:border-emerald-500/60"
            }`}
          >
            {isClinic ? <Activity className="h-5 w-5" /> : <Code2 className="h-5 w-5" />}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className={`text-lg font-extrabold tracking-tight sm:text-xl ${
                  isClinic ? "text-[#1C1917] dark:text-[#F5F5F4]" : "text-white"
                }`}
              >
                {siteConfig.agencyName}
              </span>
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isClinic ? "bg-orange-400" : "bg-emerald-400"
                  }`}
                ></span>
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    isClinic ? "bg-[#EA580C]" : "bg-emerald-500"
                  }`}
                ></span>
              </span>
            </div>
            <span
              className={`hidden text-[10px] font-medium tracking-wider uppercase sm:inline-block ${
                isClinic ? "text-[#78716C] dark:text-[#A8A29E]" : "text-slate-400"
              }`}
            >
              {isClinic ? "Healthcare Digital Engineering Agency" : "Digital Engineering & Automation Agency"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isClinic
                  ? link.isHighlight
                    ? "text-[#C2410C] dark:text-[#F59E0B] hover:text-[#EA580C] dark:hover:text-amber-400 font-semibold flex items-center gap-1.5"
                    : "text-[#57534E] dark:text-[#A8A29E] hover:text-[#D97706] dark:hover:text-[#F59E0B]"
                  : link.isHighlight
                  ? "text-emerald-500 hover:text-emerald-400 font-semibold flex items-center gap-1.5"
                  : "text-slate-300 hover:text-emerald-500"
              }`}
            >
              {link.isHighlight && (
                <span className="relative flex h-1.5 w-1.5">
                  <span
                    className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      isClinic ? "bg-orange-400" : "bg-emerald-400"
                    }`}
                  ></span>
                  <span
                    className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                      isClinic ? "bg-[#EA580C]" : "bg-emerald-500"
                    }`}
                  ></span>
                </span>
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Header Actions: Live Showcase Pill Badge, Theme Toggle, CTA, Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Showcase Pill Badge */}
          <a
            href={isClinic ? "/clinics#clinic-demo" : "/restaurants#demo"}
            className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm ${
              isClinic
                ? "bg-[#FEF3C7] dark:bg-amber-500/10 border border-amber-500/30 text-[#D97706] dark:text-[#F59E0B] hover:border-amber-500 shadow-amber-500/10"
                : "bg-brand-elevated border border-emerald-500/30 text-emerald-500 hover:border-emerald-500 shadow-emerald-500/10"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  isClinic ? "bg-orange-400" : "bg-emerald-400"
                }`}
              ></span>
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  isClinic ? "bg-[#EA580C]" : "bg-emerald-500"
                }`}
              ></span>
            </span>
            <span>{isClinic ? "Clinic Live Demo" : "Live Showcase"}</span>
          </a>

          {/* Theme Toggle Button */}
          <ThemeToggle isClinic={isClinic} />

          {/* Hire / Consult CTA */}
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={isClinic ? "Consult Clinic Team" : "Hire Our Agency"}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold sm:px-4 sm:py-2.5 sm:text-sm transition-all shrink-0 ${
              isClinic
                ? "bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#F59E0B] text-white shadow-md shadow-orange-700/20 hover:shadow-lg hover:shadow-orange-700/30"
                : "btn-emerald-glow bg-emerald-500 text-brand-dark hover:bg-emerald-400"
            }`}
          >
            <MessageCircle className={`h-4 w-4 ${isClinic ? "fill-white text-white" : "fill-brand-dark"}`} />
            <span className="hidden xs:inline sm:inline">{isClinic ? "Consult Clinic Team" : "Hire Our Agency"}</span>
            <span className="xs:hidden sm:hidden">{isClinic ? "Consult Us" : "Hire Us"}</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border md:hidden transition-colors ${
              isClinic
                ? "border-[#E7E5E4] dark:border-[#292524] bg-white dark:bg-[#1C1917] text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F5F4]"
                : "border-brand-border bg-brand-elevated text-slate-300 hover:text-white"
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className={`border-b px-4 pt-3 pb-6 md:hidden animate-in fade-in slide-in-from-top-2 duration-200 ${
            isClinic
              ? "border-[#E7E5E4] dark:border-[#292524] bg-[#FAF8F5] dark:bg-[#0C0A09]"
              : "border-brand-border bg-brand-surface/98"
          }`}
        >
          <div className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                  isClinic
                    ? link.isHighlight
                      ? "bg-[#FEF3C7] dark:bg-amber-500/10 text-[#C2410C] dark:text-[#F59E0B] border border-amber-500/30"
                      : "text-[#57534E] dark:text-[#A8A29E] hover:bg-white dark:hover:bg-[#1C1917] hover:text-[#D97706] dark:hover:text-[#F59E0B]"
                    : link.isHighlight
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                    : "text-slate-200 hover:bg-brand-elevated hover:text-emerald-500"
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.isHighlight && (
                    <Sparkles className={`h-4 w-4 ${isClinic ? "text-[#D97706]" : "text-emerald-400"}`} />
                  )}
                  {link.label}
                </span>
                <ArrowRight
                  className={`h-4 w-4 ${isClinic ? "text-[#78716C] dark:text-[#A8A29E]" : "text-slate-500"}`}
                />
              </Link>
            ))}

            <div className={`pt-3 border-t ${isClinic ? "border-[#E7E5E4] dark:border-[#292524]" : "border-brand-border"}`}>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 text-center text-sm font-bold shadow-md transition-all ${
                  isClinic
                    ? "bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#EA580C] hover:to-[#F59E0B] text-white shadow-orange-700/20"
                    : "bg-emerald-500 text-brand-dark shadow-emerald-glow"
                }`}
              >
                <MessageCircle className={`h-4 w-4 ${isClinic ? "fill-white text-white" : "fill-brand-dark"}`} />
                {isClinic ? "Chat with Healthcare Engineer" : "Chat with Our Developer on WhatsApp"}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

