/**
 * Single source of truth for business information.
 * Every phone number, address and social link on the site is rendered from here,
 * so the details can never drift apart again.
 */

export const BUSINESS = {
  name: "Lekki Luxury Cars",
  shortName: "Lekki Luxury",
  suffix: "Cars",
  tagline: "Where Luxury Meets Trust",

  /** Verified business line (Google Business Profile). */
  phoneDisplay: "+234 814 773 8614",
  phoneLocal: "0814 773 8614",
  phoneIntl: "+2348147738614",
  telHref: "tel:+2348147738614",
  /** WhatsApp deep-link number, international format with no leading zero. */
  whatsappNumber: "2348147738614",
  email: "hello@lekkiluxurycars.com",

  address: {
    line1: "Former Konga Building, Ikate–Elegushi",
    line2: "Opposite Freedom Way, Lekki Phase 1, Lagos",
    short: "Ikate–Elegushi, Lekki Phase 1, Lagos",
    city: "Lagos",
    country: "Nigeria",
  },

  hours: {
    short: "Open daily · 9:00 AM – 8:00 PM",
    full: "Monday – Sunday: 9:00 AM – 8:00 PM",
  },

  googlePlaceUrl:
    "https://www.google.com/maps/place/?q=place_id:ChIJMedykbT1OxARVccmvCpyEYo",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Ikate+Elegushi+Opposite+Freedom+Way+Lekki+Phase+1+Lagos",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Ikate%20Elegushi%20Opposite%20Freedom%20Way%20Lekki%20Phase%201%20Lagos&t=&z=15&ie=UTF8&iwloc=&output=embed",

  rating: "4.6",
  reviewCount: 52,

  socials: [
    { label: "Instagram", href: "https://instagram.com/lekkiluxurycars", icon: "instagram" },
    { label: "TikTok", href: "https://tiktok.com/@lekkiluxurycars", icon: "tiktok" },
    { label: "Threads", href: "https://threads.com/@lekkiluxurycars", icon: "threads" },
    { label: "Google Reviews", href: "https://www.google.com/maps/place/?q=place_id:ChIJMedykbT1OxARVccmvCpyEYo", icon: "star" },
  ] as const,

  leader: {
    name: "Udealor Emmanuel Nonso",
    role: "Founder & CEO",
  },
} as const;

/** Build a WhatsApp click-to-chat URL with a pre-filled message. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Generic enquiry message used by CTAs across the site. */
export const GENERIC_ENQUIRY =
  "Hello Lekki Luxury Cars, I'd like to enquire about your vehicles.";
