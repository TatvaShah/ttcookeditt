import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "TTCOOKEDITT",
  tagline: "Plates and Caribbean style soul food catering in Toronto, from jerk lamb chops to Rasta pasta.",
  category: "Chef and caterer",
  schemaType: "FoodEstablishment",
  area: "Toronto, ON",
  siteUrl: "https://ttcookeditt-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#a87068" },
    wordmark: "display",
  },

  hero: {
    eyebrow: "Chef and caterer in Toronto",
    headline: "Soul food plates and Caribbean style catering",
    subhead: "TTCOOKEDITT is a Toronto chef and caterer for plates, catering and good food, including honey jerk lamb chops, Rasta pasta, jerk salmon, pepper shrimp and brunch platters. DM for inquiries and orders.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/ttcookeditt" },
    images: [
      { src: "/images/post-2.jpg", alt: "A plate of jerk style meat, mac and cheese, plantain and pasta from TTCOOKEDITT", width: 1082, height: 1442 },
      { src: "/images/post-16.jpg", alt: "A plate of lamb chops, rice and vegetables from TTCOOKEDITT", width: 1440, height: 1920 },
      { src: "/images/post-19.jpg", alt: "A plate of salmon with mashed potatoes and green beans from TTCOOKEDITT", width: 1170, height: 1560 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Plates, catering and good food",
    "Honey jerk lamb chops, Rasta pasta and pepper shrimp",
    "Birthday catering, including last minute orders",
    "Brunch platters",
  ],

  about: {
    title: "Welcome to TTCOOKEDITT",
    body: [
      "TTCOOKEDITT is a Toronto chef, caterer and food creator serving plates and catering with soul food and Caribbean style flavours.",
      "Dishes include honey glazed jerk lamb chops, Rasta pasta, jerk salmon, pepper shrimp, mac and cheese and BBQ jerk wings, plus blackened salmon with Cajun Alfredo. Catering orders for birthdays are welcome, including last minute orders. DM for inquiries and orders.",
    ],
    image: { src: "/images/post-16.jpg", alt: "A plate of lamb chops, rice and vegetables from TTCOOKEDITT", width: 1440, height: 1920 },
  },

  menu: {
    label: "Menu",
    title: "Plates and catering",
    variant: "list",
    showPrices: false,
    priceNote: "DM for inquiries and orders. A new menu is posted for each upcoming week.",
    groups: [
      {
        title: "Plates",
        items: [
          { name: "Honey jerk lamb chops", description: "Served with Rasta pasta and broccoli, as posted." },
          { name: "Stuffed salmon", description: "With garlic mash and sauteed green beans, as posted." },
          { name: "Blackened salmon with Cajun Alfredo", description: "With red potatoes and corn, inspired by the Cheesecake Factory, as posted." },
        ],
      },
      {
        title: "Catering",
        items: [
          { name: "Birthday catering", description: "Catering orders for birthdays, including jerk salmon, Rasta pasta, pepper shrimp, seasoned chicken, slow cooked short ribs, mac and cheese, Caesar salad and BBQ jerk wings." },
          { name: "Brunch platters", description: "Brunch platters for celebrations." },
          { name: "Last minute catering orders", description: "Last minute catering orders accepted." },
        ],
      },
    ],
    footnote: "Toronto. DM for inquiries and orders.",
  },

  gallery: {
    title: "Recent plates and catering",
    items: [
      { src: "/images/post-2.jpg", width: 1082, height: 1442, alt: "A plate of jerk style meat, mac and cheese, plantain and pasta from TTCOOKEDITT", caption: "A hearty plate", href: "https://www.instagram.com/p/DgaybtxiaVk/" },
      { src: "/images/post-16.jpg", width: 1440, height: 1920, alt: "A plate of lamb chops, rice and vegetables from TTCOOKEDITT", caption: "Lamb chops dinner", href: "https://www.instagram.com/p/DOJdHFZEZxA/" },
      { src: "/images/post-19.jpg", width: 1170, height: 1560, alt: "A plate of salmon with mashed potatoes and green beans from TTCOOKEDITT", caption: "Salmon dinner", href: "https://www.instagram.com/p/DNPDtDxsRvC/" },
      { src: "/images/post-3.jpg", width: 1206, height: 1608, alt: "Catering trays of rice, pasta and stews from TTCOOKEDITT", caption: "Catering trays", href: "https://www.instagram.com/p/DgaybtxiaVk/" },
      { src: "/images/post-20.jpg", width: 1440, height: 1920, alt: "A plate of salmon and rice with green beans from TTCOOKEDITT", caption: "Salmon and rice", href: "https://www.instagram.com/p/DNPDtDxsRvC/" },
      { src: "/images/post-29.jpg", width: 720, height: 960, alt: "Catering trays of pasta and rice dishes from TTCOOKEDITT", caption: "Catering spread", href: "https://www.instagram.com/p/DMLWE_pstvj/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "ttcookeditt",
    embeds: ["https://www.instagram.com/p/DgaybtxiaVk/", "https://www.instagram.com/p/DOJdHFZEZxA/", "https://www.instagram.com/p/DNPDtDxsRvC/"],
  },

  order: {
    label: "How to order",
    title: "Order plates or catering",
    intro: "DM for inquiries and orders, with your date and what you would like. Weekly plates and catering orders, including last minute birthday catering.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi TTCOOKEDITT! I would like to place an order.\nDate:\nPlates or catering:\nGuest count:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/ttcookeditt" },
    ],
    note: "Toronto.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM for inquiries and orders, with your date and what you would like." },
    { q: "Do you cater events?", a: "Yes. Catering for birthdays and celebrations, including last minute catering orders." },
    { q: "What food do you make?", a: "Soul food and Caribbean style dishes such as honey jerk lamb chops, Rasta pasta, jerk salmon, pepper shrimp, mac and cheese and BBQ jerk wings." },
  ],

  contact: {
    title: "Contact",
    area: "Toronto, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/ttcookeditt/" },
    ],
  },

  seo: {
    title: "TTCOOKEDITT | Chef and caterer in Toronto",
    description: "Toronto chef and caterer for plates, soul food and Caribbean style catering: honey jerk lamb chops, Rasta pasta, jerk salmon, pepper shrimp and brunch platters. DM for orders.",
    keywords: ["TTCOOKEDITT", "Toronto soul food", "Caribbean catering Toronto", "Toronto chef"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
