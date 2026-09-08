import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { Code2, Heart, MessageCircle, Zap } from "lucide-react";

export default function Footer() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I have a question from your website footer.`
  );

  return (
    <footer className="border-t border-brand-border bg-brand-dark pt-12 pb-24 sm:pb-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Col 1: Brand Pitch */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-elevated border border-emerald-500/30 text-emerald-500">
                <Code2 className="h-5 w-5" />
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
              <span>Handcrafted websites · Cloudflare speed · 0% commission</span>
            </div>
          </div>

          {/* Col 2: Packages */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Agency Packages
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/packages/starter-agency-website/" className="hover:text-emerald-400 transition-colors">
                  Starter Website (PKR 5K)
                </Link>
              </li>
              <li>
                <Link href="/packages/pro-dynamic-website/" className="hover:text-emerald-400 transition-colors text-emerald-400 font-medium">
                  Pro Dynamic Menu (PKR 10K)
                </Link>
              </li>
              <li>
                <Link href="/packages/premium-business-suite/" className="hover:text-emerald-400 transition-colors">
                  Premium Business Suite (PKR 15K)
                </Link>
              </li>
              <li>
                <Link href="/packages/managed-agency-retainer/" className="hover:text-emerald-400 transition-colors">
                  Dedicated Retainer (PKR 3K/mo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </div>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  Agency Services
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-emerald-400 transition-colors">
                  Packages &amp; Pricing
                </a>
              </li>
              <li>
                <a href="#how-we-work" className="hover:text-emerald-400 transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#agency-faq" className="hover:text-emerald-400 transition-colors">
                  Agency FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400 transition-colors">
                  Contact Developer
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
            &copy; {new Date().getFullYear()} {siteConfig.agencyName}. Bespoke web development and design for restaurants and food brands.
          </p>
          <div className="flex items-center gap-4">
            <span>Client Scope Agreement</span>
            <span>·</span>
            <span>Privacy Policy</span>
            <span>·</span>
            <span className="flex items-center gap-1 text-slate-400">
              Crafted with <Heart className="h-3 w-3 fill-red-500 text-red-500" /> for Restaurant Brands
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
