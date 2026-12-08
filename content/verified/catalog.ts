export const retrieved = "2026-12-07";

export type ImageRef = { src: string; alt: string };

export const IMAGES = {
  logo: {
    src: "/media/brand/greedy-adventures.png",
    alt: "Greedy Adventures",
  },
  hero: {
    src: "/media/hero.jpg",
    alt: "A camera flyer and a tandem pair in freefall high above the horizon",
  },
  finale: {
    src: "/media/finale.jpg",
    alt: "A skydiver in freefall above the clouds",
  },
} satisfies Record<string, ImageRef>;

const flag = (code: string) => `/media/flags/${code}.svg`;
const official = (path: string) => `https://greedyadventures.com${path}`;
export const linkTo = (path: string) => official(path);

export type Destination = {
  name: string;
  image: ImageRef;
  flag: string;
  altitude?: string;
  priceLabel?: string;
  url: string;
};

export const destinations: Destination[] = [
  {
    name: "Pattaya",
    image: {
      src: "/media/dest-pattaya.jpg",
      alt: "The carved wooden Sanctuary of Truth temple in Pattaya",
    },
    flag: flag("th"),
    altitude: "13,000 ft",
    priceLabel: "฿9,500",
    url: official("/destinations/pattaya"),
  },
  {
    name: "Nepal",
    image: {
      src: "/media/dest-nepal.jpg",
      alt: "The snow-capped Machapuchare peak above Pokhara, Nepal",
    },
    flag: flag("np"),
    altitude: "10,000 ft",
    priceLabel: "US$400",
    url: official("/destinations/nepal"),
  },
  {
    name: "Mount Abu",
    image: {
      src: "/media/dest-mount-abu.jpg",
      alt: "Nakki Lake and the hills of Mount Abu",
    },
    flag: flag("in"),
    altitude: "10,000 ft",
    priceLabel: "₹29,999",
    url: official("/destinations/mount-abu"),
  },
  {
    name: "Dubai",
    image: {
      src: "/media/dest-dubai.jpg",
      alt: "A tandem skydiver in freefall above Palm Jumeirah, Dubai",
    },
    flag: flag("ae"),
    altitude: "13,000 ft",
    priceLabel: "AED 2,199",
    url: official("/destinations/dubai"),
  },
  {
    name: "Indonesia",
    image: {
      src: "/media/dest-indonesia.jpg",
      alt: "A multi-tiered Balinese temple reflected in a calm lake in Bali, Indonesia",
    },
    flag: flag("id"),
    url: official("/destinations/indonesia"),
  },
  {
    name: "Russia",
    image: {
      src: "/media/dest-russia.jpg",
      alt: "Saint Basil’s Cathedral in Moscow, Russia, lit up against the night sky",
    },
    flag: flag("ru"),
    url: official("/destinations/russia"),
  },
];

export type Package = {
  id: string;
  name: string;
  tier: string;
  place: string;
  price: number;
  currency: string;
  duration: string;
  altitude: string;
  meta: [string, string];
  includes: string;
  image: ImageRef;
  flag: string;
  source: string;
};

/*
 * Prices below were read from each exact product page on 2026-12-07.
 * The destination "from" prices above are separate homepage starting prices
 * and are intentionally not reused as package prices.
 */
