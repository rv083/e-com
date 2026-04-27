export function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-700 shadow-soft">
        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80"
          alt="Modern home shopping banner"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/75 via-stone-950/45 to-stone-900/10" />
        <div className="absolute inset-0 bg-grid-fade" />
        <div className="relative grid min-h-[460px] items-center px-6 py-16 sm:px-10 lg:min-h-[560px] lg:px-16">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-stone-100 backdrop-blur-sm">
              New arrivals for every corner of home
            </p>
            <h1 className="max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Discover modern essentials designed for everyday living.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-stone-200 sm:text-lg">
              Curated decor, smart finds, and thoughtful home upgrades inspired by
              contemporary marketplaces.
            </p>
            <button
              type="button"
              className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
