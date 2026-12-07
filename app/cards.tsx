"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  destinations,
  packages,
  photo,
  video,
  poster,
  money,
  contact,
  type Package,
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
export function Destination({ item }: { item: (typeof destinations)[number] }) {
  return (
    <a className="tile" href={item.url}>
      <Picture image={item.image} />
      <h3>
        {item.name} <ArrowUpRight />
      </h3>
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
    <article className="jump">
      <Picture image={p.image} alt={p.image.alt || p.name} />
      <small>
        {p.place} · {p.duration}
      </small>
      <h3>{p.name}</h3>
      <p>{[p.tier, p.altitude].filter(Boolean).join(" · ")}</p>
      <p>{p.includes}</p>
      <strong>{money(p)} / person</strong>
      <div>
        {choose ? (
          <button onClick={() => choose(p)}>Plan this jump ↗</button>
        ) : (
          <a href={p.source}>Explore package ↗</a>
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
  const [failed, setFailed] = useState(false);
  return failed ? (
    <a className="human" href={video}>
      Open the official tandem film ↗
    </a>
  ) : (
    <video
      onError={() => setFailed(true)}
      controls
      playsInline
      preload="none"
      poster={poster}
      src={video}
      aria-label="Thailand tandem skydive"
    >
      <a href={video}>Open the official film</a>
    </video>
  );
}
export function Human() {
  return (
    <a className="human" href={contact}>
      Request a callback from Greedy Adventures <ArrowUpRight size={16} />
    </a>
  );
}
