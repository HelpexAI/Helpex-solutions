"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FaqItem {
  q: string;
  a: string;
}

const defaultFaqs: FaqItem[] = [
  {
    q: "Why work with HelpexAI Solutions?",
    a: "We bring custom design, frontend engineering, WhatsApp checkout automation, and cloud edge deployment together in one transparent process—with zero monthly platform commissions and direct developer communication.",
  },
  {
    q: "Which restaurant services do you offer?",
    a: "We build standalone restaurant ordering websites, printable table QR menus, live mobile admin panels, inventory management dashboards, and optional AI receptionists tailored to your menu and operations.",
  },
  {
    q: "Do I have to pay monthly hosting or platform commission fees?",
    a: "No. Our one-time website development packages include 1 to 2 years of high-speed cloud hosting setup with 0% commission on your orders. An optional PKR 2,000/month LLM fee applies only if you enable the AI Receptionist add-on.",
  },
  {
    q: "How can I start or discuss a project?",
    a: "Message us directly on WhatsApp or email with your restaurant name, menu PDF/photos, and preferred package. We review your menu and start development within 24 hours.",
  },
  {
    q: "Can I update menu prices and stock items myself later?",
    a: "Yes. With our Pro Dynamic Menu, Premium Business Suite, and Full Automation & AI Suite, you receive a private phone-friendly Admin Panel to update dishes, prices, and inventory status in seconds.",
  },
];

interface FaqAccordionProps {
  items?: FaqItem[];
  title?: string;
}

export default function FaqAccordion({
  items = defaultFaqs,
  title = "Frequently asked questions",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id="agency-faq" className="w-full">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 dark:text-white">
        {title}
      </h2>

      <div className="mt-8 border-t border-slate-200 dark:border-brand-border">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border-b border-slate-200 dark:border-brand-border"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base sm:text-[17px] font-semibold text-slate-950 dark:text-white hover:text-primary-500 dark:hover:text-primary-400 transition-colors focus:outline-none"
              >
                <span>{faq.q}</span>
                {isOpen ? (
                  <Minus className="h-4 w-4 text-slate-700 dark:text-slate-300 shrink-0" />
                ) : (
                  <Plus className="h-4 w-4 text-slate-700 dark:text-slate-300 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
