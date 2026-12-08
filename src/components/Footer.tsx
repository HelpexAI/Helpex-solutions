"use client";

import Link from "next/link";
import { siteConfig, verticalVisibility } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  Code2,
  MessageCircle,
  Mail,
  Phone,
  Globe,
  UtensilsCrossed,
  Stethoscope,
} from "lucide-react";

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I have a question from your website footer.`
  );

  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 dark:border-brand-border bg-gradient-to-br from-[#F3F6FA] via-[#F7F9FC] to-[#E6EEF8] dark:from-[#07080B] dark:via-[#0B1220] dark:to-[#0F172A] pt-14 pb-24 sm:pb-10 transition-colors">
      {/* Subtle Background Circular Arc Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 -top-24 h-[460px] w-[460px] rounded-full border-[56px] border-primary-500/[0.045] dark:border-primary-400/[0.05]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Brand Logo, Headline & Action Icon Pills */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 !text-white shadow-sm shadow-primary-500/25">
                  <Code2 className="h-4 w-4" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-base font-black tracking-tight text-primary-500 dark:text-white">
                    HELPEX<span className="text-slate-900 dark:text-primary-400">AI</span>
                  </span>
                  <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-slate-500 dark:text-slate-400">
                    SOLUTIONS
                  </span>
                </div>
              </Link>

              <p className="mt-6 max-w-xs text-2xl sm:text-[26px] font-bold tracking-[-0.025em] leading-[1.2] text-slate-950 dark:text-white">
                We build software that moves businesses forward.
              </p>
            </div>

            {/* Rounded Icon Pills */}
            <div className="mt-8 flex items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1EAF5] dark:bg-primary-500/15 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:!text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1EAF5] dark:bg-primary-500/15 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:!text-white transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={`tel:${siteConfig.whatsappNumber}`}
                aria-label="Call"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1EAF5] dark:bg-primary-500/15 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:!text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <Link
                href="/restaurants"
                aria-label="Restaurant Solutions"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1EAF5] dark:bg-primary-500/15 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:!text-white transition-colors"
              >
                <UtensilsCrossed className="h-4 w-4" />
              </Link>
              {verticalVisibility.clinics ? (
                <Link
                  href="/clinics"
                  aria-label="Clinic Solutions"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1EAF5] dark:bg-primary-500/15 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:!text-white transition-colors"
                >
                  <Stethoscope className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href="https://sample.helpexai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live Prototype"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E1EAF5] dark:bg-primary-500/15 text-primary-500 dark:text-primary-400 hover:bg-primary-500 hover:!text-white transition-colors"
                >
                  <Globe className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Middle Column: Services & Contact */}
          <div className="lg:col-span-5 space-y-9">
            {/* SERVICES */}
            <div>
              <div className="border-b border-slate-300/70 dark:border-brand-border pb-2.5 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                Services
              </div>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link href="/restaurants" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                    Restaurant Websites
                  </Link>
                </li>
                <li>
                  <Link href="/restaurants#demo" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                    Table QR Ordering
                  </Link>
                </li>
                <li>
                  <Link href="/restaurants#packages" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                    Inventory &amp; Admin Panels
                  </Link>
                </li>
                <li>
                  <a
                    href="https://receptionist.helpexai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    AI Receptionist (Standalone)
                  </a>
                </li>
                {verticalVisibility.clinics && (
                  <>
                    <li>
                      <Link href="/clinics" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                        Clinic Websites
                      </Link>
                    </li>
                    <li>
                      <Link href="/clinics#clinic-demo" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                        Patient Triage Systems
                      </Link>
                    </li>
                  </>
                )}
                {verticalVisibility.fyp && (
                  <>
                    <li>
                      <Link href="/fyp" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                        University FYP Help
                      </Link>
                    </li>
                    <li>
                      <Link href="/fyp#fyp-packages" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                        FYP Source &amp; AI Projects
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <div className="border-b border-slate-300/70 dark:border-brand-border pb-2.5 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
                Contact
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-400">
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors break-all"
                >
                  {siteConfig.supportEmail}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Company */}
          <div className="lg:col-span-3">
            <div className="border-b border-slate-300/70 dark:border-brand-border pb-2.5 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Company
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/restaurants" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                  Restaurants
                </Link>
              </li>
              {verticalVisibility.clinics && (
                <li>
                  <Link href="/clinics" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                    Clinics
                  </Link>
                </li>
              )}
              {verticalVisibility.fyp && (
                <li>
                  <Link href="/fyp" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                    University FYP
                  </Link>
                </li>
              )}
              <li>
                <Link href="/blogs" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-300/60 dark:border-brand-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.agencyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
