export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  highlights: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const blogsData: BlogPost[] = [
  {
    slug: "direct-whatsapp-ordering-and-patient-triage-guide",
    title: "How Direct Websites & WhatsApp Automation Help Restaurants and Clinics Keep 100% of Revenue",
    excerpt:
      "Third-party delivery apps and bloated SaaS subscriptions eat into margins every month. Discover how standalone websites with WhatsApp ordering, QR menus, inventory control, and patient triage put ownership back in your hands.",
    category: "Digital Growth",
    publishedAt: "December 8, 2026",
    readTime: "4 min read",
    author: "HelpexAI Engineering Team",
    highlights: [
      "Eliminate 25%–30% per-order aggregator commissions",
      "Route structured orders & clinic bookings directly into WhatsApp",
      "Run menus, inventory, and doctor availability from your phone",
    ],
    sections: [
      {
        heading: "The Hidden Cost of Third-Party Platforms",
        paragraphs: [
          "Across Pakistan, restaurants, cafes, and private clinics rely heavily on either aggregator marketplaces or generic social media pages to bring in customers. While aggregators offer discovery, taking 25% to 30% on every ticket quickly erodes profitability—especially for repeat local customers who already know your brand.",
          "Similarly, many dental and medical clinics pay recurring monthly software subscriptions just to display doctor timings and collect appointment inquiries, or lose bookings entirely because patients dislike complicated signup forms.",
        ],
      },
      {
        heading: "Why Direct WhatsApp Workflows Convert Better",
        paragraphs: [
          "Customers in Pakistan already live on WhatsApp. Instead of forcing a guest or patient to create an account and remember another password, a standalone website acts as a high-speed visual storefront that formats everything cleanly before opening WhatsApp.",
          "For restaurants, guests scan a table QR code or browse your menu on mobile, add items to their cart, and send an itemized bill with delivery location straight to your cashier's WhatsApp. For clinics, patients select a specialist, consultation type, and preferred time slot so reception receives a clean pre-triaged summary.",
        ],
      },
      {
        heading: "Scaling with Inventory Control & AI Receptionists",
        paragraphs: [
          "Modern local businesses need more than static pages. With a private mobile admin panel, restaurant owners can adjust dish prices, toggle sold-out items, and track daily stock levels in seconds without calling a developer.",
          "For high-volume brands, adding an AI Receptionist ensures customer questions about menu options, timings, and order steps are answered 24/7—turning website visitors into confirmed orders around the clock.",
        ],
      },
    ],
  },
];
