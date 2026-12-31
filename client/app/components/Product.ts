export type Product = {
  name: string;
  image: string[];
  description: string;
  price: number;
};

// Cleans up whatever the API sends so the UI never crashes on missing fields
export function toProduct(item: Record<string, unknown>): Product {
  const images = Array.isArray(item.image) ? item.image : [item.image];
  return {
    name: String(item.name ?? "Untitled product"),
    image: images.filter((src): src is string => typeof src === "string" && src !== ""),
    description: String(item.description ?? ""),
    price: Number(item.price) || 0,
  };
}