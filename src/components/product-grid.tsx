"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { categories, formatLkr, products, type CategoryId, type Product } from "@/data/catalog";
import { PackArt } from "@/components/pack-art";
import { useCart } from "@/components/cart-provider";

const showcase: { id: CategoryId; title: string; titleSi: string; copy: string }[] = [
  { id: "spices", title: "Spices", titleSi: "කුළුබඩු", copy: "Chilli, curry, pepper, turmeric, cinnamon" },
  { id: "flours", title: "Flours", titleSi: "පිටි", copy: "Kurakkan, kithul, corn, and rice" },
  { id: "oils", title: "Oils", titleSi: "තෙල්", copy: "Coconut oil in 750ml and 1 litre" },
];

export function ProductGrid() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      const haystack = `${product.name} ${product.nameSi} ${product.blurb}`.toLowerCase();
      return matchesCategory && (needle.length === 0 || haystack.includes(needle));
    });
  }, [category, query]);

  return (
    <section id="products" className="bg-cream py-14 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-deep">Our products</h2>
          <p className="mt-1 text-ink/70" lang="si">
            අපේ නිෂ්පාදන
          </p>
          <p className="mt-3 text-sm leading-6 text-ink/80">
            Pick a pack size. Prices are in Sri Lankan rupees and update with the size you choose.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {showcase.map((card) => {
            const sample = products.find((product) => product.category === card.id);
            const active = category === card.id;
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(active ? "all" : card.id)}
                className={`rounded-3xl border px-4 py-4 text-left transition ${
                  active ? "border-brand bg-brand text-cream" : "border-line bg-paper hover:border-gold"
                }`}
              >
                <span
                  className="mb-3 block h-2 w-16 rounded-full"
                  style={{ background: sample?.tone ?? "#c99a48" }}
                />
                <span className="block">
                  <span className="block text-lg font-semibold">{card.title}</span>
                  <span className={`mt-0.5 block text-sm ${active ? "text-cream/80" : "text-ink/70"}`} lang="si">
                    {card.titleSi}
                  </span>
                  <span className={`mt-2 block text-sm ${active ? "text-cream/85" : "text-ink/75"}`}>{card.copy}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((entry) => {
              const active = category === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(entry.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium ${
                    active ? "bg-brand text-cream" : "bg-paper text-ink ring-1 ring-line hover:ring-gold"
                  }`}
                >
                  {entry.label}
                  <span className="ml-1 text-xs opacity-70" lang="si">
                    {entry.labelSi}
                  </span>
                </button>
              );
            })}
          </div>
          <label className="block w-full sm:w-72">
            <span className="sr-only">Search products</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search chilli, kurakkan, oil…"
              className="w-full rounded-full border border-line bg-paper px-4 py-2.5 text-sm outline-none ring-gold focus:ring-2"
            />
          </label>
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 rounded-3xl border border-dashed border-line bg-paper px-6 py-10 text-center text-ink/70">
            No products match that search.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 min-[521px]:grid-cols-2 min-[801px]:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useCart();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [added, setAdded] = useState(false);
  const timer = useRef<number | null>(null);
  const size = product.sizes.find((entry) => entry.id === sizeId) ?? product.sizes[0];
  const inOrder = items.some((item) => item.productId === product.id && item.sizeId === size.id);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-sm">
      <div
        className="flex h-52 items-center justify-center"
        style={{ background: `linear-gradient(180deg, ${product.tone}33, #fffdf8)` }}
      >
        <PackArt
          kind={product.kind}
          tone={product.tone}
          accent={product.accent}
          title={product.name}
          subtitle={product.nameSi}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-deep">{product.name}</h3>
        <p className="text-sm text-ink/65" lang="si">
          {product.nameSi}
        </p>
        <p className="mt-2 text-sm leading-6 text-ink/80">{product.blurb}</p>
        <label className="mt-4 block text-xs font-medium text-ink/70">
          Size / <span lang="si">ප්‍රමාණය</span>
          <select
            value={size.id}
            onChange={(event) => setSizeId(event.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-cream px-3 py-2.5 text-sm text-ink"
          >
            {product.sizes.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label} — {formatLkr(option.price)}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-4 text-lg font-semibold text-brand">{formatLkr(size.price)}</p>
        {inOrder ? <p className="text-xs font-medium text-gold">In your order</p> : null}
        <button
          type="button"
          onClick={() => {
            addItem(product.id, size.id);
            setAdded(true);
            if (timer.current) window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setAdded(false), 1100);
          }}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-semibold text-cream hover:bg-deep"
        >
          {added ? "Added" : "Add to Order"}
        </button>
      </div>
    </article>
  );
}
