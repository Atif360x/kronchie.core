"use client";

import { useState } from "react";
import type { Product } from "./Product";

export default function ProductCard({ product, onBuy }: { product: Product; onBuy: () => void }) {
  const [active, setActive] = useState(0);

  return (
    <article className="flex flex-col rounded-3xl border border-slate-200 bg-white p-3">
      <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-50">
        {product.image.length > 0 ? (
          <img
            src={product.image[active]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-4"
          />
        ) : (
          <div className="grid h-full place-items-center text-sm text-slate-600">No image</div>
        )}
      </div>

      {product.image.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {product.image.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1} of ${product.name}`}
              aria-pressed={i === active}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white ring-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#56703C] ${
                i === active ? "ring-[#56703C]" : "ring-transparent"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 flex items-start justify-between gap-3">
        <h2 className="font-semibold leading-snug">{product.name}</h2>
        <p className="font-bold tabular-nums text-[#56703C]">₹{product.price.toLocaleString("en-IN")}</p>
      </div>
      <p className="mb-4 mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">{product.description}</p>
      <button type="button" onClick={onBuy} className="mt-auto w-full rounded-full bg-[#56703C] py-3 font-semibold text-white hover:bg-[#47602F]">
        Buy now
      </button>
    </article>
  );
}