export const packages: Package[] = [
  {
    id: "palm-media",
    name: "Palm Tandem Skydive",
    tier: "Photos & Video",
    place: "Dubai",
    price: 2749,
    currency: "AED",
    duration: "4 hours",
    altitude: "",
    meta: ["Palm Dropzone, Dubai", "Photos and edited video"],
    includes:
      "Tandem instructor and equipment, skydive photographs, 3-minute edited video and insurance",
    image: {
      src: "/media/pkg-palm.jpg",
      alt: "Arms out in freefall with Palm Jumeirah below",
    },
    flag: flag("ae"),
    source: official("/destinations/dubai/palm-tandem-skydive-dubai"),
  },
  {
    id: "pattaya-eco",
    name: "Sea View Tandem Skydive – Pattaya",
    tier: "ECO",
    place: "Pattaya",
    price: 9500,
    currency: "THB",
    duration: "4–5 hours",
    altitude: "13,000 ft",
    meta: ["13,000 ft", "60s freefall"],
    includes:
      "Tandem jump from 13,000 ft, instructor, certificate and insurance. Media coverage is not included.",
    image: {
      src: "/media/pkg-pattaya.webp",
      alt: "Tandem skydiver above the Pattaya coastline",
    },
    flag: flag("th"),
    source: official("/destinations/pattaya/sea-view-tandem-skydive-pattaya"),
  },
  {
    id: "abu-handycam",
    name: "Tandem Skydive — Mount Abu, Rajasthan",
    tier: "Handycam Video",
    place: "Mount Abu",
    price: 35400,
    currency: "INR",
    duration: "3–4 hours",
    altitude: "About 10,000 ft",
    meta: ["Mount Abu / Abu Road", "About 10,000 ft"],
    includes:
      "Safety briefing, equipment, tandem instructor, first-jump certificate and handcam video recording",
    image: {
      src: "/media/pkg-mount-abu.jpg",
      alt: "Tandem freefall above Mount Abu",
    },
    flag: flag("in"),
    source: official("/destinations/mount-abu/mount-abu-tandem-skydiving"),
  },
  {
    id: "pokhara-deluxe",
    name: "Tandem Skydive — Pokhara, Nepal",
    tier: "Deluxe",
    place: "Nepal",
    price: 750,
    currency: "USD",
    duration: "3 hours",
    altitude: "13,000 ft, as advertised",
    meta: ["Annapurna and Phewa Lake", "13,000 ft, as advertised"],
    includes:
      "Tandem jump, instructor handcam video, hotel pickup and drop in Pokhara, jump certificate and insurance",
    image: {
      src: "/media/pkg-pokhara.jpg",
      alt: "Tandem pair in freefall with snow-covered mountains behind them",
    },
    flag: flag("np"),
    source: official("/destinations/nepal/tandem-skydive-pokhara-nepal"),
  },
];

export type Course = {
  id: string;
  name: string;
  duration: string;
  meta: [string, string];
  priceLabel: string;
  place: string;
  image: ImageRef;
  source: string;
  flag: string;
};

export const courses: Course[] = [
  {
    id: "a-license",
    name: "A License Course",
    duration: "16 days",
    meta: ["25 Jumps", "USPA A License"],
    priceLabel: "฿155,800",
    place: "Pattaya",
    image: {
      src: "/media/course-a-license.webp",
      alt: "A solo student skydiver in freefall above the Pattaya coastline",
    },
    source: official("/destinations/pattaya/a-license-course-pattaya"),
    flag: flag("th"),
  },
  {
    id: "aff",
    name: "AFF Course",
    duration: "8 days",
    meta: ["7 Jumps", "Equipment Included"],
    priceLabel: "฿85,800",
    place: "Pattaya",
    image: {
      src: "/media/course-aff.webp",
      alt: "A student skydiver in freefall with two instructors above the Pattaya coastline",
    },
    source: official("/destinations/pattaya/aff-course-pattaya"),
    flag: flag("th"),
  },
];

export type Reel = {
  title: string;
  caption: string;
  country: string;
  flag: string;
  poster: string;
  video: string;
};

export const reels: Reel[] = [
  {
    title: "Tandem jump",
    caption: "Out the door at 13,000 ft and straight into the clouds.",
    country: "Thailand",
    flag: flag("th"),
    poster: "/media/reels/thailand_tandem2.jpg",
    video: official("/media/reels/thailand_tandem2.mp4"),
  },
  {
    title: "Tandem jump",
    caption: "Nervous on the ground, high-fives after.",
    country: "India",
    flag: flag("in"),
    poster: "/media/reels/india_tandem2.jpg",
    video: official("/media/reels/india_tandem2.mp4"),
  },
  {
    title: "A License course",
    caption: "First freefall, an instructor holding on.",
    country: "Thailand",
    flag: flag("th"),
    poster: "/media/reels/thailand_student_1.jpg",
    video: official("/media/reels/thailand_student_1.mp4"),
  },
  {
    title: "Wind tunnel",
    caption: "Head-down flying indoors, no plane needed.",
    country: "Russia",
    flag: flag("ru"),
    poster: "/media/reels/russia_windtunnel.jpg",
    video: official("/media/reels/russia_windtunnel.mp4"),
  },
  {
    title: "Tandem jump",
    caption: "Pulling faces in the plane, all smiles under canopy.",
    country: "Thailand",
    flag: flag("th"),
    poster: "/media/reels/thailand3.jpg",
    video: official("/media/reels/thailand3.mp4"),
  },
  {
    title: "Tandem jump",
    caption: "A first jump with friends and a soft landing.",
    country: "India",
    flag: flag("in"),
    poster: "/media/reels/india_tandem.jpg",
    video: official("/media/reels/india_tandem.mp4"),
  },
  {
    title: "Student course",
    caption: "Under canopy, then a first landing on the field.",
    country: "Russia",
    flag: flag("ru"),
    poster: "/media/reels/russia_tandem.jpg",
    video: official("/media/reels/russia_tandem.mp4"),
  },
  {
    title: "A License course",
    caption: "Flying solo above the Thai coast.",
    country: "Thailand",
    flag: flag("th"),
    poster: "/media/reels/thailand_student_2.jpg",
    video: official("/media/reels/thailand_student_2.mp4"),
  },
  {
    title: "Student course",
    caption: "Ground drills first, then the wind tunnel.",
    country: "Russia",
    flag: flag("ru"),
    poster: "/media/reels/russia_student2.jpg",
    video: official("/media/reels/russia_student2.mp4"),
  },
  {
    title: "Tandem jump",
    caption: "Thumbs up at the door, then a minute of freefall.",
    country: "Thailand",
    flag: flag("th"),
    poster: "/media/reels/thailand_tandem.jpg",
    video: official("/media/reels/thailand_tandem.mp4"),
  },
  {
    title: "Student course",
    caption: "Just landed and still laughing.",
    country: "Russia",
    flag: flag("ru"),
    poster: "/media/reels/russia_student.jpg",
    video: official("/media/reels/russia_student.mp4"),
  },
];

