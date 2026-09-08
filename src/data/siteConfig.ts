export const siteConfig = {
  agencyName: "HelpexAI Solutions",
  tagline: "Custom Web Design & Development Agency for Restaurants & Cafes",
  phoneDisplay: "+92 314 6517960",
  whatsappNumber: "923146517960", // International format, no '+' or spaces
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
  active: true, // <-- SET TO false TO REMOVE 40% DISCOUNT WITH ONE LINE
  percentage: 40,
  badgeText: "40% OFF · First 5 Restaurants Only",
  bannerTitle: "Early Partner Launch: 40% OFF for First 5 Restaurants",
  bannerSubtext: "Claim custom web development for your restaurant at introductory rates. Valid for our first 5 partner restaurants only.",
};

export function getDiscountedPrice(originalPrice: number, percentage = promotionalDiscount.percentage): number {
  return Math.round(originalPrice * (1 - percentage / 100));
}
