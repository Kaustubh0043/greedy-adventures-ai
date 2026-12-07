import capture from "@/ai-log/notes/homepage-extract.json";
export const photo = (index: number) => capture.imgs[index];
export const link = (index: number) => capture.links[index];
export const retrieved = "2026-12-07";
export const contact = link(22).href;
export const video =
  "https://greedyadventures.com/media/reels/thailand_tandem2.mp4";
export const poster = capture.videos[0].poster;
export type Destination = {
  name: string;
  image: ReturnType<typeof photo>;
  flag: string;
  alt: string;
  altitude?: number;
  price?: number;
  currency?: string;
  priceLabel?: string;
  url: string;
};
export type Reel = {
  title: string;
  caption: string;
  badge: string;
  poster: string;
};
const FLAG = (code: string) =>
  `https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/${code.toLowerCase()}.svg`;
export const destinations: Destination[] = [
  {
    name: "Pattaya",
    image: photo(2),
    flag: FLAG("th"),
    alt: "The carved wooden Sanctuary of Truth temple in Pattaya",
    altitude: 13000,
    price: 9500,
    currency: "THB",
    priceLabel: "From ฿9,500",
    url: link(6).href,
  },
  {
    name: "Nepal",
    image: photo(4),
    flag: FLAG("np"),
    alt: "The snow-capped Machapuchare peak above Pokhara, Nepal",
    altitude: 10000,
    price: 400,
    currency: "USD",
    priceLabel: "From US$400",
    url: link(7).href,
  },
  {
    name: "Mount Abu",
    image: photo(6),
    flag: FLAG("in"),
    alt: "Nakki Lake and the hills of Mount Abu",
    altitude: 10000,
    price: 29999,
    currency: "INR",
    priceLabel: "From ₹29,999",
    url: link(8).href,
  },
  {
    name: "Dubai",
    image: photo(8),
    flag: FLAG("ae"),
    alt: "A tandem skydiver in freefall above Palm Jumeirah, Dubai",
    altitude: 13000,
    price: 2199,
    currency: "AED",
    priceLabel: "From AED 2,199",
    url: link(9).href,
  },
  {
    name: "Indonesia",
    image: photo(10),
    flag: FLAG("id"),
    alt: "A multi-tiered Balinese temple reflected in a calm lake in Bali, Indonesia",
    url: link(10).href,
  },
  {
    name: "Russia",
    image: photo(12),
    flag: FLAG("ru"),
    alt: "Saint Basil’s Cathedral in Moscow, Russia, lit up against the night sky",
    url: link(11).href,
  },
];
export const packages = [
  {
    id: "palm-media",
    name: "Palm Tandem Skydive",
    tier: "Photos & Video",
    place: "Dubai",
    price: 2199,
    currency: "AED",
    duration: "4 hours",
    altitude: "",
    includes: "Instructor, equipment, photos, edited video and insurance",
    image: photo(14),
    source: link(12).href,
  },
  {
    id: "pattaya-eco",
    name: "Sea View Tandem Skydive",
    tier: "ECO",
    place: "Pattaya",
    price: 9500,
    currency: "THB",
    duration: "4–5 hours",
    altitude: "13,000 ft",
    includes: "Instructor, certificate and insurance. Filming costs extra.",
    image: photo(16),
    source: link(13).href,
  },
  {
    id: "abu-handycam",
    name: "Mount Abu Tandem Skydive",
    tier: "Handycam Video",
    place: "Mount Abu",
    price: 29999,
    currency: "INR",
    duration: "3–4 hours",
    altitude: "About 10,000 ft",
    includes: "Briefing, equipment, instructor, certificate and handcam video",
    image: photo(18),
    source: link(14).href,
  },
  {
    id: "pokhara-deluxe",
    name: "Pokhara Tandem Skydive",
    tier: "Deluxe",
    place: "Nepal",
    price: 400,
    currency: "USD",
    duration: "3 hours",
    altitude: "13,000 ft as advertised",
    includes:
      "Instructor, handcam video, Pokhara hotel transfer, certificate and insurance",
    image: photo(20),
    source: link(15).href,
  },
];
export type Package = (typeof packages)[number];
export const money = (p: Package) =>
  new Intl.NumberFormat("en", {
    style: "currency",
    currency: p.currency,
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  }).format(p.price);
export const reels: Reel[] = [
  {
    title: "Thailand tandem",
    caption: "Tandem freefall over Pattaya",
    badge: "THAILAND",
    poster: "https://greedyadventures.com/media/reels/thailand_tandem2.jpg",
  },
  {
    title: "India tandem",
    caption: "Tandem freefall over Mount Abu",
    badge: "INDIA",
    poster: "https://greedyadventures.com/media/reels/india_tandem2.jpg",
  },
  {
    title: "Thailand student",
    caption: "AFF student over Pattaya",
    badge: "THAILAND",
    poster: "https://greedyadventures.com/media/reels/thailand_student_1.jpg",
  },
  {
    title: "Russia windtunnel",
    caption: "Indoor freefall training",
    badge: "RUSSIA",
    poster: "https://greedyadventures.com/media/reels/russia_windtunnel.jpg",
  },
  {
    title: "Thailand",
    caption: "Skydive Pattaya",
    badge: "THAILAND",
    poster: "https://greedyadventures.com/media/reels/thailand3.jpg",
  },
  {
    title: "India tandem",
    caption: "Tandem freefall over India",
    badge: "INDIA",
    poster: "https://greedyadventures.com/media/reels/india_tandem.jpg",
  },
  {
    title: "Russia tandem",
    caption: "Tandem freefall over Russia",
    badge: "RUSSIA",
    poster: "https://greedyadventures.com/media/reels/russia_tandem.jpg",
  },
  {
    title: "Thailand student",
    caption: "Student skydive over Pattaya",
    badge: "THAILAND",
    poster: "https://greedyadventures.com/media/reels/thailand_student_2.jpg",
  },
  {
    title: "Russia student",
    caption: "Student skydive over Russia",
    badge: "RUSSIA",
    poster: "https://greedyadventures.com/media/reels/russia_student2.jpg",
  },
  {
    title: "Thailand tandem",
    caption: "Tandem freefall over Pattaya",
    badge: "THAILAND",
    poster: "https://greedyadventures.com/media/reels/thailand_tandem.jpg",
  },
  {
    title: "Russia student",
    caption: "Student skydive over Russia",
    badge: "RUSSIA",
    poster: "https://greedyadventures.com/media/reels/russia_student.jpg",
  },
];
export const facts = {
  weather:
    "If weather prevents a jump, the published policy offers waiting for another window, moving the date or a full refund.",
  cancellation:
    "For single-day activities, cancellation more than 48 hours ahead is free. A charge may apply inside 48 hours.",
  dubaiLimits:
    "The Palm package lists limits with clothing and shoes. For women the limits are 90 kg and BMI 27.5. For men they are 100 kg and BMI 30.",
  abuLimits:
    "Mount Abu lists a 113 kg maximum. Surcharges apply from 95 kg. The minimum age is 12, with guardian consent through age 17.",
  weight:
    "For Pokhara the operator lists a maximum of 95 kg including clothing. Ask the operator if you are close to the limit.",
  unknown:
    "I don’t have a verified answer to that question. The Greedy Adventures team can help.",
};
