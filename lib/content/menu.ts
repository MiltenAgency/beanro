/** Drink catalogue for Komorebi Teahouse. */

export interface Drink {
  name: string;
  price: string;
  note: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  blurb: string;
  image: { src: string; alt: string };
  items: Drink[];
}

export const menu: MenuCategory[] = [
  {
    id: "matcha",
    label: "Ceremonial matcha",
    blurb: "First-harvest Uji tencha, sifted and whisked by hand to order.",
    image: {
      src: "/assets/img/site/menu-matcha-wagashi.webp",
      alt: "Bowl of whisked matcha on a lacquer tray beside a sakura mochi",
    },
    items: [
      { name: "Uji koicha", price: "$8.50", note: "Thick tea. Twice the matcha, half the water, kneaded rather than whisked." },
      { name: "Gion usucha", price: "$7.50", note: "Thin tea whisked to a light froth. Grassy, a little floral." },
      { name: "Oat ceremonial latte", price: "$7.25", note: "Usucha poured over house oat milk, hot or iced." },
      { name: "Yuzu sparkling matcha", price: "$7.00", note: "Cold-whisked matcha over yuzu tonic and ice." },
      { name: "Kinako matcha float", price: "$8.00", note: "Iced usucha with roasted soybean cream on top." },
    ],
  },
  {
    id: "cold-drip",
    label: "Cold-drip tea",
    blurb: "Steeped drop by drop for eight hours in glass towers, never heated.",
    image: {
      src: "/assets/img/site/menu-gyokuro-glass.webp",
      alt: "Pale green gyokuro served chilled in a stemmed glass with two wagashi",
    },
    items: [
      { name: "Gyokuro dewdrop", price: "$9.00", note: "Shade-grown gyokuro. Brothy, sweet, almost savoury." },
      { name: "Sencha emerald", price: "$6.50", note: "Bright first-flush sencha with a clean, dry finish." },
      { name: "Genmaicha glacier", price: "$6.25", note: "Green tea with toasted rice. Tastes like popcorn and hay." },
    ],
  },
  {
    id: "hojicha",
    label: "Roasted hojicha",
    blurb: "Bancha leaves roasted over charcoal. Warm, nutty and low in caffeine.",
    image: {
      src: "/assets/img/site/menu-hojicha-latte.webp",
      alt: "Iced hojicha latte layered over milk on a cork coaster",
    },
    items: [
      { name: "Hojicha cream cloud", price: "$7.25", note: "Roasted tea latte under sea-salt cream." },
      { name: "Kurogoma hojicha", price: "$7.50", note: "Hojicha latte with black sesame paste." },
    ],
  },
];

export const menuHero = {
  heading: "The menu",
  body: "Everything is whisked or poured to order. Ask at the counter which harvest we are pouring this week.",
};
