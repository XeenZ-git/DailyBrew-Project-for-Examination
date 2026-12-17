"use client";

import { useMemo, useState } from "react";
import { categories, menuItems, type Category, type MenuItem } from "@/lib/menu";
import MenuCard from "./MenuCard";
import IngredientsDialog from "./IngredientsDialog";
import { useBasket } from "./BasketProvider";

type Sort = "default" | "price-asc" | "price-desc";

export default function MenuSection() {
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("default");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const { addItem } = useBasket();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = menuItems.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (q === "" || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)),
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [category, query, sort]);

  function resetFilters() {
    setCategory("all");
    setQuery("");
    setSort("default");
  }

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 id="menu-title" className="font-display text-3xl font-bold text-espresso md:text-4xl">
          Our menu
        </h2>
        <p className="mt-2 max-w-prose text-roast">
          Choose a category, search by name or sort by price. Open &quot;Ingredients&quot; to see what is
          inside each item.
        </p>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div role="group" aria-label="Menu categories" className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                aria-pressed={category === c.id}
                className="rounded-full border border-espresso/30 px-4 py-2 text-sm font-semibold text-espresso transition hover:bg-latte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta aria-pressed:border-espresso aria-pressed:bg-espresso aria-pressed:text-cream"
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-col gap-1">
              <label htmlFor="menu-search" className="text-sm font-medium text-espresso">
                Search
              </label>
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. latte"
                className="w-full rounded-xl border border-espresso/30 bg-cream px-3 py-2 text-espresso placeholder:text-roast/70 focus-visible:outline-2 focus-visible:outline-terracotta sm:w-56"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="menu-sort" className="text-sm font-medium text-espresso">
                Sort by
              </label>
              <select
                id="menu-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="rounded-xl border border-espresso/30 bg-cream px-3 py-2 text-espresso focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm text-roast" role="status" aria-live="polite">
          Showing {visible.length} of {menuItems.length} items
        </p>

        {visible.length > 0 ? (
          <div className="menu-grid mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={addItem} onShowIngredients={setSelected} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-espresso/30 bg-cream p-8 text-center">
            <p className="font-display text-xl font-bold text-espresso">Nothing found</p>
            <p className="mt-1 text-roast">Try another word or choose a different category.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-espresso px-5 py-2 font-semibold text-cream hover:bg-roast focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      <IngredientsDialog item={selected} onClose={() => setSelected(null)} onAdd={addItem} />
    </section>
  );
}
