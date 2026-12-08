export interface ClinicPackage {
  slug: string;
  name: string;
  tagline: string;
  priceAmount: number;
  priceCurrency: string;
  billingFrequency: string;
  badge?: string;
  isPopular?: boolean;
  deliveryTimeline: string;
  revisions: string;
  targetAudience: string;
  featuresSummary: string[];
  whatsIncluded: { title: string; desc: string }[];
  whatsNotIncluded: { title: string; desc: string }[];
  priceBreakdown: { item: string; cost: string }[];
}

export const clinicPackages: ClinicPackage[] = [
  {
    slug: "starter-clinic",
    name: "Starter Clinic Web Presence",
    tagline: "Clean, professional online presence for single-doctor clinics and dental practices.",
    priceAmount: 15000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Agency Fee",
    badge: "Solo Practitioner",
    isPopular: false,
    deliveryTimeline: "3 - 5 Business Days",
    revisions: "2 Iteration Rounds",
    targetAudience: "General Physicians, Solo Dentists, Pediatricians, and Family Clinics.",
    featuresSummary: [
      "Doctor profile & qualification credentials display",
      "Clinic operational hours & emergency guidance",
      "Google Maps clinic branch embed & directions",
      "Direct WhatsApp one-tap patient booking button",
      "Mobile-first responsive interface",
      "Fast Cloudflare Edge static hosting",
    ],
    whatsIncluded: [
      {
        title: "Doctor Qualifications & Bio Section",
        desc: "Detailed showcase of degrees, certifications, clinical experience, and consultation hours.",
      },
      {
        title: "Clinical Services & Fee Guide",
        desc: "Clean breakdown of treatments offered (consultations, checkups, basic procedures) with transparent fee ranges.",
      },
      {
        title: "One-Tap WhatsApp Appointment Trigger",
        desc: "Direct pre-formatted patient booking message: sends patient name, requested date, and chief complaint directly to clinic reception.",
      },
      {
        title: "Interactive Clinic Location Map",
        desc: "Embedded Google Maps integration with 1-click turn-by-turn navigation for incoming patients.",
      },
      {
        title: "Fast Edge Cloud Deployment",
        desc: "Sub-second load times on mobile 4G across Pakistan and worldwide via edge CDN hosting.",
      },
    ],
    whatsNotIncluded: [
      {
        title: "Automated SMS Gateway Credits",
        desc: "We connect directly to your staff's WhatsApp; third-party paid SMS gateway subscriptions are excluded.",
      },
      {
        title: "Patient Medical Record (EMR) System",
        desc: "This package provides patient acquisition and appointment routing, not proprietary hospital EHR software.",
      },
    ],
    priceBreakdown: [
      { item: "Responsive Clinic UI/UX Design", cost: "PKR 5,000" },
      { item: "Doctor Profile & Service Matrix Coding", cost: "PKR 5,000" },
      { item: "WhatsApp Triage Formatter & Location Setup", cost: "PKR 3,000" },
      { item: "Cloudflare Edge Deployment & Domain Setup", cost: "PKR 2,000" },
    ],
  },
  {
    slug: "smart-practice",
    name: "Smart Practice & Triage Portal",
    tagline: "Interactive appointment request triage, doctor credentials, and automated WhatsApp patient routing.",
    priceAmount: 30000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Agency Fee",
    badge: "Recommended for Clinics",
    isPopular: true,
    deliveryTimeline: "5 - 7 Business Days",
    revisions: "3 Iteration Rounds",
    targetAudience: "Multi-specialty Dental Practices, Dermatology & Aesthetic Clinics, Orthopedic Care.",
    featuresSummary: [
      "Everything in Starter, plus:",
      "Interactive pre-consultation triage form (symptoms, slot selection)",
      "Multi-doctor profiles with individual booking routing",
      "Procedure detail pages (Before/After guidelines, FAQs)",
      "Digital prescription request & inquiry dispatcher",
      "Automated WhatsApp pre-formatted patient payload",
    ],
    whatsIncluded: [
      {
        title: "Interactive Symptom & Slot Pre-Triage",
        desc: "Smart client-side form letting patients select consultation type, preferred doctor, time slot, and urgency before routing.",
      },
      {
        title: "Multi-Specialist Doctor Profiles",
        desc: "Individual profile cards for up to 5 doctors with their specific schedules, fees, and specialized procedures.",
      },
      {
        title: "Procedure & Treatment Detail Modals",
        desc: "Informative treatment pages with prep instructions, duration, expected recovery time, and common FAQs.",
      },
      {
        title: "Automated WhatsApp Triage Dispatcher",
        desc: "Generates a structured WhatsApp summary sent directly to reception: [Patient Name, Phone, Doctor, Preferred Slot, Symptoms].",
      },
      {
        title: "Digital Prescription & Follow-up Channel",
        desc: "Dedicated patient intake flow for repeat prescription inquiries and post-treatment follow-up queries.",
      },
      {
        title: "Priority Cloudflare Edge Hosting",
        desc: "Blazing fast global load times, SSL certificates, and custom domain connection.",
      },
    ],
    whatsNotIncluded: [
      {
        title: "Direct Payment Gateway Merchant Accounts",
        desc: "Patients pay at the clinic counter or via manual bank transfer; bank merchant portal integration is separate.",
      },
      {
        title: "Full Laboratory Information System (LIS)",
        desc: "Does not replace diagnostic lab software for pathology test machines.",
      },
    ],
    priceBreakdown: [
      { item: "Multi-Doctor Portal & Schedule Architecture", cost: "PKR 10,000" },
      { item: "Interactive Patient Pre-Triage Engine", cost: "PKR 10,000" },
      { item: "Procedure Catalog & FAQ System", cost: "PKR 6,000" },
      { item: "WhatsApp Reception Routing & Deployment", cost: "PKR 4,000" },
    ],
  },
  {
    slug: "flagship-center",
    name: "Flagship Medical Center",
    tagline: "Comprehensive multi-doctor center web portal with procedure showcases, branch routing, and priority triage.",
    priceAmount: 50000,
    priceCurrency: "PKR",
    billingFrequency: "One-Time Agency Fee",
    badge: "Hospital & Polyclinic Tier",
    isPopular: false,
    deliveryTimeline: "7 - 10 Business Days",
    revisions: "Unlimited during development",
    targetAudience: "Surgical Centers, Aesthetic Institutes, Diagnostics Centers, Multi-Doctor Polyclinics.",
    featuresSummary: [
      "Everything in Smart Practice, plus:",
      "Unlimited doctor profiles & multi-department navigation",
      "Multi-branch locator with individual branch WhatsApp numbers",
      "Lab test directory with test requirements & prep guides",
      "Emergency triage banner & 24/7 on-call WhatsApp routing",
      "VIP priority turnaround & dedicated agency support",
    ],
    whatsIncluded: [
      {
        title: "Enterprise Multi-Department Architecture",
        desc: "Modular sections for Dental, Dermatology, Pediatrics, Surgery, Diagnostics, and Physiotherapy.",
      },
      {
        title: "Multi-Branch Reception Routing",
        desc: "Patients select their nearest clinic branch; appointment notifications route directly to that branch's reception WhatsApp.",
      },
      {
        title: "Diagnostic Test & Lab Preparation Directory",
        desc: "Searchable directory of lab tests (fasting requirements, normal turnaround times, sample collection details).",
      },
      {
        title: "Interactive Doctor Directory with Search & Filter",
        desc: "Search doctors by specialty, availability day, or treatment name for frictionless booking.",
      },
      {
        title: "Emergency Guidance & Fast-Track Triage",
        desc: "High-visibility emergency indicators directing urgent trauma or pain patients to instant telephone/WhatsApp lines.",
      },
      {
        title: "Custom Corporate Branding & Animation",
        desc: "Polished medical corporate styling, subtle micro-animations, and full high-resolution asset optimization.",
      },
    ],
    whatsNotIncluded: [
      {
        title: "Pharmacy Inventory ERP Database",
        desc: "We link to your pharmacy counter for ordering; wholesale warehouse management ERP is not included.",
      },
      {
        title: "DICOM Radiology Image Viewer",
        desc: "Web browser PACS/DICOM radiology servers require specialized hospital hardware infrastructure.",
      },
    ],
    priceBreakdown: [
      { item: "Multi-Department & Branch Architecture", cost: "PKR 18,000" },
      { item: "Full Specialist Directory & Search Engine", cost: "PKR 14,000" },
      { item: "Diagnostic Catalog & Branch WhatsApp Routing", cost: "PKR 10,000" },
      { item: "Corporate Medical Branding & Deployment", cost: "PKR 8,000" },
    ],
  },
];
