/** The three teahouses. */

export const locationHero = {
  heading: "Visit us",
  body: "Three teahouses, each with a counter for a quick bowl and tatami tables you can reserve.",
};

export interface Cafe {
  city: string;
  name: string;
  blurb: string;
  hours: { label: string; value: string }[];
  address: string;
  image: string;
  alt: string;
}

export const cafes: Cafe[] = [
  {
    city: "Kyoto",
    name: "Higashiyama",
    blurb: "Our first teahouse, in an old cedar machiya with a moss garden at the back and four tatami alcoves.",
    hours: [
      { label: "Mon to Fri", value: "9:00 to 18:00" },
      { label: "Sat and Sun", value: "8:30 to 19:00" },
    ],
    address: "82 Yasaka-dori, Higashiyama-ku, Kyoto 605-0862",
    image: "/assets/img/48c55e9e5faf1a80.webp",
    alt: "Bright tea room with arched windows and a long wooden counter",
  },
  {
    city: "Los Angeles",
    name: "Venice",
    blurb: "A white-oak room a few blocks from the beach, with a long matcha bar and bench seating along the windows.",
    hours: [
      { label: "Mon to Fri", value: "7:30 to 19:00" },
      { label: "Sat and Sun", value: "8:00 to 20:00" },
    ],
    address: "1314 Abbot Kinney Blvd, Venice, CA 90291",
    image: "/assets/img/c8a69232db0d9146.webp",
    alt: "Sunlit tea bar with pale wood and rattan pendant lights",
  },
  {
    city: "New York",
    name: "SoHo",
    blurb: "Downstairs under a cast-iron building. Low light, stone floors and a private room for tasting flights.",
    hours: [
      { label: "Mon to Fri", value: "8:00 to 20:00" },
      { label: "Sat and Sun", value: "9:00 to 21:00" },
    ],
    address: "462 Broome St, New York, NY 10013",
    image: "/assets/img/a1c675185419d75e.webp",
    alt: "Warm tea lounge with leather chairs and exposed brick",
  },
];

export const directionsLabel = "Get directions";

export const mapsUrl = (address: string) =>
  `https://maps.google.com/?q=${encodeURIComponent(address)}`;
