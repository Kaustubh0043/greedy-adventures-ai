"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  destinations,
  packages,
  photo,
  video,
  poster,
  money,
  contact,
  reels,
  type Destination,
  type Package,
  type Reel,
} from "@/content/verified/catalog";
export function Picture({
  image,
  alt,
}: {
  image: ReturnType<typeof photo>;
  alt?: string;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="missing">{alt || image.alt || "Photo unavailable"}</span>
  ) : (
    <img
      src={image.src}
      alt={alt ?? image.alt}
      onError={() => setFailed(true)}
    />
  );
}
export function Destination({ item }: { item: Destination }) {
  return (
    <a className="place-card" href={item.url} aria-label={item.name}>
      <Picture image={item.image} alt={item.alt} />
      {item.flag && (
        <img className="flag" src={item.flag} alt="" aria-hidden />
      )}
      <div className="content">
        <h3 className="name">{item.name}</h3>
        <div className="meta">
          {item.altitude && item.altitude + " ft  "}
          {item.price && item.priceLabel}
        </div>
      </div>
      <button className="overlay-btn" aria-hidden />
    </a>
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
    <article className="jump-card">
      <div style={{ position: "relative" }}>
        <Picture image={p.image} alt={p.image.alt || p.name} />
        <span className="badge">{p.duration}</span>
      </div>
      <div className="body">
        <div className="place">{p.place}</div>
        <h3>{p.name}</h3>
        {p.tier && <p>{p.tier}</p>}
        <p>{p.includes}</p>
        <div className="price">{money(p)} / person</div>
      </div>
      <div className="cta">
        {choose ? (
          <button onClick={() => choose(p)}>Plan this jump ↗</button>
        ) : (
          <a href={p.source}>Explore package ↗</a>
        )}
      </div>
    </article>
  );
}
type CourseItem = {
  id: string;
  name: string;
  days: string;
  detail: string;
  price: string;
  image: ReturnType<typeof photo>;
  source: string;
};
export function Course({
  c,
  choose,
}: {
  c: CourseItem;
  choose?: (c: CourseItem) => void;
}) {
  return (
    <article className="course-card">
      <Picture image={c.image} alt={c.name} />
      <div className="body">
        <div className="days">{c.days}</div>
        <h3>{c.name}</h3>
        <p>{c.detail}</p>
        <div className="price">{c.price} / person</div>
      </div>
      <div className="cta">
        {choose ? (
          <button onClick={() => choose(c)}>Plan this course ↗</button>
        ) : (
          <a href={c.source}>Explore course ↗</a>
        )}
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
                {money(p)}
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
    <div className="grid">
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
  if (failed) {
    return (
      <a className="human" href={video}>
        Open the official tandem film ↗
      </a>
    );
  }
  return (
    <section className="memories-wrap">
      <div className="reel">
        <video
          onError={() => setFailed(true)}
          controls
          playsInline
          preload="none"
          poster={reel.poster}
          src={video}
          aria-label={reel.caption}
        >
          <a href={video}>Open the official film</a>
        </video>
        {reel.badge && <span className="badge">{reel.badge}</span>}
        <div className="caption">
          <h3>{reel.title}</h3>
          <p>{reel.caption}</p>
        </div>
      </div>
      <div className="reel-nav">
        <button onClick={prev} aria-label="Previous">‹</button>
        <div className="dots">
          {reels.map((_, i) => (
            <button
              key={i}
              className={i === index ? "dot active" : "dot"}
              onClick={() => setIndex(i)}
              aria-label={`Reel ${i + 1}`}
            />
          ))}
        </div>
        <button onClick={next} aria-label="Next">›</button>
      </div>
    </section>
  );
}
export function Human() {
  return (
    <a className="human" href={contact}>
      Request a callback from Greedy Adventures <ArrowUpRight size={16} />
    </a>
  );
}
