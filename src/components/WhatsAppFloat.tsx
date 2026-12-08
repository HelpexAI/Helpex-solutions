"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { getWhatsAppUrl } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const pathname = usePathname();

  const message = pathname?.startsWith("/restaurants")
    ? `Hi ${siteConfig.agencyName}! I am interested in hiring your agency to build a website for my restaurant.`
    : pathname?.startsWith("/clinics")
    ? `Hi ${siteConfig.agencyName}! I am interested in hiring your agency to build a website for my clinic.`
    : pathname?.startsWith("/fyp")
    ? `Hi ${siteConfig.agencyName}! I am interested in hiring your agency for my University FYP project.`
    : `Hi ${siteConfig.agencyName}! I am interested in hiring your agency to build a website for my business.`;

  const whatsappUrl = getWhatsAppUrl(message);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full bg-primary-500 px-4 py-3 sm:px-5 sm:py-3.5 !text-white font-extrabold shadow-2xl shadow-primary-500/40 transition-all duration-300 hover:scale-105 hover:bg-primary-600 active:scale-95"
      >
        {/* Pulsing ring indicator */}
        <span className="absolute -inset-1 rounded-full bg-primary-400 opacity-35 blur-sm group-hover:opacity-65 animate-ping" />

        <div className="relative flex items-center gap-2">
          <MessageCircle className="h-5 w-5 fill-white stroke-[2.2]" />
          <span className="text-xs sm:text-sm font-bold tracking-tight">
            Chat on WhatsApp
          </span>
        </div>
      </a>
    </div>
  );
}
