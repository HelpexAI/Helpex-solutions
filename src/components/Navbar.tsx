"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import { MessageCircle, Menu, X, ArrowRight, Code2, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Live Demo", href: "/#demo", isHighlight: true },
    { label: "Services", href: "/#services" },
    { label: "Packages", href: "/#packages" },
    { label: "How We Work", href: "/#how-we-work" },
    { label: "Agency FAQ", href: "/#agency-faq" },
    { label: "Contact", href: "/#contact" },
  ];

  const whatsappDirectUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I need a custom website developed for my restaurant.`
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-surface/85 backdrop-blur-xl transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-elevated border border-emerald-500/30 text-emerald-500 shadow-sm transition-all group-hover:border-emerald-500/60">
            <Code2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {siteConfig.agencyName}
              </span>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <span className="hidden text-[10px] font-medium tracking-wider text-slate-400 uppercase sm:inline-block">
              Restaurant Web Development Agency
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
                link.isHighlight
                  ? "text-emerald-500 hover:text-emerald-400 font-semibold flex items-center gap-1.5"
                  : "text-slate-300 hover:text-emerald-500"
              }`}
            >
              {link.isHighlight && (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
              )}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Header Actions: Live Showcase Badge, Theme Toggle, Hire Our Agency CTA, Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Showcase Pill Badge */}
          <a
            href="/#demo"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-elevated border border-emerald-500/30 text-xs font-semibold text-emerald-500 hover:border-emerald-500 transition-all shadow-sm shadow-emerald-500/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Live Showcase</span>
          </a>

          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* Hire Our Agency Direct CTA */}
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hire Our Agency"
            className="btn-emerald-glow flex items-center gap-2 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-brand-dark sm:px-4 sm:py-2.5 sm:text-sm hover:bg-emerald-400 transition-colors shrink-0"
          >
            <MessageCircle className="h-4 w-4 fill-brand-dark" />
            <span className="hidden xs:inline sm:inline">Hire Our Agency</span>
            <span className="xs:hidden sm:hidden">Hire Us</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-brand-border bg-brand-elevated text-slate-300 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-brand-border bg-brand-surface/98 px-4 pt-3 pb-6 md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-2.5">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                  link.isHighlight
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                    : "text-slate-200 hover:bg-brand-elevated hover:text-emerald-500"
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.isHighlight && <Sparkles className="h-4 w-4 text-emerald-400" />}
                  {link.label}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500" />
              </Link>
            ))}

            <div className="pt-3 border-t border-brand-border">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 py-3 text-center text-sm font-bold text-brand-dark shadow-emerald-glow"
              >
                <MessageCircle className="h-4 w-4 fill-brand-dark" />
                Chat with Our Developer on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
