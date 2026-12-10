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
  Dumbbell,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
}

type MenuKey = "services" | "products";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState<Record<MenuKey, boolean>>({
    services: true,
    products: true,
  });
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const serviceItems: NavItem[] = [
    { label: "Restaurants & Cafes", href: "/restaurants", icon: UtensilsCrossed, external: false },
    ...(verticalVisibility.clinics
      ? [{ label: "Clinics & Medical", href: "/clinics", icon: Stethoscope, external: false }]
      : []),
    ...(verticalVisibility.fyp
      ? [{ label: "University FYP Help", href: "/fyp", icon: GraduationCap, external: false }]
      : []),
  ];

  const productItems: NavItem[] = [
    { label: "FitOps", href: "https://fitops.helpexai.com/", icon: Dumbbell, external: true },
    { label: "BusinessOS", href: "https://business.helpexai.com/", icon: Briefcase, external: true },
    { label: "AI Receptionist", href: "https://receptionist.helpexai.com/", icon: Bot, external: true },
  ];

  const dropdowns: { key: MenuKey; label: string; items: NavItem[]; active: boolean }[] = [
    {
      key: "services",
      label: "Services",
      items: serviceItems,
      active:
        !!pathname?.startsWith("/restaurants") ||
        !!pathname?.startsWith("/clinics") ||
        !!pathname?.startsWith("/fyp"),
    },
    { key: "products", label: "Products", items: productItems, active: false },
  ];

  const trailingLinks = [
    { label: "Blogs", href: "/blogs" },
    { label: "About Us", href: "/about" },
  ];

  const whatsappDirectUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I want to discuss a custom website and automation for my business.`
  );

  const renderDesktopItem = (item: NavItem, close: () => void) => {
    const Icon = item.icon;
    const isActive = !item.external && pathname?.startsWith(item.href);
    const className = `group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
      isActive ? "bg-primary-50 dark:bg-primary-500/10" : "hover:bg-slate-50 dark:hover:bg-brand-elevated"
    }`;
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
    return item.external ? (
      <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" role="menuitem" onClick={close} className={className}>
        {content}
      </a>
    ) : (
      <Link key={item.href} href={item.href} role="menuitem" onClick={close} className={className}>
        {content}
      </Link>
    );
  };

  const renderMobileItem = (item: NavItem) => {
    const Icon = item.icon;
    const className =
      "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-brand-elevated hover:text-primary-500 transition-colors";
    const inner = (
      <span className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 text-primary-500 dark:text-primary-400 shrink-0" />
        <span>{item.label}</span>
      </span>
    );
    return item.external ? (
      <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className={className}>
        {inner}
        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
      </a>
    ) : (
      <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className={className}>
        {inner}
        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
      </Link>
    );
  };

  const linkClass = (active: boolean) =>
    `text-sm font-medium transition-colors ${
      active
        ? "text-primary-500 dark:text-primary-400 font-semibold"
        : "text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400"
    }`;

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

        {/* Desktop Navigation: Home | Services | Products | Blogs | About Us */}
        <nav ref={navRef} className="hidden items-center gap-7 md:flex">
          <Link href="/" className={linkClass(pathname === "/")}>
            Home
          </Link>

          {dropdowns.map((menu) => (
            <div
              key={menu.key}
              className="relative"
              onMouseEnter={() => setOpenMenu(menu.key)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMenu((prev) => (prev === menu.key ? null : menu.key))}
                aria-expanded={openMenu === menu.key}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1.5 py-1.5 ${linkClass(menu.active)}`}
              >
                <span>{menu.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === menu.key ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu === menu.key && (
                <div role="menu" className="absolute left-0 top-full pt-3 w-72 z-50">
                  <div className="rounded-2xl border border-slate-200 dark:border-brand-border bg-white dark:bg-brand-surface p-2 shadow-2xl">
                    <div className="space-y-1">
                      {menu.items.map((item) => renderDesktopItem(item, () => setOpenMenu(null)))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {trailingLinks.map((link) => (
            <Link key={link.label} href={link.href} className={linkClass(!!pathname?.startsWith(link.href))}>
              {link.label}
            </Link>
          ))}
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

            {dropdowns.map((menu) => (
              <div key={menu.key}>
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => ({ ...prev, [menu.key]: !prev[menu.key] }))}
                  aria-expanded={mobileOpen[menu.key]}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-brand-elevated hover:text-primary-500 transition-colors"
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileOpen[menu.key] ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileOpen[menu.key] && (
                  <div className="mt-1 ml-3 pl-3 border-l border-slate-200 dark:border-brand-border space-y-1">
                    {menu.items.map(renderMobileItem)}
                  </div>
                )}
              </div>
            ))}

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
