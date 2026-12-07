import capture from "@/ai-log/notes/homepage-extract.json";
export const photo = (index: number) => capture.imgs[index];
export const link = (index: number) => capture.links[index];
export const retrieved = "2026-12-07";
export const contact = link(22).href;
export const video =
  "https://greedyadventures.com/media/reels/thailand_tandem2.mp4";
export const poster = capture.videos[0].poster;
export const destinations = [
  "Pattaya",
  "Nepal",
  "Mount Abu",
  "Dubai",
  "Indonesia",
  "Russia",
].map((name, i) => ({ name, image: photo(2 + i * 2), url: link(6 + i).href }));
export const packages = [
  {
    id: "palm-media",
    name: "Palm Tandem Skydive",
    tier: "Photos & Video",
    place: "Dubai",
    price: 2749,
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
    price: 35400,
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
    price: 750,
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
