export function NewsletterSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-white px-6 py-12 text-center shadow-soft ring-1 ring-stone-200/80 sm:px-10">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-600">
          Stay inspired
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900">
          Subscribe to our newsletter
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-stone-600">
          Get product drops, styling ideas, and member-only offers delivered to
          your inbox.
        </p>
        <form className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="h-12 flex-1 rounded-full border border-stone-200 bg-stone-50 px-5 text-sm text-stone-700 outline-none transition duration-300 placeholder:text-stone-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-stone-900 px-6 text-sm font-semibold text-white transition duration-300 hover:bg-brand-700"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
