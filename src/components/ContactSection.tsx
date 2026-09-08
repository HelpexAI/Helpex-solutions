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
  Code2,
} from "lucide-react";

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [customMsg, setCustomMsg] = useState("");

  const faqs = [
    {
      q: "Do I have to pay monthly hosting or platform fees?",
      a: "No! All our one-time website development packages (Starter, Pro Dynamic, and Premium Suite) come with 1 to 2 years of fast cloud hosting setup included at no extra charge. We build you a standalone website, not a recurring subscription software.",
    },
    {
      q: "How do I send my menu items to your developers?",
      a: "Simply WhatsApp us clear photos of your current paper menu or your designer PDF file, your restaurant logo, and business hours. Our team types, formats, and categorizes everything for you.",
    },
    {
      q: "How do I print the QR codes for my tables?",
      a: "We design and send you print-ready, high-resolution vector PDF files styled with your logo and brand colors. You can send this directly to any local printer to produce acrylic table stands, table stickers, or counter cards.",
    },
    {
      q: "Can I update my prices later without hiring you again?",
      a: "Yes! If you choose the Pro Dynamic Menu or Premium Business Suite, we build a private phone-friendly Admin Panel just for you. You can change prices, add dishes, or toggle sold-out items in 5 seconds from your phone.",
    },
    {
      q: "How does payment work with WhatsApp ordering?",
      a: "When a customer taps 'Order Now', their complete itemized order with table number or delivery address is sent directly to your restaurant's WhatsApp phone. You can accept Cash on Delivery, counter payment, or reply with your Raast / bank transfer details.",
    },
  ];

  const quickPrompts = [
    {
      label: "Ask About Starter Website (PKR 5,000)",
      msg: `Hi ${siteConfig.agencyName}! I'm interested in the Starter Restaurant Website (PKR 5,000) for my eatery.`,
    },
    {
      label: "Order Pro Menu + Admin Panel (PKR 10,000)",
      msg: `Hi ${siteConfig.agencyName}! I want to order the Pro Dynamic Menu with mobile Admin Panel (PKR 10,000).`,
    },
    {
      label: "Book Full Business Suite (PKR 15,000)",
      msg: `Hi ${siteConfig.agencyName}! I want to book the Premium Business Suite with custom domain attachment (PKR 15,000).`,
    },
    {
      label: "General Question / Custom Request",
      msg: `Hi ${siteConfig.agencyName}! I have a custom inquiry regarding website development for my restaurant.`,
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
            <span>Direct Developer Communication</span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
            Ready to Build Your Restaurant&apos;s Website?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
            Message our team on WhatsApp. Share your restaurant name and menu, and we will get your project started within 24 hours.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <a
            href={getWhatsAppUrl(`Hello ${siteConfig.agencyName}, I would like to discuss building a website for my restaurant.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-xl border border-brand-border bg-brand-surface p-5 transition-all hover:border-emerald-500/50 hover:bg-brand-elevated"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-brand-dark transition-colors">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Direct WhatsApp / Call</div>
              <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                {siteConfig.phoneDisplay}
              </div>
              <div className="text-xs text-slate-400">Chat directly with a developer</div>
            </div>
          </a>

          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="group flex items-center gap-4 rounded-xl border border-brand-border bg-brand-surface p-5 transition-all hover:border-emerald-500/50 hover:bg-brand-elevated"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-brand-dark transition-colors">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Official Agency Email</div>
              <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors break-all">
                {siteConfig.supportEmail}
              </div>
              <div className="text-xs text-slate-400">For formal scope quotes &amp; billing</div>
            </div>
          </a>

          <div className="flex items-center gap-4 rounded-xl border border-brand-border bg-brand-surface p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Development Studio</div>
              <div className="text-sm font-bold text-white">
                {siteConfig.officeLocation}
              </div>
              <div className="text-xs text-slate-400">Hand-coded client delivery worldwide</div>
            </div>
          </div>
        </div>

        {/* Interactive WhatsApp Quick Message Trigger */}
        <div className="mt-10 rounded-2xl border border-emerald-500/30 bg-brand-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            <Sparkles className="h-4 w-4" />
            <span>Instant Project Inquiry</span>
          </div>
          <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
            Choose a quick package to discuss or type your restaurant requirements
          </h3>

          {/* Quick Buttons */}
          <div className="mt-4 flex flex-wrap gap-2.5">
            {quickPrompts.map((item, idx) => (
              <a
                key={idx}
                href={getWhatsAppUrl(item.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-brand-elevated px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 hover:bg-brand-surface hover:text-emerald-500 transition-all"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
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
              placeholder="e.g. Hi! I run a cafe in I-10 Islamabad with 15 tables. I need a WhatsApp menu with table QR codes..."
              className="flex-1 rounded-xl border border-slate-700 bg-brand-dark px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              type="submit"
              className="btn-emerald-glow flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-brand-dark hover:bg-emerald-400 transition-colors shrink-0"
            >
              <span>Send to Developer</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Agency FAQs Accordion */}
        <div id="agency-faq" className="mt-16">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <HelpCircle className="h-4 w-4" />
              <span>Agency FAQ</span>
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
                      className={`h-5 w-5 text-emerald-500 shrink-0 transition-transform duration-200 ${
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
