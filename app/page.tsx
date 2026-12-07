import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Concierge, { OpenChat } from "./concierge";
import { Picture, Destination, Jump, Film } from "./cards";
import {
  photo,
  link,
  destinations,
  packages,
} from "@/content/verified/catalog";
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <Link href="/" aria-label="Greedy Adventures home">
          <Picture image={photo(1)} />
        </Link>
        <nav>
          <a href="#destinations">Destinations</a>
          <a href="#learn">Learn</a>
          <a href={link(4).href}>Blog</a>
        </nav>
        <OpenChat>Contact us ↗</OpenChat>
      </header>
      <main id="main">
        <section className="hero">
          <Picture image={photo(0)} />
          <div>
            <h1>
              Find your kind
              <br />
              of adventure
            </h1>
            <p>Skydive around the world</p>
            <a className="pill" href="#destinations">
              Explore destinations <ArrowDown size={16} />
            </a>
          </div>
        </section>
        <section className="wrap" id="destinations">
          <h2>Where to next?</h2>
          <div className="places">
            {destinations.map((item) => (
              <Destination key={item.name} item={item} />
            ))}
          </div>
        </section>
        <section className="band">
          <h2>Why Greedy Adventures</h2>
          <div className="reasons">
            {[
              "Vetted dropzones",
              "Pick your date",
              "Clear package prices",
              "Weather rescheduling",
            ].map((label) => (
              <h3 key={label}>{label}</h3>
            ))}
          </div>
        </section>
        <section className="wrap">
          <h2>Pick your first jump</h2>
          <div className="grid">
            {packages.map((p) => (
              <Jump key={p.id} p={p} />
            ))}
          </div>
        </section>
        <section className="wrap" id="learn">
          <h2>Ready to jump on your own?</h2>
          <div className="pair">
            {["A License Course", "AFF Course"].map((title, i) => (
              <a href={link(16 + i).href} key={title}>
                <Picture image={photo(22 + i * 2)} />
                <h3>
                  {title} <ArrowUpRight />
                </h3>
                <p>{i ? "8 days · 7 jumps" : "16 days · 25 jumps"} · Pattaya</p>
              </a>
            ))}
          </div>
        </section>
        <section className="band" id="memories">
          <h2>
            From the
            <br />
            plane door
          </h2>
          <Film />
        </section>
        <section className="wrap">
          <h2>Read before you jump</h2>
          <div className="stories">
            {[0, 1, 2].map((i) => (
              <a key={i} href={link(18 + i).href}>
                <Picture image={photo(37 + i)} />
                <h3>{link(18 + i).text}</h3>
              </a>
            ))}
          </div>
        </section>
        <section className="band">
          <h2>
            Nervous? Good.
            <br />
            Ask away.
          </h2>
          <OpenChat>Ask us anything ↗</OpenChat>
        </section>
      </main>
      <footer>
        <Picture image={photo(1)} />
        <nav>
          {[21, 23, 24, 26, 27].map((i) => (
            <a key={i} href={link(i).href}>
              {link(i).text}
            </a>
          ))}
          <OpenChat>Contact us</OpenChat>
        </nav>
      </footer>
      <Concierge />
    </>
  );
}
