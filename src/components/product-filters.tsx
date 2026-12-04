"use client";

import { useMemo, useState, type ReactNode } from "react";

type Item = { slug: string; categories: string[]; platforms: string[] };

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {["All", ...options].map((opt) => (
          <label key={opt} className="cursor-pointer">
            <input
              type="radio"
              name={label}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-fg-muted peer-checked:border-brand-800 peer-checked:bg-brand-800 peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-400 dark:peer-checked:border-brand-300 dark:peer-checked:bg-brand-300 dark:peer-checked:text-brand-950">
              {opt}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Filters a server-rendered list of product cards. Cards are passed in by
 * slug so the cards themselves stay server components (no extra JS).
 */
export function ProductFilters({ items, cards }: { items: Item[]; cards: Record<string, ReactNode> }) {
  const categories = useMemo(() => [...new Set(items.flatMap((i) => i.categories))].sort(), [items]);
  const platforms = useMemo(() => [...new Set(items.flatMap((i) => i.platforms))].sort(), [items]);
  const [category, setCategory] = useState("All");
  const [platform, setPlatform] = useState("All");

  const visible = items.filter(
    (i) =>
      (category === "All" || i.categories.includes(category)) &&
      (platform === "All" || i.platforms.includes(platform)),
  );

  return (
    <div>
      <div className="mb-8 grid gap-6 rounded-2xl border border-line bg-bg-subtle p-5 sm:grid-cols-2">
        <Chips label="Category" options={categories} value={category} onChange={setCategory} />
        <Chips label="Platform" options={platforms} value={platform} onChange={setPlatform} />
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "product" : "products"} shown
      </p>
      {visible.length > 0 ? (
        <ul className={`grid gap-6 ${items.length > 1 ? "md:grid-cols-2" : ""} ${items.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {visible.map((i) => (
            <li key={i.slug} className="flex">
              {cards[i.slug]}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-line p-10 text-center text-fg-muted">
          No products match these filters yet.
        </p>
      )}
    </div>
  );
}
