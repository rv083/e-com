import type { ReactNode } from "react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const companyLinks = ["About Us", "Careers", "Journal", "Affiliates"];
const policyLinks = ["Shipping", "Returns", "Privacy Policy", "Terms"];
const accountLinks = ["My Account", "Wishlist", "Track Order", "Help Center"];
const paymentMethods = ["Visa", "Mastercard", "PayPal", "Apple Pay"];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <FooterColumn title="Company" items={companyLinks} />
          <FooterColumn title="Customer Policies" items={policyLinks} />
          <FooterColumn title="Account" items={accountLinks} />
          <div>
            <h3 className="text-lg font-semibold text-stone-900">Contact</h3>
            <div className="mt-5 space-y-3 text-sm leading-6 text-stone-600">
              <p>support@yourbrand.com</p>
              <p>+1 (800) 123-4567</p>
              <p>125 Mercer Street, New York, NY 10012</p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <SocialButton icon={<Instagram className="h-4 w-4" />} />
              <SocialButton icon={<Facebook className="h-4 w-4" />} />
              <SocialButton icon={<Twitter className="h-4 w-4" />} />
              <SocialButton icon={<Linkedin className="h-4 w-4" />} />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-stone-200 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-stone-500">
            © 2026 YourBrand. Crafted for thoughtful everyday shopping.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-full border border-stone-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-stone-500"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  items: string[];
};

function FooterColumn({ title, items }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-sm text-stone-600 transition duration-300 hover:text-brand-700"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

type SocialButtonProps = {
  icon: ReactNode;
};

function SocialButton({ icon }: SocialButtonProps) {
  return (
    <button
      type="button"
      className="rounded-full border border-stone-200 p-3 text-stone-600 transition duration-300 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
    >
      {icon}
    </button>
  );
}
