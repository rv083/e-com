import { promoBanners } from "../data/store";

export function PromoBannerSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {promoBanners.map((banner) => (
          <article
            key={banner.id}
            className="group relative overflow-hidden rounded-[2rem] shadow-soft"
          >
            <img
              src={banner.image}
              alt={banner.title}
              className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/45 to-stone-900/10" />
            <div className="absolute inset-0 flex items-end p-8">
              <div className="max-w-sm">
                <h3 className="text-3xl font-semibold text-white">
                  {banner.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-stone-200">
                  {banner.subtitle}
                </p>
                <button
                  type="button"
                  className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-700 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-50"
                >
                  {banner.buttonText}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
