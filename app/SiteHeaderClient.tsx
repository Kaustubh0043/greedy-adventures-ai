"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { OpenCallback } from "./callback";
import { IMAGES } from "@/content/verified/catalog";

type User = { name: string; email: string } | null;

const primary = [
  { label: "Destinations", href: "/#destinations" },
  { label: "Learn", href: "/#learn" },
  { label: "Blog", href: "https://greedyadventures.com/blog" },
];

export default function SiteHeaderClient({ user }: { user: User }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const [menu, setMenu] = useState(false);
  const [account, setAccount] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!account) return;
    const outside = (event: MouseEvent) => {
      if (!accountRef.current?.contains(event.target as Node))
        setAccount(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setAccount(false);
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [account]);

  const initial = user?.name.slice(0, 1).toUpperCase() || "A";
  const closeMenus = () => {
    setMenu(false);
    setAccount(false);
  };

  return (
    <header className={`nav ${home ? "nav-overlay" : "nav-light"}`}>
      <Link className="brand" href="/" aria-label="Greedy Adventures home">
        <img
          src={IMAGES.logo.src}
          alt="Greedy Adventures"
          width={78}
          height={36}
          className={home ? "logo-invert" : undefined}
        />
      </Link>

      <nav className="nav-links" aria-label="Primary">
        {primary.map((item) =>
          item.href.startsWith("/") ? (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenus}
            >
              {item.label}
            </Link>
          ) : (
            <a key={item.label} href={item.href} onClick={closeMenus}>
              {item.label}
            </a>
          ),
        )}
      </nav>

      <div className="nav-end">
        {user ? (
          <div className="acct" ref={accountRef}>
            <button
              type="button"
              className="acct-btn"
              aria-expanded={account}
              aria-controls="account-menu"
              onClick={() => setAccount((value) => !value)}
            >
              <span className="acct-av" aria-hidden>
                {initial}
              </span>
              <ChevronDown aria-hidden />
            </button>
            <div className="acct-menu" id="account-menu" hidden={!account}>
              <div className="acct-who">
                <span className="acct-av" aria-hidden>
                  {initial}
                </span>
                <p>
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </p>
              </div>
              <Link href="/bookings" onClick={closeMenus}>
                My bookings
              </Link>
              <Link href="/account" onClick={closeMenus}>
                My account
              </Link>
              <OpenCallback>Contact us</OpenCallback>
              <form action="/auth/signout" method="post">
                <button data-signout>Sign out</button>
              </form>
            </div>
          </div>
        ) : (
          <Link className="btn btn-white btn-nav" href="/sign-in">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6" />
            </svg>
            Sign in
          </Link>
        )}

        <div className="acct nav-menu">
          <button
            type="button"
            className="acct-btn nav-menu-btn"
            aria-label={menu ? "Close menu" : "Menu"}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((value) => !value)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <div className="acct-menu" id="mobile-menu" hidden={!menu}>
            {primary.map((item) =>
              item.href.startsWith("/") ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenus}
                >
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href} onClick={closeMenus}>
                  {item.label}
                </a>
              ),
            )}
            <OpenCallback>Contact us</OpenCallback>
            {user ? (
              <>
                <Link href="/bookings" onClick={closeMenus}>
                  My bookings
                </Link>
                <Link href="/account" onClick={closeMenus}>
                  My account
                </Link>
                <form action="/auth/signout" method="post">
                  <button data-signout>Sign out</button>
                </form>
              </>
            ) : (
              <Link href="/sign-in">Sign in</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
