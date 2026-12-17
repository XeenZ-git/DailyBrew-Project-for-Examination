"use client";

import { useState } from "react";
import { useBasket } from "./BasketProvider";

const links = [
  { href: "#story", label: "Our story" },
  { href: "#menu", label: "Menu" },
  { href: "#offers", label: "Offers" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contacts", label: "Contacts" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openBasket } = useBasket();

  return (
    <header className="sticky top-0 z-30 border-b border-espresso/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-6">
        <a href="#top" className="font-display text-2xl font-bold tracking-tight text-espresso">
          Daily<span className="text-caramel">Brew</span>
        </a>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="nav-link rounded-full px-3 py-2 text-sm font-medium text-espresso hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openBasket}
            className="relative flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream transition hover:bg-roast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            aria-label={`Open basket, ${count} items`}
          >
            <span aria-hidden="true">🛒</span>
            <span>Basket</span>
            <span
              className="grid h-6 min-w-6 place-items-center rounded-full bg-caramel px-1.5 text-xs font-bold text-espresso"
              aria-hidden="true"
            >
              {count}
            </span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-espresso/20 text-espresso hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span aria-hidden="true" className="text-xl leading-none">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile navigation" className="border-t border-espresso/10 bg-cream md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-espresso hover:bg-latte focus-visible:outline-2 focus-visible:outline-terracotta"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
