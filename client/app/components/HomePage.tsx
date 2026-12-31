"use client";

import { useEffect, useState } from "react";
import BuySheet from "./BuySheet";
import ProductCard from "./ProductCard";
import { toProduct, type Product } from "./Product";

const grid = "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const visible = products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    fetch("http://localhost:3001/api/")
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((result: unknown) => {
        const payload = result as { products?: unknown; data?: unknown };
        const list = Array.isArray(result)
          ? result
          : Array.isArray(payload?.products)
            ? payload.products
            : Array.isArray(payload?.data)
              ? payload.data
              : [];
        setProducts(
          list
            .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null)
            .map(toProduct),
        );
      })
      .catch(() => setError("Could not load products. Check that the API is running."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-slate-900 sm:px-8 sm:py-12">
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          html { scroll-behavior: smooth; }
          .sheet[open] { animation: up .25s ease-out; }
        }
        @keyframes up { from { transform: translateY(100%); } }
      `}</style>
      <div className="mx-auto max-w-7xl">
        <header className="rounded-3xl bg-[#FCE4E8] px-6 py-12 text-slate-900 sm:px-12 sm:py-20">
          <h1 className="max-w-2xl text-4xl font-serif font-bold text-[#47602F] sm:text-6xl">Handmade crochet, made with love</h1>
          <p className="mt-4 max-w-md text-slate-900">Soft, cosy pieces crocheted by hand, one stitch at a time.</p>
          <a href="#products" className="mt-8 inline-block rounded-full bg-[#56703C] px-8 py-3 font-bold text-white hover:bg-[#47602F]">Shop the collection</a>
        </header>

        <div id="products" className="mb-6 mt-10 flex scroll-mt-24 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-serif text-2xl font-bold text-[#47602F]">Our creations</h2>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crochet pieces"
            aria-label="Search crochet pieces"
            className="w-full rounded-full border border-slate-200 bg-white px-5 py-3 sm:w-72"
          />
        </div>

        {loading ? (
          <div className={grid} role="status" aria-label="Loading products">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="aspect-[4/5] rounded-2xl bg-slate-100 motion-safe:animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-800">{error}</p>
        ) : products.length === 0 ? (
          <p className="text-slate-600">No products yet. Add one through your API and refresh.</p>
        ) : (
          <section className={grid}>
            {visible.map((product, index) => (
              <ProductCard key={`${product.name}-${index}`} product={product} onBuy={() => setSelected(product)} />
            ))}
            {visible.length === 0 && <p className="col-span-full text-slate-600">No matches. Try a different name.</p>}
          </section>
        )}
      </div>
      {selected && <BuySheet product={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}