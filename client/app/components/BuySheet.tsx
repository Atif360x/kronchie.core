"use client";

import { useEffect, useRef, useState } from "react";
import type { Product } from "./Product";

export default function BuySheet({ product, onClose }: { product: Product; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const images = product.image;

  // Distance the carousel can actually scroll
  const range = () => (track.current ? track.current.scrollWidth - track.current.clientWidth : 0);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      aria-label={`Buy ${product.name}`}
      className="sheet mx-auto mb-0 mt-auto w-full max-w-md overflow-hidden rounded-t-3xl bg-white/75 backdrop-blur-xs p-0 text-slate-900 backdrop:bg-black/50"
    >

      <div className="flex min-h-[70dvh] max-h-[85dvh] flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold">{product.name}</h2>
            </div>
            <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="h-10 w-10 shrink-0 text-3xl leading-none">×</button>
          </div>

          <div className="relative mt-4">
            <div
              ref={track}
              onScroll={(e) => range() > 0 && setSlide(Math.round((e.currentTarget.scrollLeft / range()) * (images.length - 1)))}
              className="flex snap-x gap-4 overflow-x-auto [scrollbar-width:none]"
            >
              {images.map((src, i) => (
                <img key={`${src}-${i}`} src={src} alt={`${product.name}, view ${i + 1}`} className="aspect-square w-[58%] shrink-0 snap-start rounded-2xl bg-slate-50 object-contain" />
              ))}
            </div>
          </div>

          {images.length > 1 && (
            <div className="mt-2 flex justify-center">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to image ${i + 1}`}
                  onClick={() => {
                    setSlide(i);
                    track.current?.scrollTo({ left: (range() * i) / (images.length - 1), behavior: "smooth" });
                  }}
                  className="p-1"
                >
                  <span className={`block h-1.5 rounded-full ${i === slide ? "w-5 bg-[#56703C]" : "w-1.5 bg-slate-300"}`} />
                </button>
              ))}
            </div>
          )}

          <div className="mt-4 rounded-2xl border border-slate-200 p-3 shadow-sm">
            <span className="text-2xl font-bold">₹{product.price.toLocaleString("en-IN")}</span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">{product.description}</p>
        </div>

        <div className="border-t border-slate-200 px-5 pt-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
          <button type="button" onClick={() => setAdded(true)} className="w-full rounded-2xl border-3 border-[#56703C] text-[#56703C] py-4 text-lg font-bold uppercase mb-2">
            Buy Now
          </button>

          <button type="button" onClick={() => setAdded(true)} className="w-full rounded-2xl bg-[#56703C] py-4 text-lg font-bold uppercase text-white hover:bg-[#47602F]">
            Add to cart
          </button>
        </div>
      </div>
    </dialog>
  );
}