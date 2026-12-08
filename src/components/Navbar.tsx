"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, verticalVisibility } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import {
  MessageCircle,
  Menu,
  X,
  ArrowRight,
  Code2,
  ChevronDown,
  UtensilsCrossed,
  Stethoscope,
  Bot,
  GraduationCap,
  ExternalLink,
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const serviceItems = [
    {
      label: "Restaurants & Cafes",
      href: "/restaurants",
      icon: UtensilsCrossed,
      external: false,
    },
    ...(verticalVisibility.clinics
      ? [
          {
            label: "Clinics & Medical",
            href: "/clinics",
            icon: Stethoscope,
            external: false,
          },
        ]
      : []),
    ...(verticalVisibility.fyp
      ? [
          {
            label: "University FYP Help",
            href: "/fyp",
            icon: GraduationCap,
            external: false,
          },
        ]
      : []),
    {
      label: "AI Receptionist (Standalone)",
      href: "https://receptionist.helpexai.com/",
      icon: Bot,
      external: true,
    },
  ];

  // Order: Home -> Services -> Blogs (second last) -> About Us (rightmost)
  const trailingLinks = [
    { label: "Blogs", href: "/blogs", activePrefix: "/blogs" },
    { label: "About Us", href: "/about", activePrefix: "/about" },
  ];

  const whatsappDirectUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I want to discuss a custom website and automation for my business.`
  );

  const isServicesActive =
    pathname?.startsWith("/restaurants") ||
    pathname?.startsWith("/clinics") ||
    pathname?.startsWith("/fyp");

  return (
    <header className="sticky top-0 z-50 w-full px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border border-slate-200/90 dark:border-brand-border bg-white/95 dark:bg-brand-surface/95 px-4 py-2 sm:px-6 sm:py-2.5 shadow-[0_8px_30px_rgb(15,23,42,0.06)] backdrop-blur-xl transition-all">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5 focus:outline-none">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 !text-white shadow-sm shadow-primary-500/30 transition-transform group-hover:scale-105">
            <Code2 className="h-4 w-4" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-black tracking-tight text-primary-500 dark:text-white sm:text-lg">
              HELPEX<span className="text-slate-900 dark:text-primary-400">AI</span>
            </span>
            <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400">
              SOLUTIONS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links: Home | Services | Contact | Blogs | About Us */}
        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-primary-500 dark:text-primary-400 font-semibold"
                : "text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 py-1.5 text-sm font-medium transition-colors ${
                isServicesActive
                  ? "text-primary-500 dark:text-primary-400 font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div role="menu" className="absolute left-0 top-full pt-3 w-72 z-50">
                <div className="rounded-2xl border border-slate-200 dark:border-brand-border bg-white dark:bg-brand-surface p-2 shadow-2xl">
                  <div className="space-y-1">
                    {serviceItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = !item.external && pathname?.startsWith(item.href);
                      const content = (
                        <>
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary-500/25 bg-primary-500/10 text-primary-500 dark:text-primary-400 group-hover:bg-primary-500 group-hover:!text-white transition-colors">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span
                            className={`text-sm font-semibold flex flex-1 items-center justify-between gap-2 ${
                              isActive
                                ? "text-primary-500 dark:text-primary-400"
                                : "text-slate-900 dark:text-white group-hover:text-primary-500 dark:group-hover:text-primary-400"
                            }`}
                          >
                            <span>{item.label}</span>
                            {item.external && (
                              <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary-500 shrink-0" />
                            )}
                          </span>
                        </>
                      );

                      const itemClassName = `group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        isActive
                          ? "bg-primary-50 dark:bg-primary-500/10"
                          : "hover:bg-slate-50 dark:hover:bg-brand-elevated"
                      }`;

                      if (item.external) {
                        return (
                          <a
                            key={item.href}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            role="menuitem"
                            onClick={() => setServicesOpen(false)}
                            className={itemClassName}
                          >
                            {content}
                          </a>
                        );
                      }

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className={itemClassName}
                        >
                          {content}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {trailingLinks.map((link) => {
            const isActive =
              link.activePrefix !== "/#contact" && pathname?.startsWith(link.activePrefix);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-primary-500 dark:text-primary-400 font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <ThemeToggle isClinic={false} />

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Us"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary-500 hover:bg-primary-600 px-5 py-2.5 text-xs sm:text-sm font-semibold !text-white shadow-sm shadow-primary-500/25 transition-all"
          >
            Contact Us
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-brand-border bg-slate-50 dark:bg-brand-elevated text-slate-700 dark:text-slate-300 hover:text-primary-500 md:hidden transition-colors"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-slate-200 dark:border-brand-border bg-white dark:bg-brand-surface px-4 pt-3 pb-5 shadow-2xl md:hidden">
          <div className="flex flex-col space-y-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-brand-elevated hover:text-primary-500 transition-colors"
            >
              <span>Home</span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-brand-elevated hover:text-primary-500 transition-colors"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-slate-200 dark:border-brand-border space-y-1">
                  {serviceItems.map((item) => {
                    const Icon = item.icon;
                    const mobileClassName =
                      "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-brand-elevated hover:text-primary-500 transition-colors";
                    if (item.external) {
                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setMobileMenuOpen(false)}
                          className={mobileClassName}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                            <span>{item.label}</span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                        </a>
                      );
                    }
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={mobileClassName}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {trailingLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-brand-elevated hover:text-primary-500 transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}

            <div className="pt-3 border-t border-slate-200 dark:border-brand-border">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-500 hover:bg-primary-600 py-3 text-center text-sm font-semibold !text-white shadow-md shadow-primary-500/25 transition-all"
              >
                <MessageCircle className="h-4 w-4 fill-white" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
