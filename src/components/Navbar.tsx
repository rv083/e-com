import type { ReactNode } from "react";
import { Heart, Search, ShoppingCart, User } from "lucide-react";

const menuItems = ["Home", "Kitchen", "Decor", "Electronics", "Books"];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/95 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-4 lg:min-w-[180px]">
              <a
                href="#"
                className="text-2xl font-semibold tracking-tight text-brand-700"
              >
                YourBrand
              </a>
              <div className="flex items-center gap-3 lg:hidden">
                <IconButton icon={<User className="h-5 w-5" />} label="Account" />
                <IconButton icon={<Heart className="h-5 w-5" />} label="Wishlist" />
                <IconButton
                  icon={<ShoppingCart className="h-5 w-5" />}
                  label="Cart"
                />
              </div>
            </div>

            <label className="relative block w-full max-w-2xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
              <input
                type="search"
                placeholder="Search for curated essentials"
                className="w-full rounded-full border border-stone-200 bg-white py-3 pl-12 pr-4 text-sm text-stone-700 outline-none transition duration-300 placeholder:text-stone-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </label>

            <div className="hidden items-center gap-3 lg:flex">
              <IconButton icon={<User className="h-5 w-5" />} label="Account" />
              <IconButton icon={<Heart className="h-5 w-5" />} label="Wishlist" />
              <IconButton icon={<ShoppingCart className="h-5 w-5" />} label="Cart" />
            </div>
          </div>

          <nav className="overflow-x-auto">
            <ul className="flex min-w-max items-center gap-2 pb-1">
              {menuItems.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block rounded-full px-4 py-2 text-sm font-medium text-stone-600 transition duration-300 hover:bg-white hover:text-brand-700"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

type IconButtonProps = {
  icon: ReactNode;
  label: string;
};

function IconButton({ icon, label }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className="rounded-full border border-stone-200 bg-white p-3 text-stone-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700 hover:shadow-soft"
    >
      {icon}
    </button>
  );
}
