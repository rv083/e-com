import type { Product } from "../types";
import { ProductCard } from "./ProductCard";

type ProductSectionProps = {
  title: string;
  eyebrow: string;
  products: Product[];
};

export function ProductSection({
  title,
  eyebrow,
  products,
}: ProductSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">
            {title}
          </h2>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
