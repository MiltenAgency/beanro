/** Site-wide chrome: nav, footer, closing call to action. */

export const site = {
  name: "Komorebi",
  title: "Komorebi Teahouse | Ceremonial matcha from Uji",
  description:
    "A matcha teahouse in Kyoto, Venice and SoHo. First-harvest Uji tencha, stone-ground and whisked to order.",
};

export const nav = {
  links: [
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Visit", href: "/location" },
    { label: "Journal", href: "/blog" },
  ],
  cta: { label: "Reserve a table", href: "/reservation" },
};

export const closingCta = {
  heading: ["Sit for one bowl.", "Stay for the afternoon."],
  body: "Tatami tables and counter seats at all three teahouses. Walk-ins welcome; reservations keep a seat for you.",
  cta: { label: "Reserve a table", href: "/reservation" },
  secondary: { label: "Find a teahouse", href: "/location" },
  image: {
    src: "/assets/img/site/cta-matcha-bowl.webp",
    alt: "Pale blue chawan of freshly whisked matcha, seen from above",
    width: 593,
    height: 539,
  },
};

export const footer = {
  blurb: "Ceremonial matcha from Uji, whisked to order in Kyoto, Venice and SoHo.",
  columns: [
    {
      heading: "Teahouse",
      links: [
        { label: "Menu", href: "/menu" },
        { label: "About", href: "/about" },
        { label: "Journal", href: "/blog" },
        { label: "Reserve a table", href: "/reservation" },
      ],
    },
    {
      heading: "Visit",
      links: [
        { label: "Kyoto, Higashiyama", href: "/location" },
        { label: "Venice, Los Angeles", href: "/location" },
        { label: "SoHo, New York", href: "/location" },
      ],
    },
    {
      heading: "Follow",
      links: [
        { label: "Instagram", href: "https://instagram.com" },
        { label: "Substack", href: "https://substack.com" },
        { label: "Pinterest", href: "https://pinterest.com" },
      ],
    },
  ],
  contact: {
    email: "hello@komorebitea.com",
    phone: "+1 (310) 844-9271",
  },
  copyright: "© 2026 Komorebi Teahouse",
  privacy: { label: "Privacy policy", href: "/legal-page/privacy-policy" },
  backToTop: "Back to top",
};