export type Story = {
  title: string;
  image: ImageRef;
  url: string;
};

export const stories: Story[] = [
  {
    title: "Skydiving in Dubai: Ultimate Guide to Palm Dropzone",
    image: {
      src: "/media/story-dubai.webp",
      alt: "A smiling tandem pair in freefall, arms out, with Palm Jumeirah far below",
    },
    url: official("/blog/skydiving-in-dubai-palm-dropzone"),
  },
  {
    title: "What is an AFF Course? Your Complete Guide to Learning Solo Skydiving",
    image: {
      src: "/media/story-aff.webp",
      alt: "An AFF student in a green rig held by two instructors in freefall",
    },
    url: official("/blog/what-is-aff-course"),
  },
  {
    title: "Skydiving in Nepal: Complete Guide to Pokhara",
    image: {
      src: "/media/story-nepal.webp",
      alt: "A tandem pair in freefall with the snow-capped Annapurna range behind",
    },
    url: official("/blog/skydiving-nepal-pokhara"),
  },
];

export const money = (p: Pick<Package, "price" | "currency">) =>
  new Intl.NumberFormat("en", {
    style: "currency",
    currency: p.currency,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(p.price);

/** Symbol form used by the official card design, e.g. ฿9,500 or $750. */
export const moneySymbol = (p: Pick<Package, "price" | "currency">) =>
  new Intl.NumberFormat("en", {
    style: "currency",
    currency: p.currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(p.price);

export const facts = {
  weather:
    "If weather prevents a jump, the published policy offers waiting for another window, moving the date at no cost, or a full refund of anything paid.",
  cancellation:
    "For single-day activities, cancellation with more than 48 hours' notice is free. Inside 48 hours a charge may apply for instructor and aircraft time. A cancellation is effective when Greedy Adventures acknowledges it.",
  dubaiLimits:
    "The Palm package lists limits including clothing and shoes. For women the limits are 90 kg and BMI 27.5. For men they are 100 kg and BMI 30.",
  abuLimits:
    "Mount Abu lists a 113 kg maximum. Surcharges apply from 95 kg. The minimum age is 12, with guardian consent through age 17.",
  weight:
    "For Pokhara the operator lists a maximum of 95 kg including clothing. Ask the operator if you are close to the limit.",
  pattayaTiers:
    "Pattaya offers four tandem tiers: ECO from ฿9,500 without media, Deluxe from ฿12,500 with handycam video, VIP from ฿14,000 with handycam plus a personal cameraman, and Double Cameraman from ฿20,000.",
  pokharaTiers:
    "Pokhara offers three filming packages: Deluxe from $750 with instructor handcam, VIP from $900 with a dedicated camera flyer, and Platinum from $1,200 with two camera flyers and first-slot priority.",
  unknown:
    "I don’t have a verified answer to that question. The Greedy Adventures team can help.",
};

export const interests = [
  "Not sure yet",
  "Palm Tandem Skydive — Dubai",
  "Sea View Tandem Skydive — Pattaya",
  "Tandem Skydive — Mount Abu",
  "Tandem Skydive — Pokhara",
  "A License Course",
  "AFF Course",
];
