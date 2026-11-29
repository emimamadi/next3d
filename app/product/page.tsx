"use client";

import { useMemo, useState } from "react";
import { products, type CartItem, type ProductCategory } from "./products";

type SortOption = "featured" | "price-low" | "price-high" | "name";
const categories: Array<"All" | ProductCategory> = ["All", "Seating", "Lighting", "Objects"];

function ProductObject({ shape, color, accent }: { shape: "orb" | "chair" | "lamp"; color: string; accent: string }) {
  return (
    <div className="product-object-stage" aria-hidden="true">
      {shape === "orb" && (
        <div className="product-orb" style={{ background: `radial-gradient(circle at 32% 24%, #fdf9ed 0, ${color} 24%, ${accent} 68%, #2e332d 130%)` }} />
      )}
      {shape === "lamp" && (
        <div className="product-lamp" style={{ ["--lamp-color" as string]: color, ["--lamp-accent" as string]: accent }}>
          <span className="lamp-shade" />
          <span className="lamp-neck" />
          <span className="lamp-base" />
        </div>
      )}
      {shape === "chair" && (
        <div className="product-chair" style={{ ["--chair-color" as string]: color, ["--chair-accent" as string]: accent }}>
          <span className="chair-back" />
          <span className="chair-seat" />
          <span className="chair-leg chair-leg-left" />
          <span className="chair-leg chair-leg-right" />
        </div>
      )}
      <span className="product-shadow" />
    </div>
  );
}

export default function ProductCollectionPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"All" | ProductCategory>("All");
  const [sort, setSort] = useState<SortOption>("featured");
  const [addedId, setAddedId] = useState<number | null>(null);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const filtered = products.filter((product) =>
      (category === "All" || product.category === category) &&
      (!query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query))
    );

    return [...filtered].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return a.id - b.id;
    });
  }, [category, search, sort]);

  function addToCart(productId: number) {
    const saved = JSON.parse(localStorage.getItem("noma-cart") || "[]") as CartItem[];
    const existing = saved.find((item) => item.productId === productId);
    const next = existing
      ? saved.map((item) => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item)
      : [...saved, { productId, quantity: 1 }];
    localStorage.setItem("noma-cart", JSON.stringify(next));
    setAddedId(productId);
    window.setTimeout(() => setAddedId(null), 1400);
  }

  return (
    <>
      <section className="mx-auto max-w-[1380px] px-6 pb-10 pt-8 md:px-10 md:pt-14">
        <div className="mb-10 grid items-end gap-8 md:grid-cols-[1fr_420px]">
          <div>
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#767b6e]">The 2026 collection</p>
            <h1 className="m-0 max-w-4xl text-[clamp(52px,8vw,112px)] font-medium leading-[0.86] tracking-[-0.07em] text-[#171a15]">
              Objects for <em className="font-serif font-normal text-[#687950]">everyday</em> rituals.
            </h1>
          </div>
          <p className="mb-2 max-w-md text-sm leading-7 text-[#65695f] md:justify-self-end">
            Soft geometry, tactile finishes, and quiet color. Furniture and objects made to live with you.
          </p>
        </div>

        <div className="flex flex-col gap-3 border-y border-black/10 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto" aria-label="Filter products">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs transition ${category === item ? "bg-[#171a15] text-white" : "border border-black/10 text-[#65695f] hover:border-black/30"}`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <label className="relative flex-1 md:w-64">
              <span className="sr-only">Search products</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search collection"
                className="h-10 w-full rounded-full border border-black/10 bg-white/45 pl-10 pr-4 text-xs outline-none placeholder:text-[#9a9d93] focus:border-[#687950]"
              />
              <svg aria-hidden="true" viewBox="0 0 20 20" className="absolute left-3.5 top-3 size-4 text-[#777c70]" fill="none">
                <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" />
                <path d="m12.5 12.5 4 4" stroke="currentColor" />
              </svg>
            </label>
            <label>
              <span className="sr-only">Sort products</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="h-10 rounded-full border border-black/10 bg-white/45 px-3 text-xs outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] grid-cols-1 gap-x-5 gap-y-10 px-6 pb-24 sm:grid-cols-2 md:px-10 lg:grid-cols-3" aria-label="Product collection">
        {visibleProducts.map((product, index) => (
          <article key={product.id} className="product-card group" style={{ animationDelay: `${index * 70}ms` }}>
            <div className="relative aspect-[4/4.35] overflow-hidden rounded-[28px]" style={{ background: `linear-gradient(145deg, ${product.color}66, #eceadf 78%)` }}>
              <span className="absolute left-5 top-5 z-10 rounded-full border border-black/10 bg-white/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#606557]">
                {product.category}
              </span>
              <ProductObject shape={product.shape} color={product.color} accent={product.accent} />
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                className="absolute bottom-4 right-4 z-20 grid size-12 cursor-pointer place-items-center rounded-full bg-[#171a15] text-white shadow-lg transition-transform hover:scale-105"
                aria-label={`Add ${product.name} to cart`}
              >
                {addedId === product.id ? "✓" : "+"}
              </button>
            </div>
            <div className="flex items-start justify-between px-1 pt-4">
              <div>
                <h2 className="m-0 text-base font-semibold text-[#252820]">{product.name}</h2>
                <p className="mt-1 max-w-[280px] text-xs leading-5 text-[#777b70]">{product.description}</p>
              </div>
              <p className="m-0 pl-3 text-sm font-semibold text-[#252820]">${product.price.toLocaleString()}</p>
            </div>
          </article>
        ))}
        {visibleProducts.length === 0 && (
          <div className="col-span-full py-24 text-center">
            <p className="text-lg font-semibold text-[#252820]">No objects found</p>
            <button type="button" onClick={() => { setSearch(""); setCategory("All"); }} className="mt-3 text-xs underline underline-offset-4">
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
