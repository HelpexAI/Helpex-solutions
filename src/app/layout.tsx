import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL("https://helpeaisolutions.com"),
  title: {
    default: `${siteConfig.agencyName} | Digital Restaurant Menus & Zero-Commission WhatsApp Ordering`,
    template: `%s | ${siteConfig.agencyName}`,
  },
  description:
    "Eliminate paper printing bills and stop paying 25-30% aggregator commissions. HelpeAI Solutions builds mobile-first digital menus, instant table QR codes, and WhatsApp checkout systems for restaurants in Pakistan and worldwide.",
  keywords: [
    "digital restaurant menu",
    "whatsapp ordering system",
    "zero commission food ordering",
    "QR code table menu",
    "restaurant menu card Pakistan",
    "restaurant online ordering",
    "cloudflare kv live menu",
    "HelpeAI Solutions",
  ],
  authors: [{ name: siteConfig.agencyName }],
  creator: siteConfig.agencyName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://helpeaisolutions.com",
    title: `${siteConfig.agencyName} | Zero-Commission Digital Restaurant Menus`,
    description:
      "Turn your dine-in tables into direct WhatsApp revenue. Fast mobile menus loaded in < 200ms with instant WhatsApp checkout.",
    siteName: siteConfig.agencyName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.agencyName} | Digital Restaurant Menus`,
    description:
      "Turn your dine-in tables into direct WhatsApp revenue. Fast mobile menus loaded in < 200ms with instant WhatsApp checkout.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.agencyName,
    description: siteConfig.agencyPitch,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.supportEmail,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressRegion: "Federal Capital",
      addressCountry: "PK",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PKR",
      lowPrice: "3500",
      highPrice: "15000",
      offerCount: "4",
    },
  };

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme');
                if (t === 'light') {
                  document.documentElement.classList.remove('dark');
                } else if (t === 'dark') {
                  document.documentElement.classList.add('dark');
                } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-brand-dark text-slate-200 font-sans antialiased selection:bg-emerald-500 selection:text-brand-dark">
        <Navbar />
        <main className="min-h-[calc(100vh-140px)]">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
