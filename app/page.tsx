"use client";
import { useRef } from "react";
import {
  destinations,
  packages,
  courses,
  stories,
  IMAGES,
} from "@/content/verified/catalog";
import {
  Destination,
  ExperienceCard,
  ReelCard,
  packageCard,
  Picture,
} from "./cards";
import { OpenCallback } from "./callback";
import { OpenChat } from "./concierge";
import { reels } from "@/content/verified/catalog";

function RailButtons({
  rail,
}: {
  rail: React.RefObject<HTMLElement | null>;
}) {
  function move(direction: number) {
    rail.current?.scrollBy({
      left: direction * rail.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  }
  return (
    <div className="reel-nav">
      <button
        type="button"
        className="round-btn"
        aria-label="Previous"
        onClick={() => move(-1)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m15 6-6 6 6 6" />
        </svg>
      </button>
      <button
        type="button"
        className="round-btn"
        aria-label="More"
        onClick={() => move(1)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}

const why = [
  {
    className: "c-sky",
    title: "Vetted dropzones",
    copy: "Licensed. Rated. Checked.",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <path
          d="M20 4 7 9v9c0 8.3 5.5 15.6 13 18 7.5-2.4 13-9.7 13-18V9L20 4Z"
          fill="currentColor"
        />
        <path
          d="m14 20 4.5 4.5L27 16"
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
      </svg>
    ),
  },
  {
    className: "c-sun",
    title: "Pick your date",
    copy: "Confirmed on WhatsApp",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <rect
          fill="#fff"
          height="27"
          rx="6"
          stroke="currentColor"
          strokeWidth="2.5"
          width="30"
          x="5"
          y="8"
        />
        <path d="M5 14a6 6 0 0 1 6-6h18a6 6 0 0 1 6 6v2H5Z" fill="currentColor" />
        <path
          d="M13 4v7M27 4v7"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <circle cx="20" cy="25.5" fill="currentColor" r="5.5" />
        <path
          d="m17.6 25.6 1.7 1.7 3.2-3.4"
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    className: "c-mint",
    title: "The price you see",
    copy: "No surprises at the desk",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <path
          d="M5 8.5V18a3 3 0 0 0 .9 2.1l14.5 14.5a3 3 0 0 0 4.2 0l9.5-9.5a3 3 0 0 0 0-4.2L19.6 6.4A3 3 0 0 0 17.5 5.5H8A3 3 0 0 0 5 8.5Z"
          fill="currentColor"
        />
        <circle cx="12.5" cy="13" fill="#fff" r="3" />
      </svg>
    ),
  },
  {
    className: "c-lilac",
    title: "Free weather reschedule",
    copy: "Or your money back",
    icon: (
      <svg viewBox="0 0 40 40" aria-hidden>
        <circle cx="15" cy="14" fill="#FFC53D" r="7" />
        <path
          d="M12 33a8 8 0 1 1 2-15.7A10 10 0 0 1 33 21a6 6 0 0 1-1 12H12Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export default function Home() {
  const places = useRef<HTMLElement>(null);
  const experiences = useRef<HTMLElement>(null);
  const learn = useRef<HTMLElement>(null);
  const memories = useRef<HTMLElement>(null);

  return (
    <>
      <main id="main">
        <section className="hero">
          <Picture image={IMAGES.hero} className="hero-bg" />
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>Find your kind of adventure</h1>
            <p className="hero-sub">Skydive around the world</p>
            <div className="hero-btns">
              <a href="#destinations" className="btn btn-white">
                Destinations
              </a>
              <a href="#learn" className="btn btn-dark">
                Learn
              </a>
            </div>
          </div>
          <a
            className="hero-scroll"
            href="#destinations"
            aria-label="Scroll to destinations"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </a>
        </section>

        <section className="wrap places-block" id="destinations">
          <div className="places-head">
            <h2>Where to next?</h2>
            <RailButtons rail={places} />
          </div>
          <section
            className="places"
            aria-label="Destinations"
            ref={places}
            tabIndex={0}
          >
            {destinations.map((item) => (
              <Destination key={item.name} item={item} />
            ))}
          </section>
        </section>

        <section className="wrap why-block">
          <h2 className="h2" id="whyTitle">
            Why Greedy Adventures
          </h2>
          <ul className="why-grid" aria-labelledby="whyTitle">
            {why.map((item) => (
              <li className={`why-card ${item.className}`} key={item.title}>
                <div className="why-art" aria-hidden>
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap block" id="experiences">
          <div className="block-head">
            <div>
              <p className="label">Experiences</p>
              <h2 className="h2">Pick your first jump</h2>
            </div>
            <RailButtons rail={experiences} />
          </div>
          <section
            className="courses"
            aria-label="Skydiving experiences"
            ref={experiences}
            tabIndex={0}
          >
            {packages.map((item) => (
              <ExperienceCard key={item.id} item={packageCard(item)} />
            ))}
          </section>
        </section>

        <section className="wrap block" id="learn">
          <div className="block-head">
            <div>
              <p className="label">Learn</p>
              <h2 className="h2">Ready to jump on your own?</h2>
            </div>
            <RailButtons rail={learn} />
          </div>
          <section
            className="courses"
            aria-label="Skydiving courses"
            ref={learn}
            tabIndex={0}
          >
            {courses.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </section>
        </section>

        <section className="wrap block" id="memories">
          <div className="block-head">
            <div>
              <p className="label">Memories</p>
              <h2 className="h2">From the plane door</h2>
            </div>
            <RailButtons rail={memories} />
          </div>
          <section
            className="reels"
            aria-label="Reels from jumpers"
            ref={memories}
            tabIndex={0}
          >
            {reels.map((reel) => (
              <ReelCard key={reel.video + reel.poster} reel={reel} />
            ))}
          </section>
        </section>

        <section className="wrap block stories-block">
          <div className="block-head">
            <div>
              <p className="label">From the blog</p>
              <h2 className="h2" id="blogTitle">
                Read before you jump
              </h2>
            </div>
          </div>
          <ul className="stories" aria-labelledby="blogTitle">
            {stories.map((story) => (
              <li className="story" key={story.url}>
                <a className="story-link" href={story.url}>
                  <div className="story-img">
                    <Picture image={story.image} alt={story.image.alt} />
                  </div>
                  <h3>{story.title}</h3>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="finale" id="contact">
          <img
            className="finale-bg"
            src={IMAGES.finale.src}
            alt=""
            aria-hidden
          />
          <div className="wrap finale-cta">
            <h2>
              Nervous?
              <br />
              Good.
              <br />
              Ask away.
            </h2>
            <p>
              The questions first-timers ask most. Anything else, leave your
              number and a real person calls you back.
            </p>
            <OpenChat className="btn btn-dark btn-wa">
              Ask us anything
            </OpenChat>
            <OpenCallback className="finale-callback">
              Or request a call back
            </OpenCallback>
          </div>
        </section>
      </main>
    </>
  );
}
