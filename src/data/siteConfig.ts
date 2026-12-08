export const siteConfig = {
  agencyName: "HelpexAI Solutions",
  tagline: "Custom Web Design & Development Agency for Restaurants & Cafes",
  phoneDisplay: "+92 309 8943560",
  whatsappNumber: "923098943560", // International format, no '+' or spaces
  supportEmail: "contact@helpexai.com",
  officeLocation: "I-10 Islamabad, Pakistan (Serving Worldwide)",
  agencyPitch: "We manually design and develop custom, high-speed ordering websites with table QR codes and direct WhatsApp checkout. You hire us, give us your menu and photos, and we deliver your finished, ready-to-use website.",
};

/**
 * =========================================================================
 * ONE-CLICK PROMOTIONAL DISCOUNT TOGGLE
 * =========================================================================
 * Set `active: true` to turn on 40% discount for the first 5 restaurants.
 * To remove the discount across all cards, pages, and WhatsApp messages,
 * simply change `active: false` below:
 */
export const promotionalDiscount = {
  active: false, // <-- SET TO false TO REMOVE 40% DISCOUNT WITH ONE LINE
  percentage: 40,
  badgeText: "40% OFF · First 5 Restaurants Only",
  bannerTitle: "Early Partner Launch: 40% OFF for First 5 Restaurants",
  bannerSubtext: "Claim custom web development for your restaurant at introductory rates. Valid for our first 5 partner restaurants only.",
};

export function getDiscountedPrice(originalPrice: number, percentage = promotionalDiscount.percentage): number {
  return Math.round(originalPrice * (1 - percentage / 100));
}

/**
 * =========================================================================
 * VERTICAL VISIBILITY TOGGLE
 * =========================================================================
 * Set `clinics: false` to hide all Clinic pages, nav links, footer links,
 * and homepage cards without deleting any code.
 */
export const verticalVisibility = {
  restaurants: true,
  clinics: true,
  fyp: true,
};

/**
 * =========================================================================
 * PACKAGE VISIBILITY & SCOPE TOGGLE
 * =========================================================================
 * Set `showMaintenancePackage: false` to hide the monthly maintenance card.
 * Set `showScopeDetails: false` to hide "View Scope & Specifications" links
 * and detail pages so only the package bullets are displayed.
 */
export const packageDisplayConfig = {
  showMaintenancePackage: false,
  showScopeDetails: false,
};
