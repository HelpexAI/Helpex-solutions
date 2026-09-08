export interface PackageDetail {
  slug: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  tagline: string;
  priceAmount: number;
  priceCurrency: string;
  billingFrequency: string; // "One-Time" or "Per Month"
  domainNote?: string;
  targetAudience: string;
  idealFor: string[];
  featuresSummary: string[];
  whatsIncluded: { title: string; desc: string }[];
  whatsNotIncluded: { title: string; desc: string }[];
  priceBreakdown: { item: string; cost: string }[];
  deliveryTimeline: string;
  revisions: string;
  ctaText: string;
}

export const packagesData: PackageDetail[] = [
  {
    slug: "starter-menu",
    name: "Starter Digital Menu",
    tagline: "Essential QR menu with instant WhatsApp cart ordering for small eateries.",
    priceAmount: 5000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time",
    targetAudience: "Food stalls, street food spots, takeaway kiosks, and budget cafes.",
    idealFor: [
      "Replacing grease-stained paper menus with an instant QR scan",
      "Receiving clean, pre-calculated orders directly in WhatsApp",
      "Restaurants that rarely change their menu items or prices"
    ],
    featuresSummary: [
      "Mobile-First Digital Menu Page",
      "Integrated WhatsApp Cart & Order Formatter",
      "Print-Ready QR Code PDF for Tables & Counter",
      "High-Speed Netlify Cloud Hosting (1 Year Included)",
      "Google Maps Public URL Link Integration",
      "1 Structured Content Revision Round"
    ],
    whatsIncluded: [
      {
        title: "Full Responsive Menu & Contact Page",
        desc: "Optimized for mobile browsers. Displays food categories, photos, item descriptions, and restaurant hours."
      },
      {
        title: "Automated WhatsApp Checkout Formatter",
        desc: "When customers tap 'Place Order', it formats their full cart, quantities, delivery address/table number, and total bill, opening WhatsApp with the message ready to send."
      },
      {
        title: "Custom Branded Table QR Code",
        desc: "High-resolution vector PDF QR code file styled with your restaurant's logo, ready for printing table tents or counter stickers."
      },
      {
        title: "Free Fast Hosting (1 Year)",
        desc: "Deployed to high-speed global CDN networks with 99.9% guaranteed uptime."
      },
      {
        title: "Google Maps Ready Public URL",
        desc: "A clean link (e.g., helpeai.menu/your-brand) ready to paste into your Google Business Profile menu button and Instagram bio."
      }
    ],
    whatsNotIncluded: [
      {
        title: "No Self-Service Admin Panel",
        desc: "Menu data is hardcoded for maximum speed. Changes after launch require a manual update ticket (PKR 500 per menu overhaul)."
      },
      {
        title: "No Custom .com Domain Attachment",
        desc: "Operates on a secure shared subdomain (e.g., yourname.helpeai.menu) to save you recurring annual domain registration fees."
      },
      {
        title: "No Photography / Graphic Creation",
        desc: "You supply dish photos and written pricing. We optimize and format them."
      }
    ],
    priceBreakdown: [
      { item: "Static Web Architecture & Layout", cost: "PKR 2,500" },
      { item: "WhatsApp Cart Integration Logic", cost: "PKR 1,500" },
      { item: "QR Vector Generation & Setup", cost: "PKR 1,000" },
      { item: "Total One-Time Investment", cost: "PKR 5,000" }
    ],
    deliveryTimeline: "48 Hours from receipt of menu PDF/photos",
    revisions: "1 Round before final sign-off",
    ctaText: "Order Starter Package"
  },
  {
    slug: "smart-live-menu",
    name: "Smart Live Menu",
    badge: "Most Popular",
    isPopular: true,
    tagline: "Dynamic menu with a private phone-friendly Admin Panel to edit prices on the fly.",
    priceAmount: 10000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time",
    targetAudience: "Busy fast food joints, family restaurants, and dine-in cafes with fluctuating prices.",
    idealFor: [
      "Updating dish prices from your smartphone in 5 seconds",
      "Marking items out-of-stock without calling a developer",
      "Restaurants wanting a custom color theme matching their interior and logo"
    ],
    featuresSummary: [
      "Everything in Starter Menu",
      "Live Admin Portal (Cloudflare KV Powered)",
      "Instant Mobile Price & Dish Availability Toggles",
      "Custom Brand Theme (Tailored to Restaurant Brand Colors)",
      "2 Years Free Cloud Hosting & Technical Uptime Guarantee",
      "Table QR Code Graphics Included"
    ],
    whatsIncluded: [
      {
        title: "Live Cloud-Synced Admin Dashboard",
        desc: "A secure, password-protected admin portal accessible from any phone or PC. Add new items, update prices, or mark dishes as 'Sold Out' in real time."
      },
      {
        title: "Instant Edge Storage (Cloudflare KV)",
        desc: "Menu edits reflect globally in under 200 milliseconds without requiring code rebuilds or redeployments."
      },
      {
        title: "Custom Brand Color Palette",
        desc: "Styling tailored specifically to your restaurant's interior aesthetic, logo, and brand personality."
      },
      {
        title: "WhatsApp Cart & Delivery Formatter",
        desc: "Automated cart calculating total bills and sending structured WhatsApp orders to your business phone."
      },
      {
        title: "2 Years Server Hosting & Bug Protection",
        desc: "Includes zero-cost hosting and infrastructure maintenance ensuring your menu stays online 24/7."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Custom .com / .pk Domain Attachment",
        desc: "Runs on a high-speed branded cloud link. Custom domain integration is reserved for the Full Brand Suite."
      },
      {
        title: "Manual Content Entry After Sign-Off",
        desc: "You have your own Admin Panel to make unlimited updates. If you want HelpeAI to manually type in updates for you, subscribe to our Managed Retainer."
      }
    ],
    priceBreakdown: [
      { item: "Mobile Frontend & Ordering Logic", cost: "PKR 4,000" },
      { item: "Cloudflare Serverless Worker & KV Database", cost: "PKR 4,000" },
      { item: "Secure Admin Portal Interface", cost: "PKR 2,000" },
      { item: "Total One-Time Investment", cost: "PKR 10,000" }
    ],
    deliveryTimeline: "3 to 4 Business Days",
    revisions: "2 Rounds included",
    ctaText: "Get Smart Live Menu"
  },
  {
    slug: "full-brand-suite",
    name: "Full Brand Suite",
    tagline: "Complete custom restaurant website with custom domain connection and full website controls.",
    priceAmount: 15000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time (+ Domain)",
    domainNote: "Domain registration charges (~PKR 3,500/yr) paid directly to registrar",
    targetAudience: "Established dining brands, multi-station kitchens, and high-end restaurants.",
    idealFor: [
      "Restaurants requiring an official .com or .pk custom web address",
      "Full branding freedom: Banner announcements, about story, gallery, and chef specials",
      "Maximum brand trust and prestige on Google Maps and social ads"
    ],
    featuresSummary: [
      "Everything in Smart Live Menu",
      "Custom Domain Attachment (yourrestaurant.com)",
      "Cloudflare Enterprise-Grade SSL & DDoS Shield",
      "Full Website Management Admin Portal",
      "Promotional Banner Announcement Management",
      "Multi-Branch / Multi-Number WhatsApp Routing Support"
    ],
    whatsIncluded: [
      {
        title: "Full Custom Domain Integration",
        desc: "We configure DNS records, Cloudflare SSL encryption, and high-speed edge caching on your custom domain (e.g., yourrestaurant.com)."
      },
      {
        title: "Extended Admin Portal Suite",
        desc: "Control menu items, business hours, special banner announcements (e.g., '15% Off Ramadan Deals'), and contact phone numbers directly from your dashboard."
      },
      {
        title: "Multi-Number Routing Option",
        desc: "Route takeaway orders to your delivery phone while routing reservation questions to your manager's phone."
      },
      {
        title: "2 Years Cloud Infrastructure & Security Shield",
        desc: "Zero hosting fees with automated SSL certificate renewals and edge DDoS protection."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Annual Domain Registration Fee",
        desc: "The actual domain cost (approx. PKR 3,500 – 4,500/year for .com or .com.pk) is purchased by or billed directly to the client."
      },
      {
        title: "Payment Gateway Merchant Fees",
        desc: "Orders are processed cash-on-delivery or direct bank transfer over WhatsApp. Third-party credit card gateway integration requires a separate custom quote."
      }
    ],
    priceBreakdown: [
      { item: "Full Web Platform & Branding Modules", cost: "PKR 6,000" },
      { item: "Cloudflare KV & Dynamic CMS Infrastructure", cost: "PKR 5,000" },
      { item: "Custom DNS, SSL & Domain Configuration", cost: "PKR 4,000" },
      { item: "Total One-Time Investment", cost: "PKR 15,000" }
    ],
    deliveryTimeline: "5 Business Days",
    revisions: "2 Rounds included",
    ctaText: "Order Full Brand Suite"
  },
  {
    slug: "hands-free-retainer",
    name: "Hands-Free Managed Partner",
    tagline: "Ongoing monthly care. Send changes over WhatsApp and let us handle everything.",
    priceAmount: 3500,
    priceCurrency: "PKR",
    billingFrequency: "Per Month",
    targetAudience: "Busy restaurant managers who refuse to deal with dashboards, technology, or admin screens.",
    idealFor: [
      "Texting price changes or new deals on WhatsApp and having them live in hours",
      "Frequent weekly menu additions, seasonal deals, and holiday graphics",
      "Guaranteed priority uptime monitoring and instant tech support"
    ],
    featuresSummary: [
      "Unlimited Menu Item & Price Adjustments",
      "24-Hour WhatsApp Turnaround Guarantee",
      "Monthly Promotional Deal & Banner Graphic Creation",
      "Continuous Cloudflare Edge Optimization",
      "Quarterly Menu Performance & Viewer Statistics Report",
      "Cancel Anytime (No Long-Term Lock-in)"
    ],
    whatsIncluded: [
      {
        title: "Dedicated Direct WhatsApp Line",
        desc: "Send voice notes, pictures, or scribbled notes of price changes. We update your digital menu within 24 hours."
      },
      {
        title: "Promotional Banner Design",
        desc: "1 to 2 custom digital banner designs each month to showcase your lunch deals, weekend specials, or holiday offerings."
      },
      {
        title: "Active Performance Monitoring",
        desc: "We check your links, QR codes, and WhatsApp routing weekly to ensure 100% operational uptime."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Initial Website Development Fee",
        desc: "Requires an existing live menu built on the Starter, Smart, or Brand Suite tier."
      },
      {
        title: "Social Media Ad Spend",
        desc: "Covers website maintenance and banner updates; does not include ad management budgets for Meta/TikTok ads."
      }
    ],
    priceBreakdown: [
      { item: "Monthly Content & Menu Data Updates", cost: "PKR 2,000" },
      { item: "Promotional Banner Graphic Asset", cost: "PKR 1,000" },
      { item: "24/7 Cloud Edge Uptime Monitoring", cost: "PKR 500" },
      { item: "Monthly Retainer", cost: "PKR 3,500 / mo" }
    ],
    deliveryTimeline: "Same-Day / 24-Hour Turnaround on all update requests",
    revisions: "Unlimited ongoing minor revisions",
    ctaText: "Subscribe to Monthly Support"
  }
];
