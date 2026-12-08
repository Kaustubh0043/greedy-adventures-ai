"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";
import {
  packages,
  reels,
  money,
  moneySymbol,
  type Destination,
  type ImageRef,
  type Package,
  type Reel,
} from "@/content/verified/catalog";
import { OpenCallback } from "./callback";

export function Picture({
  image,
  alt,
  className,
}: {
  image: ImageRef;
  alt?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="missing">{alt || image.alt || "Photo unavailable"}</span>
  ) : (
    <img
      src={image.src}
      alt={alt ?? image.alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export function Destination({ item }: { item: Destination }) {
  return (
    <a className="place" href={item.url} aria-label={item.name}>
      <Picture image={item.image} alt={item.image.alt} className="place-img" />
      <div className="place-body">
        <img className="place-flag" src={item.flag} alt="" aria-hidden />
        <h3 className="place-name">{item.name}</h3>
        {item.altitude || item.priceLabel ? (
          <dl className="place-spec">
            {item.altitude && (
              <div>
                <dt>Altitude</dt>
                <dd>{item.altitude}</dd>
              </div>
            )}
            {item.priceLabel && (
              <div>
                <dt>From</dt>
                <dd>{item.priceLabel}</dd>
              </div>
            )}
          </dl>
        ) : (
          <dl className="place-spec" />
        )}
      </div>
    </a>
  );
}

export type ExperienceCardItem = {
  name: string;
  place: string;
  duration: string;
  meta: [string, string];
  priceLabel: string;
  image: ImageRef;
  flag: string;
  source: string;
};

export function ExperienceCard({ item }: { item: ExperienceCardItem }) {
  return (
    <a className="course" href={item.source}>
      <div className="course-img">
        <Picture image={item.image} alt={item.image.alt} />
        <span className="course-tag">{item.duration}</span>
      </div>
      <div className="course-body">
        <h3>{item.name}</h3>
        <div className="course-meta">
          {item.meta.map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>
        <div className="course-foot">
          <p className="course-price">
            From <strong>{item.priceLabel}</strong>
          </p>
          <span className="course-loc">
            <img className="flag" src={item.flag} alt="" aria-hidden />
            <span className="fit">{item.place}</span>
          </span>
        </div>
      </div>
    </a>
  );
}

export function packageCard(p: Package): ExperienceCardItem {
  return {
    name: p.name,
    place: p.place,
    duration: p.duration,
    meta: p.meta,
    priceLabel: moneySymbol(p),
    image: p.image,
    flag: p.flag,
    source: p.source,
  };
}

export function ReelCard({ reel }: { reel: Reel }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const node = video.current;
    if (!node || failed) return;
    if (playing) {
      node.pause();
      setPlaying(false);
      return;
    }
    if (!node.getAttribute("src")) node.setAttribute("src", reel.video);
    try {
      await node.play();
      setPlaying(true);
    } catch {
      setFailed(true);
    }
  }

  return (
    <figure
      className={`reel-card ${playing ? "" : "paused"}`}
      onClick={toggle}
      role="button"
      tabIndex={0}
      aria-label={`${reel.title} in ${reel.country}: ${reel.caption}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          void toggle();
        }
      }}
    >
      <video
        ref={video}
        aria-hidden
        loop
        muted
        playsInline
        preload="none"
        poster={reel.poster}
      />
      <span className="reel-loc">
        <img src={reel.flag} alt="" aria-hidden />
        {reel.country}
      </span>
      <figcaption>
        <strong>{reel.title}</strong>
        <span>{reel.caption}</span>
      </figcaption>
      {failed && <span className="reel-fallback">Video unavailable</span>}
    </figure>
  );
}

export function ReelRail() {
  const rail = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    rail.current?.scrollBy({
      left: direction * rail.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  }
  return (
    <>
      <div className="reel-nav">
        <button
          type="button"
          className="round-btn"
          aria-label="Previous: Reels from jumpers"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          className="round-btn"
          aria-label="More: Reels from jumpers"
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
      </div>
      <section
        className="reels"
        aria-label="Reels from jumpers"
        ref={rail}
        tabIndex={0}
      >
        {reels.map((reel) => (
          <ReelCard key={reel.video + reel.poster} reel={reel} />
        ))}
      </section>
    </>
  );
}

export function Jump({
  p,
  choose,
}: {
  p: Package;
  choose?: (p: Package) => void;
}) {
  return (
    <article className="chat-package">
      <Picture image={p.image} alt={p.image.alt || p.name} />
      <div className="chat-package-body">
        <span className="chat-tag">{p.duration}</span>
        <h3>{p.name}</h3>
        <p className="chat-place">
          {p.place} · {p.tier}
        </p>
        <p>{p.includes}</p>
        <div className="chat-package-foot">
          <strong>{moneySymbol(p)}</strong>
          {choose ? (
            <button type="button" onClick={() => choose(p)}>
              Plan this jump
            </button>
          ) : (
            <a href={p.source}>Official page ↗</a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Compare({ items }: { items: Package[] }) {
  return (
    <div className="compare">
      <table>
        <caption>Package comparison</caption>
        <tbody>
          {items.map((p) => (
            <tr key={p.id}>
              <th>
                {p.place} · {p.tier}
              </th>
              <td>
                <strong>{money(p)}</strong>
                <br />
                {p.duration}
                <br />
                {p.includes}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Gallery() {
  return (
    <div className="gallery-grid">
      {packages.map((p) => (
        <a key={p.id} href={p.image.src}>
          <Picture image={p.image} alt={p.name} />
        </a>
      ))}
    </div>
  );
}

export function Film() {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const reel = reels[index];
  const next = () => setIndex((i) => (i + 1) % reels.length);
  const prev = () => setIndex((i) => (i - 1 + reels.length) % reels.length);
  if (failed)
    return (
      <a className="human" href={reel.video}>
        Open the official tandem film ↗
      </a>
    );
  return (
    <section className="film">
      <div className="film-video">
        <video
          key={reel.video}
          onError={() => setFailed(true)}
          controls
          playsInline
          preload="metadata"
          poster={reel.poster}
          src={reel.video}
          aria-label={`${reel.title} in ${reel.country}: ${reel.caption}`}
        />
        <span className="reel-loc">
          <img src={reel.flag} alt="" aria-hidden />
          {reel.country}
        </span>
      </div>
      <div className="film-copy">
        <div>
          <strong>{reel.title}</strong>
          <span>{reel.caption}</span>
        </div>
        <div className="reel-nav">
          <button
            type="button"
            className="round-btn"
            aria-label="Previous film"
            onClick={prev}
          >
            <ChevronLeft />
          </button>
          <span className="film-count">
            {index + 1} / {reels.length}
          </span>
          <button
            type="button"
            className="round-btn"
            aria-label="Next film"
            onClick={next}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Human() {
  return (
    <OpenCallback className="human">
      Ask a person to call you back <ArrowUpRight size={15} />
    </OpenCallback>
  );
}

export function PlayIcon() {
  return <Play aria-hidden />;
}
