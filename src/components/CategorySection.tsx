import { categories } from "../data/store";
import { CategoryCard } from "./CategoryCard";

export function CategorySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">
            Shop by category
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">
            Curated collections for every mood
          </h2>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
