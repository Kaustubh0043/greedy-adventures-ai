import Link from "next/link";
import Concierge, { OpenChat } from "./concierge";
import {
  Picture,
  Destination,
  Jump,
  Course,
  Film,
} from "./cards";
import {
  photo,
  link,
  destinations,
  packages,
  reels,
  contact,
} from "@/content/verified/catalog";

const courses = [
  {
    id: "a-license",
    name: "A License Course",
    days: "16 days · 25 jumps",
    detail: "USPA A License",
    price: "From ฿155,800",
    image: photo(22),
    source: link(16).href,
  },
  {
    id: "aff",
    name: "AFF Course",
    days: "8 days · 7 jumps",
    detail: "Equipment Included",
    price: "From ฿85,800",
    image: photo(24),
    source: link(17).href,
  },
];

const features = [
  {
    title: "Vetted dropzones",
    desc: "Every dropzone is checked against verified safety and operating standards.",
  },
  {
    title: "Pick your date",
    desc: "Choose your preferred jump date and we handle the rest.",
  },
  {
    title: "Clear package prices",
    desc: "Transparent pricing with inclusions listed for every package.",
  },
  {
    title: "Weather rescheduling",
    desc: "If weather prevents a jump, move your date or get a refund.",
  },
];

const Icon = ({ name }: { name: string }) => {
  const icons: Record<string, React.ReactElement> = {
    dropzone: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" /><circle cx="12" cy="12" r="4" />
      </svg>
    ),
    date: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    price: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    weather: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 13V3" /><path d="M5 12h14" /><path d="M5 5l7 7" />
      </svg>
    ),
  };
  return icons[name] || <span />;
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <Link href="/" aria-label="Greedy Adventures home">
          <Picture image={photo(1)} alt="Greedy Adventures" />
        </Link>
        <div className="nav-wrap">
          <Link href="#destinations">Destinations</Link>
          <Link href="#learn">Learn</Link>
          <Link href={link(4).href}>Blog</Link>
        </div>
        <div className="nav-actions">
          <OpenChat>Contact us ↗</OpenChat>
          <a href="/sign-in" className="signin">
            Sign in
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero">
          <Picture image={photo(0)} alt="Skydivers in freefall above the horizon" />
          <div className="hero-content">
            <h1>Find your kind of adventure</h1>
            <p>Skydive around the world</p>
            <div className="hero-buttons">
              <a href="#destinations" className="btn-white">
                Destinations
              </a>
              <a href="#learn" className="btn-dark">
                Learn
              </a>
            </div>
          </div>
          <div className="scroll-down">
            <span>Scroll down</span>
          </div>
        </section>

        <section className="wrap" id="destinations">
          <div className="section-head">
            <h2>Where to next?</h2>
          </div>
          <div className="places">
            {destinations.map((item) => (
              <Destination key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="band">
          <div className="section-head" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "46px", letterSpacing: "0.69px" }}>
              Why Greedy Adventures
            </h2>
          </div>
          <div className="reasons-grid">
            {features.map((f, i) => (
              <div key={f.title} className="reason">
                <div className="icon">
                  <Icon name={["dropzone", "date", "price", "weather"][i]} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap">
          <div className="section-head">
            <h2>Pick your first jump</h2>
          </div>
          <div className="grid">
            {packages.map((p) => (
              <Jump key={p.id} p={p} />
            ))}
          </div>
        </section>

        <section className="wrap" id="learn">
          <div className="section-head">
            <h2>Ready to jump on your own?</h2>
          </div>
          <div className="pair">
            {courses.map((c) => (
              <Course key={c.id} c={c} />
            ))}
          </div>
        </section>

        <section className="band" id="memories">
          <div className="section-head" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "46px", letterSpacing: "0.69px" }}>
              From the plane door
            </h2>
          </div>
          <Film />
        </section>

        <section className="wrap">
          <div className="section-head">
            <h2>Read before you jump</h2>
          </div>
          <div className="stories">
            {[0, 1, 2].map((i) => (
              <a key={i} href={link(18 + i).href} className="story-card">
                <Picture image={photo(37 + i)} alt={link(18 + i).text} />
                <div className="content">
                  <h3>{link(18 + i).text}</h3>
                </div>
                <button className="overlay-btn" aria-hidden />
              </a>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <Picture image={photo(0)} alt="Tandem skydivers in freefall" />
          <div className="contact-content">
            <h2>Nervous? Good. Ask away.</h2>
            <p>
              Not sure where to start? Ask the Greedy Adventures team anything
              about your first jump.
            </p>
            <OpenChat className="btn-wa">Ask us anything ↗</OpenChat>
          </div>
        </section>
      </main>
      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Greedy Adventures home">
              <Picture image={photo(1)} alt="Greedy Adventures" />
            </Link>
          </div>
          <nav>
            <div className="footer-col">
              <h4>Explore</h4>
              <Link href="#destinations">Destinations</Link>
              <Link href="#learn">Learn</Link>
              <Link href={link(4).href}>Blog</Link>
            </div>
            <div className="footer-col">
              <h4>Account</h4>
              <Link href="/sign-in">Sign in</Link>
              <Link href={link(24).href}>My bookings</Link>
              <Link href={link(25).href}>My account</Link>
            </div>
            <div className="footer-col">
              <h4>Policies</h4>
              <Link href={link(22).href}>Contact us</Link>
              <Link href={link(23).href}>Cancellations</Link>
              <Link href={link(26).href}>Privacy</Link>
              <Link href={link(27).href}>Terms</Link>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span className="copy">&copy; Greedy Adventures. All rights reserved.</span>
          <div className="links">
            <Link href={link(23).href}>Cancellations</Link>
            <Link href={link(26).href}>Privacy</Link>
            <Link href={link(27).href}>Terms</Link>
          </div>
        </div>
      </footer>
      <Concierge />
    </>
  );
}
