export interface PackageDetail {
  slug: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  tagline: string;
  priceAmount: number;
  priceCurrency: string;
  billingFrequency: string;
  domainNote?: string;
  recurringAddonNote?: string;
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
    slug: "starter-agency-website",
    name: "Starter Restaurant Website",
    tagline: "Custom-built digital menu website with automated WhatsApp checkout for small food spots.",
    priceAmount: 5000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Development Fee",
    targetAudience: "Takeaway kiosks, roadside cafes, fast-food stalls, and small diners.",
    idealFor: [
      "Restaurants looking to launch their first professional web presence on a budget",
      "Receiving structured, pre-formatted food orders directly on WhatsApp",
      "Restaurants with a fixed menu that rarely changes prices or dishes"
    ],
    featuresSummary: [
      "Full Custom Website (Menu Page + Contact Page)",
      "Add to Cart with Formatted WhatsApp Order Checkout",
      "Custom Printable Table QR Code Design",
      "1 Revision Round Included",
      "1 Year of High-Speed Cloud Hosting Setup (Free)",
      "Public Live URL Ready for Google Maps & Social Bio",
      "No Domain Attachment (Runs on our secure live URL)"
    ],
    whatsIncluded: [
      {
        title: "Bespoke Web Development",
        desc: "We manually code your website with a dedicated Menu Page, dish categories, pricing, business contact info, and opening hours."
      },
      {
        title: "WhatsApp Order Cart System",
        desc: "We build an add-to-cart ordering flow. When the customer checks out, your restaurant's WhatsApp opens automatically with their complete order details, quantities, delivery address, and total bill."
      },
      {
        title: "Table QR Code Asset",
        desc: "We generate and design a high-resolution, print-ready QR code PDF for your tables and checkout counter."
      },
      {
        title: "1 Full Revision Round",
        desc: "Before final delivery, we revise typography, layout alignments, and menu items according to your feedback."
      },
      {
        title: "1 Year Hosting Setup Included",
        desc: "We deploy and host your website on fast global cloud servers at no extra charge for your first year."
      },
      {
        title: "Google Maps Ready Public Link",
        desc: "We provide a clean, fast public link ready to connect to your Google Business Profile and Instagram page."
      }
    ],
    whatsNotIncluded: [
      {
        title: "No Live Admin Dashboard",
        desc: "This is a static build. Menu items and prices are coded directly into the site. Changes after project handover require a small update fee."
      },
      {
        title: "No Custom Domain Connection",
        desc: "Runs on a high-speed web link provided by us (saves you annual domain registration fees). Custom domain attachment is available in higher tiers."
      }
    ],
    priceBreakdown: [
      { item: "Custom Website Layout & Menu Coding", cost: "PKR 2,500" },
      { item: "WhatsApp Cart Integration & Formatter", cost: "PKR 1,500" },
      { item: "QR Graphic & Cloud Hosting Setup", cost: "PKR 1,000" },
      { item: "Total One-Time Fee", cost: "PKR 5,000" }
    ],
    deliveryTimeline: "48 Hours after receiving your menu and logo",
    revisions: "1 Revision Round",
    ctaText: "Hire Us for Starter Package"
  },
  {
    slug: "pro-dynamic-website",
    name: "Pro Dynamic Menu & Admin Website",
    badge: "Most Popular",
    isPopular: true,
    tagline: "Custom website with an instant mobile Admin Panel so you can update prices from your phone.",
    priceAmount: 10000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Development Fee",
    targetAudience: "Busy cafes, family restaurants, and dine-in brands with frequently updated prices.",
    idealFor: [
      "Owners who want complete freedom to edit prices and dishes anytime without hiring a developer",
      "Matching the website's visual theme to the restaurant's brand aesthetic",
      "Restaurants that want 2 full years of zero hosting headaches"
    ],
    featuresSummary: [
      "Full Custom Website (Menu Page + Contact Page)",
      "Add to Cart with Formatted WhatsApp Order Checkout",
      "Private Live Admin Panel (Instant Menu & Price Updates)",
      "Custom Brand Theme & Color Scheme",
      "Custom Printable Table QR Code Design",
      "1 Revision Round Included",
      "2 Years Free Cloud Hosting & Technical Bug Support",
      "Public Live URL Ready for Google Maps & Social Bio",
      "No Domain Attachment"
    ],
    whatsIncluded: [
      {
        title: "Full Custom Website + Dynamic Backend",
        desc: "We build your complete restaurant website with custom theme styling matched to your brand colors and logo."
      },
      {
        title: "Private Phone-Friendly Admin Panel",
        desc: "We build a secure admin panel just for you. Log in from your phone anytime to change prices, add dishes, or toggle items sold out in real time."
      },
      {
        title: "WhatsApp Checkout Logic",
        desc: "Customers select their food, tap order, and a clean itemized receipt with total pricing is sent straight to your business WhatsApp."
      },
      {
        title: "Table QR Code Package",
        desc: "Print-ready QR codes styled with your brand logo for your dining tables."
      },
      {
        title: "2 Years Cloud Hosting & Bug Maintenance",
        desc: "We keep your site hosted and online 24/7 with active bug fixes for 2 full years at zero extra server cost."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Custom Domain (.com) Attachment",
        desc: "Runs on our fast public cloud link. If you want your own custom web address like yourrestaurant.com, choose the Premium Business Suite."
      }
    ],
    priceBreakdown: [
      { item: "Custom Frontend & Branded Theme Development", cost: "PKR 4,000" },
      { item: "Live Cloud Admin Panel & Database Setup", cost: "PKR 4,000" },
      { item: "2-Year Server Setup & QR Assets", cost: "PKR 2,000" },
      { item: "Total One-Time Fee", cost: "PKR 10,000" }
    ],
    deliveryTimeline: "3 to 4 Business Days",
    revisions: "1 Revision Round",
    ctaText: "Hire Us for Pro Package"
  },
  {
    slug: "premium-business-suite",
    name: "Premium Business Suite",
    tagline: "The full agency package: Custom website, your own custom .com domain, and a full website management admin portal.",
    priceAmount: 15000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Development Fee",
    domainNote: "+ Official Domain Yearly Registration (paid directly or billed at cost)",
    targetAudience: "Established dining brands, flagship eateries, and restaurants wanting an official .com presence.",
    idealFor: [
      "Having an official domain name (e.g., www.yourrestaurant.com) connected directly to your site",
      "Controlling menu, branch addresses, banners, and theme details from an advanced admin portal",
      "Establishing top-tier credibility on Google Maps and digital marketing campaigns"
    ],
    featuresSummary: [
      "Full Custom Website (Menu, Contact, Story & Location)",
      "Add to Cart with Formatted WhatsApp Order Checkout",
      "Full Website Admin Panel (Edit Menu, Details, Theme & Address)",
      "Custom Theme Styled to Your Restaurant Brand",
      "Custom Domain Attachment (.com / .pk) & SSL Setup",
      "Custom Printable Table QR Code Design",
      "1 Revision Round Included",
      "2 Years Free Cloud Hosting & Technical Bug Support",
      "Public URL & Official Domain Linked to Google Maps"
    ],
    whatsIncluded: [
      {
        title: "Custom Domain Connection & SSL Configuration",
        desc: "We configure DNS records, Cloudflare SSL encryption, and high-speed edge caching directly on your official domain name (e.g., yourrestaurant.com)."
      },
      {
        title: "Full Website Customization Admin Panel",
        desc: "An expanded admin dashboard where you can edit menu items, prices, opening hours, business address, branch phone numbers, and theme details."
      },
      {
        title: "WhatsApp Checkout System",
        desc: "Formatted customer orders sent directly to your restaurant's WhatsApp phone number with zero commission cuts."
      },
      {
        title: "Table QR Code PDF Assets",
        desc: "High-resolution vector files ready for table printing."
      },
      {
        title: "2 Years Cloud Hosting & Bug Maintenance",
        desc: "We manage the server uptime and technical maintenance for 2 full years."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Yearly Domain Registration Cost",
        desc: "The annual registrar fee for your domain (~PKR 3,500 – 4,500/year for .com or .pk) is paid directly by you or billed at exact registrar cost."
      }
    ],
    priceBreakdown: [
      { item: "Custom Brand Development & Multi-Page Layout", cost: "PKR 6,000" },
      { item: "Full Website CMS Admin Portal Setup", cost: "PKR 5,000" },
      { item: "Domain DNS Setup, Cloudflare SSL & 2-Year Hosting", cost: "PKR 4,000" },
      { item: "Total One-Time Fee", cost: "PKR 15,000" }
    ],
    deliveryTimeline: "4 to 5 Business Days",
    revisions: "1 Revision Round",
    ctaText: "Hire Us for Premium Suite"
  },
  {
    slug: "enterprise-ai-inventory-suite",
    name: "Full Automation & AI Suite",
    tagline: "Full custom restaurant website with Admin Panel, Inventory Management, and optional AI Receptionist.",
    priceAmount: 30000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Development Fee",
    domainNote: "+ Domain Cost (paid directly or billed at registrar cost)",
    recurringAddonNote: "+ PKR 2,000 / month if AI Receptionist is added (LLM cost)",
    targetAudience: "Growing restaurants, busy kitchens, and multi-channel dining brands automating operations.",
    idealFor: [
      "Managing live menu items alongside daily stock and ingredient inventory",
      "Adding an AI Receptionist to handle customer questions and order guidance 24/7",
      "Running a complete custom .com / .pk restaurant platform with full admin control"
    ],
    featuresSummary: [
      "Full Custom Restaurant Website (Menu, Story, Contact & Location)",
      "Add to Cart with Formatted WhatsApp Order Checkout",
      "Full Admin Panel (Manage Menu, Orders, Prices, Details & Theme)",
      "Inventory Management System (Stock & Item Availability Tracking)",
      "AI Receptionist Integration (Automated Guest Queries & Order Assistant)",
      "+ PKR 2,000 / Month LLM Cost (Only if AI Receptionist is Added)",
      "Custom Domain Attachment (.com / .pk) & SSL Setup (+ Domain Cost)",
      "Custom Printable Table QR Code Design",
      "2 Years Free Cloud Hosting & Technical Bug Support"
    ],
    whatsIncluded: [
      {
        title: "Full Custom Restaurant Website & Domain Setup",
        desc: "Custom multi-page restaurant website connected to your official .com or .pk domain with Cloudflare SSL and high-speed edge caching."
      },
      {
        title: "Admin Panel + Inventory Management",
        desc: "Unified dashboard to manage menu items, pricing, order workflow, stock levels, and out-of-stock automation in real time."
      },
      {
        title: "AI Receptionist (Optional Add-On)",
        desc: "Smart AI receptionist trained on your menu, timings, location, and policies to answer guest questions and guide orders. Carries a PKR 2,000/month LLM usage fee only when enabled."
      },
      {
        title: "Table QR Codes & 2 Years Cloud Hosting",
        desc: "Print-ready table QR graphics plus 2 years of cloud hosting and technical bug support."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Yearly Domain Registration Cost",
        desc: "Official domain registration (.com / .pk) is paid directly by you or billed at exact registrar cost."
      },
      {
        title: "AI Receptionist Monthly LLM Fee (Optional)",
        desc: "If you choose to enable the AI Receptionist, an ongoing PKR 2,000/month fee applies to cover LLM API usage."
      }
    ],
    priceBreakdown: [
      { item: "Full Custom Restaurant Website & Brand UI", cost: "PKR 10,000" },
      { item: "Admin Panel & Inventory Management System", cost: "PKR 12,000" },
      { item: "AI Receptionist Setup, Domain DNS & 2-Year Hosting", cost: "PKR 8,000" },
      { item: "Total One-Time Fee (+ Domain Cost)", cost: "PKR 30,000" }
    ],
    deliveryTimeline: "7 to 10 Business Days",
    revisions: "2 Revision Rounds",
    ctaText: "Hire Us for Full AI & Inventory Suite"
  },
  {
    slug: "managed-agency-retainer",
    name: "Dedicated Monthly Maintenance",
    tagline: "Have our agency handle all your website and menu changes every month on WhatsApp.",
    priceAmount: 3000,
    priceCurrency: "PKR",
    billingFrequency: "Per Month",
    targetAudience: "Busy restaurant owners who don't want to touch any dashboard or admin screen.",
    idealFor: [
      "Sending changes, deals, or new dishes via WhatsApp voice note and having our team update it",
      "Seasonal deals, Eid specials, and weekly combo promotions",
      "Active uptime monitoring and priority technical support"
    ],
    featuresSummary: [
      "Unlimited Menu Item & Price Edits Done by Our Team",
      "24-Hour WhatsApp Turnaround Guarantee",
      "Monthly Promotional Deal & Banner Updates",
      "Continuous Server & QR Link Uptime Checks",
      "Direct Developer Access on WhatsApp",
      "Cancel Anytime"
    ],
    whatsIncluded: [
      {
        title: "We Make the Changes for You",
        desc: "Just WhatsApp our team a photo of your new menu or voice note. We update your live website within 24 hours."
      },
      {
        title: "Promotional Banner Design & Updates",
        desc: "We design and update promotional deal banners for your website to highlight discounts, weekend specials, or seasonal items."
      },
      {
        title: "Continuous Server Monitoring",
        desc: "We routinely inspect your site speed, QR code scans, and WhatsApp ordering flow to ensure 100% uptime."
      }
    ],
    whatsNotIncluded: [
      {
        title: "Initial Website Development",
        desc: "This is an ongoing service add-on for clients with an existing website developed by HelpexAI Solutions."
      }
    ],
    priceBreakdown: [
      { item: "Dedicated Developer Monthly Support", cost: "PKR 1,500" },
      { item: "Menu & Graphic Updates", cost: "PKR 1,000" },
      { item: "Active Server Monitoring", cost: "PKR 500" },
      { item: "Total Monthly Retainer", cost: "PKR 3,000 / mo" }
    ],
    deliveryTimeline: "Within 24 hours of your WhatsApp request",
    revisions: "Unlimited monthly updates",
    ctaText: "Hire Us on Monthly Retainer"
  }
];
