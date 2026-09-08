"use client";

import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const whatsappUrl = getWhatsAppUrl(
    `Hi ${siteConfig.agencyName}! I am browsing your packages and want to get a digital menu for my restaurant.`
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3 sm:px-5 sm:py-3.5 text-brand-dark font-extrabold shadow-2xl shadow-emerald-500/40 transition-all duration-300 hover:scale-105 hover:bg-emerald-400 active:scale-95"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-40 blur-sm group-hover:opacity-75 animate-ping" />

        <div className="relative flex items-center gap-2">
          <MessageCircle className="h-5 w-5 fill-brand-dark stroke-[2.5]" />
          <span className="text-xs sm:text-sm font-bold tracking-tight">
            Chat on WhatsApp
          </span>
        </div>
      </a>
    </div>
  );
}
