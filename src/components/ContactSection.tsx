"use client";

import { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ChevronDown,
  Sparkles,
  Send,
  HelpCircle,
} from "lucide-react";

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [customMsg, setCustomMsg] = useState("");

  const faqs = [
    {
      q: "Do I have to pay monthly hosting fees?",
      a: "No! All our one-time packages (Starter, Smart Live, and Full Brand) come with 1 to 2 years of fast cloud hosting on global edge networks (Cloudflare/Netlify) included at zero extra cost. There are no surprise monthly server bills.",
    },
    {
      q: "Can I upgrade packages later as my restaurant expands?",
      a: "Yes! If you start with the Starter Menu (PKR 5,000) and later decide you want the live Cloudflare Admin Panel, you only pay the price difference to upgrade to the Smart Live Menu.",
    },
    {
      q: "How do I print the QR codes for my tables and counter?",
      a: "We provide you with print-ready vector PDF files styled with your restaurant's logo, colors, and instructions (e.g., 'Scan to Order on WhatsApp'). You can send this file to any local printing press or photo studio for table tents, stickers, or acrylic stands.",
    },
    {
      q: "Do customers need to download an application to order?",
      a: "Never. The digital menu opens directly in mobile Safari, Chrome, or any standard browser in under 200 milliseconds. When they tap 'Checkout', their order loads into WhatsApp without any app store download.",
    },
    {
      q: "How does payment work with WhatsApp ordering?",
      a: "Orders land on your kitchen counter or cashier's phone via WhatsApp. You can collect payment Cash on Delivery (COD), at the counter for dine-in, or send your Raast ID / Nayapay / Bank account details directly in the WhatsApp chat.",
    },
  ];

  const quickPrompts = [
    {
      label: "Ask about Starter (PKR 5K)",
      msg: `Hi ${siteConfig.agencyName}! I want to know more about the Starter Digital Menu package.`,
    },
    {
      label: "Book Smart Live Menu (PKR 10K)",
      msg: `Hi ${siteConfig.agencyName}! I would like to book the Smart Live Menu package with the mobile Admin Panel.`,
    },
    {
      label: "Ask about Full Brand Suite (PKR 15K)",
      msg: `Hi ${siteConfig.agencyName}! I'm interested in the Full Brand Suite with custom domain integration.`,
    },
    {
      label: "Custom Restaurant Setup",
      msg: `Hi ${siteConfig.agencyName}! I have multiple restaurant branches and would like a custom solution consultation.`,
    },
  ];

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    const url = getWhatsAppUrl(customMsg);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
            <span>Direct Restaurant Support</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Get Your Restaurant Live in 48 Hours
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Reach out via WhatsApp, phone, or email to discuss your menu layout, share photos, and launch your commission-free ordering system.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            href={getWhatsAppUrl(`Hello ${siteConfig.agencyName}, I would like to inquire about your digital menu packages.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-brand-border bg-brand-surface p-5 transition-all hover:border-emerald-500/50 hover:bg-brand-elevated"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-brand-dark transition-colors">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">WhatsApp / Call</div>
              <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                {siteConfig.phoneDisplay}
              </div>
              <div className="text-xs text-slate-400">Instant response in minutes</div>
            </div>
          </a>

          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="group flex items-center gap-4 rounded-xl border border-brand-border bg-brand-surface p-5 transition-all hover:border-emerald-500/50 hover:bg-brand-elevated"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-brand-dark transition-colors">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Official Email</div>
              <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors break-all">
                {siteConfig.supportEmail}
              </div>
              <div className="text-xs text-slate-400">For proposals &amp; invoices</div>
            </div>
          </a>

          <div className="flex items-center gap-4 rounded-xl border border-brand-border bg-brand-surface p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Headquarters</div>
              <div className="text-sm font-bold text-white">
                {siteConfig.officeLocation}
              </div>
              <div className="text-xs text-slate-400">Fast digital delivery worldwide</div>
            </div>
          </div>
        </div>

        {/* Interactive WhatsApp Quick Message Trigger */}
        <div className="mt-10 rounded-2xl border border-emerald-500/30 bg-brand-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Sparkles className="h-4 w-4" />
            <span>Interactive WhatsApp Quick Dispatch</span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
            Choose a quick topic or type your custom restaurant query
          </h3>

          {/* Quick Buttons */}
          <div className="mt-4 flex flex-wrap gap-2.5">
            {quickPrompts.map((item, idx) => (
              <a
                key={idx}
                href={getWhatsAppUrl(item.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-brand-elevated px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 hover:bg-brand-surface hover:text-emerald-400 transition-all"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          {/* Custom Message input */}
          <form onSubmit={handleSendCustom} className="mt-5 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="e.g. Hi! I run a burger cafe in Rawalpindi with 12 tables and need a QR menu..."
              className="flex-1 rounded-xl border border-slate-700 bg-brand-dark px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="btn-emerald-glow flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-brand-dark hover:bg-emerald-400 transition-colors shrink-0"
            >
              <span>Send to WhatsApp</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* FAQs Accordion */}
        <div className="mt-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <HelpCircle className="h-4 w-4" />
              <span>Got Questions?</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-white sm:text-3xl">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-brand-border bg-brand-surface overflow-hidden transition-colors hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-semibold text-white focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-emerald-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm leading-relaxed text-slate-300 border-t border-brand-border/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
