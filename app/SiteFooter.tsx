"use client";
import Link from "next/link";
import { OpenCallback } from "./callback";
import { IMAGES, destinations } from "@/content/verified/catalog";

export default function SiteFooter() {
  return (
    <footer className="wrap footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand-dark" aria-label="Greedy Adventures home">
            <img
              className="logo-invert"
              src={IMAGES.logo.src}
              alt="Greedy Adventures"
              width={87}
              height={40}
            />
          </Link>
        </div>
        <div>
          <h4>Destinations</h4>
          {destinations.map((item) => (
            <a key={item.name} href={item.url}>
              {item.name}
            </a>
          ))}
        </div>
        <div>
          <h4>Company</h4>
          <Link href="/#memories">Memories</Link>
          <OpenCallback>Contact us</OpenCallback>
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/cancellations">Cancellations</Link>
          <Link href="/bookings">My bookings</Link>
          <Link href="/account">My account</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Greedy Adventures</span>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <span>By Greedy Adventures</span>
      </div>
      <p className="demo-disclaimer">
        Independent assignment build — not the live Greedy Adventures service.
      </p>
    </footer>
  );
}
