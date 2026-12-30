
"use client";

import { useEffect, useState } from "react";

type Product = Record<string, unknown>;

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        setProducts(list.filter((item): item is Product => typeof item === "object" && item !== null));
      })
      .catch(() => setError("Could not load products. Check that the API is running."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <section className=" border border-red-500 grid grid-cols-2 gap-4">
        <div className="w-[36vw]">
          {products.map((product, index) => (
            <div key={index}>
              {product.image.map((img) => (
              <img src={img} alt={product.name} key={img} />
              ))}
              <div>{product.name}</div>
              <div>{product.description}</div>
              <div>${product.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
        </section>
      )}
    </main>
  );
} 
