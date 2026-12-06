/** Home page copy and imagery for Komorebi Teahouse. */

export const hero = {
  wordmark: "Komorebi",
  kanji: "木漏れ日",
  corners: {
    topLeft: ["Ceremonial", "Japanese matcha"],
    topRight: ["No sugar. No syrups.", "Just whisked tea."],
    bottomLeft: ["Uji, Kyoto", "Prefecture, Japan"],
    bottomRight: ["Kyoto, Venice", "and SoHo"],
  },
  headline: ["First-harvest matcha,", "whisked to order"],
  cta: { label: "See the menu", href: "/menu" },
  secondaryCta: { label: "Reserve a table", href: "/reservation" },
  image: {
    src: "/assets/img/site/iced-cutout.webp",
    alt: "Iced matcha latte in a clear cup, bright green over oat milk",
    width: 1300,
    height: 1908,
  },
};

/** Read as the visitor scrolls: each word lights up in turn. */
export const intro =
  "Komorebi is the light that falls through a canopy of leaves. Our tea grows under a canopy too: reed mats shade the bushes for twenty-one days before the spring harvest, so the leaves turn deep green and sweet. We built three quiet rooms around that idea, and we whisk every bowl to order.";

export const process = {
  heading: "From the field to your bowl",
  body: "Matcha is only as good as the slowest step. We keep all four.",
  steps: [
    {
      title: "Shaded",
      body: "Reed mats go over the bushes in late April. Three weeks without full sun pushes the leaves to make more chlorophyll and L-theanine, which is where the sweetness comes from.",
      image: { src: "/assets/img/site/field-valley.webp", alt: "Terraced tea fields in a misty valley at sunrise" },
    },
    {
      title: "Picked",
      body: "Only the first flush, picked in May from family farms around Uji. The leaves are steamed within hours, dried, and the stems and veins are taken out.",
      image: { src: "/assets/img/site/field-rows.webp", alt: "Rows of tea bushes ready for the spring harvest" },
    },
    {
      title: "Stone-ground",
      body: "Granite mills turn slowly so the leaf never heats up. One mill makes about forty grams an hour, so we grind in small batches every week.",
      image: { src: "/assets/img/site/matcha-powder.webp", alt: "Fine green matcha powder next to a whisked bowl" },
    },
    {
      title: "Whisked",
      body: "Sifted, then whisked with an 80-prong bamboo chasen and water just under 80°C. No sugar, no shortcuts, about forty seconds per bowl.",
      image: { src: "/assets/img/site/matcha-foam.webp", alt: "Matcha latte with leaf-shaped foam art" },
    },
  ],
};

export const menuPreview = {
  heading: "On the menu",
  body: "Ceremonial bowls, slow cold-drip teas and roasted hojicha. Prices are for a single serving.",
  cta: { label: "See the full menu", href: "/menu" },
};

export const visit = {
  heading: "Three rooms, one pace",
  body: "Each teahouse is built from cedar, paper and quiet. Come for a bowl at the counter or book a tatami table.",
  cta: { label: "Hours and directions", href: "/location" },
};
