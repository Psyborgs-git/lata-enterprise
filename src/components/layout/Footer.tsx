import { Link } from "react-router-dom";

import { company, addressLines, houses } from "@/data/company";
import { families } from "@/data/families";
import { Mark } from "@/components/ui/Wordmark";
import { TextLink } from "@/components/ui/Button";

const columns = [
  {
    title: "Catalogue",
    links: families.map((f) => ({
      label: f.shortName,
      to: `/products?family=${f.id}`,
    })),
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Quality", to: "/quality" },
      { label: "Contact", to: "/contact" },
      { label: "All products", to: "/products" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="surface-ink grain bg-ink text-bone">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Mark className="size-8 opacity-90" />
            <p className="mt-7 max-w-sm font-display text-display-sm">
              {company.tagline}
            </p>
            <p className="eyebrow mt-8 opacity-45">{company.certificationLong}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} className="lg:col-span-2" aria-label={col.title}>
              <h2 className="eyebrow opacity-40">{col.title}</h2>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm opacity-70 transition-opacity hover:opacity-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-3">
            <h2 className="eyebrow opacity-40">Works &amp; office</h2>
            <address className="mt-6 text-sm leading-relaxed opacity-70 not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-6 space-y-1.5 font-mono text-spec-sm">
              <TextLink to={company.phoneHref} className="block tracking-tight">
                {company.phone}
              </TextLink>
              <TextLink to={`mailto:${company.email}`} className="block">
                {company.email}
              </TextLink>
            </div>
          </div>
        </div>

        {/* The three houses, stated plainly — they share this address. */}
        <div className="rule mt-20 grid gap-8 border-t pt-10 sm:grid-cols-3">
          {houses.map((house) => (
            <div key={house.code}>
              <p className="font-mono text-spec-sm uppercase opacity-40">
                {house.code} · Since {house.since}
              </p>
              <p className="mt-2 text-sm">{house.name}</p>
              <p className="mt-1 font-mono text-spec-sm tracking-tight opacity-40">
                {house.gstin}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Oversized wordmark — the sign-off. Purely decorative, so hidden from
          assistive tech since the name is already in the footer above. */}
      <div className="shell overflow-hidden pb-8">
        <p
          aria-hidden="true"
          className="w-full font-display leading-[0.78] tracking-[-0.035em] whitespace-nowrap opacity-90 select-none"
          style={{ fontSize: "clamp(3.5rem, 15.2vw, 18rem)" }}
        >
          Lata Enterprise
        </p>
      </div>

      <div className="shell rule flex flex-col gap-3 border-t py-7 font-mono text-spec-sm uppercase opacity-45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {company.name}
        </p>
        <p className="tracking-tight">GSTIN {company.gstin}</p>
        <p>{company.jurisdiction}</p>
      </div>
    </footer>
  );
}
