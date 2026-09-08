import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { UtensilsCrossed, Shield, Zap, Heart, MessageCircle } from "lucide-react";

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I have an inquiry from your website footer.`
  );

  return (
    <footer className="border-t border-brand-border bg-brand-dark pt-12 pb-24 sm:pb-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Col 1: Brand Pitch */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-elevated border border-emerald-500/30 text-emerald-400">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                {siteConfig.agencyName}
              </span>
            </Link>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400 max-w-sm">
              {siteConfig.agencyPitch}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
              <Zap className="h-3 w-3" />
              <span>Engineered for speed with Next.js &amp; Cloudflare</span>
            </div>
          </div>

          {/* Col 2: Packages */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Digital Packages
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/packages/starter-menu/" className="hover:text-emerald-400 transition-colors">
                  Starter Menu (PKR 5,000)
                </Link>
              </li>
              <li>
                <Link href="/packages/smart-live-menu/" className="hover:text-emerald-400 transition-colors text-emerald-400 font-medium">
                  Smart Live Menu (PKR 10,000)
                </Link>
              </li>
              <li>
                <Link href="/packages/full-brand-suite/" className="hover:text-emerald-400 transition-colors">
                  Full Brand Suite (PKR 15,000)
                </Link>
              </li>
              <li>
                <Link href="/packages/hands-free-retainer/" className="hover:text-emerald-400 transition-colors">
                  Hands-Free Retainer (PKR 3.5K/mo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#features" className="hover:text-emerald-400 transition-colors">
                  Features &amp; Speed
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-emerald-400 transition-colors">
                  0% Commission System
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-emerald-400 transition-colors">
                  Package Comparison
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400 transition-colors">
                  Contact &amp; FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Direct Contact
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li className="text-slate-300 font-medium">
                {siteConfig.phoneDisplay}
              </li>
              <li className="break-all">
                {siteConfig.supportEmail}
              </li>
              <li className="text-xs text-slate-500">
                {siteConfig.officeLocation}
              </li>
              <li className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Open WhatsApp Chat →</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-brand-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.agencyName}. All rights reserved. Zero-commission digital restaurant infrastructure.
          </p>
          <div className="flex items-center gap-4">
            <span>Terms of Scope</span>
            <span>·</span>
            <span>Privacy Policy</span>
            <span>·</span>
            <span className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="h-3 w-3 fill-red-500 text-red-500" /> for Pakistani Eateries
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
