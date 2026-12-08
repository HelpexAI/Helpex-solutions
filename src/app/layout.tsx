import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://helpexai.com"),
  title: {
    default: `${siteConfig.agencyName} | Custom Restaurant Web Development Agency`,
    template: `%s | ${siteConfig.agencyName}`,
  },
  description:
    "HelpexAI Solutions personally designs, builds, and launches bespoke digital menu websites with instant WhatsApp checkout and table QR codes for restaurants and cafes. 100% custom developed, zero food aggregator commissions.",
  keywords: [
    "restaurant web development agency",
    "custom restaurant website",
    "whatsapp ordering website developer",
    "digital restaurant menu design",
    "QR code table menu Pakistan",
    "bespoke restaurant web design",
    "HelpexAI Solutions",
  ],
  authors: [{ name: siteConfig.agencyName }],
  creator: siteConfig.agencyName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://helpexai.com",
    title: `${siteConfig.agencyName} | Custom Restaurant Web Development Agency`,
    description:
      "We design & build custom websites for restaurants and cafes with table QR codes and direct WhatsApp ordering.",
    siteName: siteConfig.agencyName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.agencyName} | Custom Restaurant Web Development Agency`,
    description:
      "We design & build custom websites for restaurants and cafes with table QR codes and direct WhatsApp ordering.",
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
      streetAddress: "I-10",
      addressLocality: "Islamabad",
      addressRegion: "Federal Capital",
      addressCountry: "PK",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PKR",
      lowPrice: "5000",
      highPrice: "30000",
      offerCount: "4",
    },
  };

  return (
    <html lang="en" className={`scroll-smooth ${plusJakartaSans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('theme');
                if (t === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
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
      <body className="min-h-screen bg-brand-dark text-slate-800 dark:text-slate-200 font-sans antialiased selection:bg-primary-500 selection:text-[#FFFFFF]">
        <Navbar />
        <main className="min-h-[calc(100vh-140px)]">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
