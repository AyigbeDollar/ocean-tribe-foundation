export const SITE = {
  name: "Ocean Tribe Foundation",
  email: "support@oceantribefoundation.org",
  phones: [
    { display: "+233 24 767 2570", wa: "233247672570" },
    { display: "+233 50 499 1227", wa: "233504991227" },
    { display: "+233 54 429 7508", wa: "233544297508" },
  ],
  location: "Teshie–Nungua coast, Greater Accra, Ghana",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Teshie%20Nungua%20beach%2C%20Accra%2C%20Ghana",
  registration: "Registered in Ghana as a company limited by guarantee (2025)",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/oceantribefoundation/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595163256859" },
  ],
};

/** WhatsApp chat link to our main number, optionally with a pre-filled message. */
export const whatsappLink = (text?: string) =>
  `https://wa.me/${SITE.phones[0].wa}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** Phone link for calling (not WhatsApp). */
export const telLink = (wa: string) => `tel:+${wa}`;

/** One date style across the site, e.g. "Saturday 23 May 2026, 06:00". */
export const formatEventDate = (iso: string, withTime = true) =>
  new Date(iso).toLocaleString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });

export type Partner = {
  name: string;
  role: string;
  /** Logo file in public/images/partners/. Without one, the name is shown instead. */
  logo?: string;
  /** Darken a white logo so it shows on a light background. */
  darkenLogo?: boolean;
  /** The partner's own website (or the best official page about them). */
  url?: string;
};

/** Logos were taken from each partner's official website (Nov 2026). */
export const PARTNERS: Partner[] = [
  { name: "Mayekoo", role: "Fundraising & volunteer mobilisation", logo: "/images/partners/mayekoo.svg", url: "https://mayekoo.com" },
  {
    name: "Ahaban – The Green Leaf Foundation",
    role: "Community mobilisation & youth volunteers",
    logo: "/images/partners/ahaban.png",
    // No standalone website found; this is their profile on partner Mayekoo's site.
    url: "https://mayekoo.com/blogs/who-we-work-with/ahaban-greenleaf-foundation",
  },
  { name: "OmniBSIC Bank", role: "Schools plastic waste programme", logo: "/images/partners/omnibsic.png", darkenLogo: true, url: "https://www.omnibsic.com.gh" },
  // CSIR's website currently serves no working logo file, so the name is shown.
  { name: "CSIR", role: "Trainer of Trainers in plastic waste management", url: "https://csir.org.gh" },
  { name: "Coliba", role: "Plastic recycling", logo: "/images/partners/coliba.png", url: "https://www.coliba.com.gh" },
  { name: "RiverRecycle", role: "Plastic recovery & recycling", logo: "/images/partners/riverrecycle.svg", url: "https://www.riverrecycle.com" },
  // Run by RiverRecycle with local partners; no logo or site of its own.
  { name: "Ghana Clean-up Project", role: "Recycling value chain", url: "https://smepprogramme.org/project/riverrecycle-oy/" },
];

export const NAV_LINKS = [
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/impact", label: "Impact" },
  { to: "/events", label: "Events" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/contact", label: "Contact" },
];

/** Extra links shown only in the mobile menu (desktop has them in the footer). */
export const MOBILE_EXTRA_LINKS = [
  { to: "/partner-with-us", label: "Partner With Us" },
  { to: "/gallery", label: "Gallery" },
];
