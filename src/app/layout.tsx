import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL("https://helpexsolutions.com"),
  title: {
    default: `${siteConfig.agencyName} | Custom Restaurant Web Development Agency`,
    template: `%s | ${siteConfig.agencyName}`,
  },
  description:
    "Helpex Solutions personally designs, builds, and launches bespoke digital menu websites with instant WhatsApp checkout and table QR codes for restaurants and cafes. 100% custom developed, zero food aggregator commissions.",
  keywords: [
    "restaurant web development agency",
    "custom restaurant website",
    "whatsapp ordering website developer",
    "digital restaurant menu design",
    "QR code table menu Pakistan",
    "bespoke restaurant web design",
    "Helpex Solutions",
  ],
  authors: [{ name: siteConfig.agencyName }],
  creator: siteConfig.agencyName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://helpexsolutions.com",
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
      addressLocality: "Islamabad",
      addressRegion: "Federal Capital",
      addressCountry: "PK",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "PKR",
      lowPrice: "3000",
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
