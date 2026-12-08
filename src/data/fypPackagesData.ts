export interface FypPackage {
  slug: string;
  name: string;
  tagline: string;
  priceAmount: number;
  priceCurrency: string;
  billingFrequency: string;
  extraNote?: string;
  badge?: string;
  isPopular?: boolean;
  targetAudience: string;
  featuresSummary: string[];
  deliveryTimeline: string;
}

export const fypPackages: FypPackage[] = [
  {
    slug: "standard-fyp-project",
    name: "Standard FYP Management + AI",
    tagline:
      "Complete management system, web app, or AI-powered Final Year Project with full clean source code.",
    priceAmount: 10000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Project Fee",
    targetAudience:
      "CS, SE, and IT students needing a solid management system or web/AI project with full source code to run locally.",
    featuresSummary: [
      "Full Management System / Web FYP Project",
      "AI Feature Integration Included",
      "Complete Clean Source Code Handover",
      "Local Setup Instructions (No Live Hosting)",
      "Basic Project Flow Walkthrough",
    ],
    deliveryTimeline: "5 to 7 Days",
  },
  {
    slug: "professional-fyp-suite",
    name: "Professional FYP + Docs + Viva Suite",
    tagline:
      "Custom IoT, Mobile App, Web App, or AI FYP with documentation, source code tutorial, free hosting, and demo preparation.",
    priceAmount: 30000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Project Fee",
    extraNote: "+ Extra charges if complicated / custom hardware or IoT setup is added",
    badge: "Complete Viva Suite",
    isPopular: true,
    targetAudience:
      "Students building Web Apps, Mobile Apps, IoT systems, or AI FYPs who want polished UI, full documentation, code tutorials, live hosting, and viva prep.",
    featuresSummary: [
      "Supports Web App, Mobile App, IoT & Any Custom FYP",
      "Fully Designed & Professional Custom UI/UX",
      "Full Project Source Code + AI Integration Source Code",
      "Complete Project Documentation Included",
      "Full Step-by-Step Source Code Tutorial",
      "Free Live Cloud Hosting Setup Included",
      "Free Final Viva & Demo Preparation Session",
      "Extra charges apply for complicated / IoT hardware setups",
    ],
    deliveryTimeline: "7 to 14 Days",
  },
];
