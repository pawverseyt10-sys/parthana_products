"use client";

import { useState } from "react";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/data/catalog";
import { useCart } from "@/components/cart-provider";

const links = [
  { href: "#products", label: "Products", labelSi: "නිෂ්පාදන" },
  { href: "#benefits", label: "Benefits", labelSi: "වාසි" },
  { href: "#contact", label: "Contact", labelSi: "සම්බන්ධ වන්න" },
];

export function SiteHeader() {
  const { count, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  function openCart() {
    setMenuOpen(false);
    setOpen(true);
  }

  return (
    <header id="top" className="sticky top-0 z-40">
      <div className="bg-deep text-cream">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
          <p className="min-w-0 truncate">
            Freshly packed in Sri Lanka
            <span className="hidden md:inline"> · ශ්‍රී ලංකාවේ අසුරන ලද</span>
          </p>
          <a className="shrink-0 font-semibold text-gold" href={`tel:+${WHATSAPP_NUMBER}`}>
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
      <div className="border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand text-gold">
              <LeafIcon />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-semibold leading-tight text-deep">
                Parthana Products
              </span>
              <span className="hidden truncate text-xs text-ink/70 sm:block">Natural Sri Lankan Goodness</span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-6 md:flex" aria-label="Primary">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-ink hover:text-brand">
                {link.label}
                <span className="mt-0.5 block text-[11px] font-normal text-ink/60" lang="si">
                  {link.labelSi}
                </span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Order, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative ml-auto inline-flex items-center gap-2 rounded-full bg-brand px-3 py-2.5 text-sm font-semibold text-cream hover:bg-deep sm:px-4 md:ml-0"
          >
            <BagIcon />
            <span className="hidden sm:inline">Order</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1.5 text-xs font-bold text-deep">
              {count > 99 ? "99+" : count}
            </span>
          </button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <MenuIcon open={menuOpen} />
          </button>
        </div>
        {menuOpen ? (
          <nav id="mobile-nav" className="border-t border-line px-4 py-3 md:hidden" aria-label="Mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="flex items-baseline justify-between border-b border-line/80 py-3 text-sm font-medium last:border-b-0"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <span lang="si" className="text-xs text-ink/60">
                  {link.labelSi}
                </span>
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}

function LeafIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 18c6-.6 12-7 13.5-14C12 5.2 6.5 11 5 18Z" fill="currentColor" />
      <path d="M6 18c2-4 4.2-7 8-9" stroke="#173725" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 8h12l-1 12H7L6 8Z" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 8V7a3 3 0 0 1 6 0v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </svg>
  );
}
