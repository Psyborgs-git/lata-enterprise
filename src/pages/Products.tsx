import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { Meta } from "@/components/layout/Meta";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { families, type FamilyId } from "@/data/families";
import {
  products,
  searchProducts,
  sortForDisplay,
  groupByFamily,
  hsnChapters,
  catalogueStats,
} from "@/data/catalogue";
import { cn } from "@/lib/cn";
import { breadcrumbSchema } from "@/lib/seo";

export default function Products() {
  const [params, setParams] = useSearchParams();
  const familyParam = params.get("family") as FamilyId | null;
  const hsnParam = params.get("hsn");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    let list = products;
    if (familyParam && families.some((f) => f.id === familyParam)) {
      list = list.filter((p) => p.family === familyParam);
    }
    if (hsnParam) {
      list = list.filter((p) => p.hsn?.startsWith(hsnParam));
    }
    return sortForDisplay(searchProducts(list, query));
  }, [familyParam, hsnParam, query]);

  const grouped = useMemo(() => groupByFamily(filtered), [filtered]);
  const activeFamily = families.find((f) => f.id === familyParam);

  function setFilter(key: "family" | "hsn", value: string | null) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  return (
    <>
      <Meta
        title="Products"
        description={`Browse ${catalogueStats.total}+ textile dye and chemical auxiliary grades from Lata Enterprise — silicones, softeners, polymers, auxiliaries and solvents.`}
        path="/products"
        pageType="CollectionPage"
        structuredData={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        ]}
      />

      <Section surface="bone" className="pt-28 md:pt-36" contain={false}>
        <div className="shell">
          <Reveal>
            <Eyebrow index="01">Catalogue</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 font-display text-display-lg">
              {activeFamily ? activeFamily.name : "The working book."}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lede mt-6 max-w-2xl opacity-65">
              {activeFamily
                ? activeFamily.body
                : `${catalogueStats.total} grades across five families, drawn from the stock masters of Lata Enterprise and Parshwa Dye-Chem.`}
            </p>
          </Reveal>
        </div>
      </Section>

      <Section surface="bone-bright" className="!pt-0">
        <div className="shell">
          {/* Filters */}
          <div className="sticky top-16 z-20 -mx-(--spacing-gutter) border-y border-ink/10 bg-bone-bright/90 px-(--spacing-gutter) py-4 backdrop-blur-xl md:top-20">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by family">
                <FilterChip
                  active={!familyParam}
                  onClick={() => setFilter("family", null)}
                >
                  All
                </FilterChip>
                {families.map((f) => (
                  <FilterChip
                    key={f.id}
                    active={familyParam === f.id}
                    onClick={() => setFilter("family", f.id)}
                    pigment={f.classes.text}
                  >
                    {f.shortName}
                  </FilterChip>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="sr-only" htmlFor="product-search">
                  Search products
                </label>
                <input
                  id="product-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, code, HSN…"
                  className="h-10 w-full min-w-[16rem] border border-ink/15 bg-bone px-3 font-mono text-spec tracking-tight outline-none transition-colors placeholder:opacity-40 focus:border-indigo lg:w-72"
                />
                <select
                  aria-label="Filter by HSN chapter"
                  value={hsnParam ?? ""}
                  onChange={(e) => setFilter("hsn", e.target.value || null)}
                  className="h-10 border border-ink/15 bg-bone px-3 font-mono text-spec uppercase outline-none focus:border-indigo"
                >
                  <option value="">All HSN</option>
                  {hsnChapters.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="mt-3 font-mono text-spec-sm uppercase opacity-40">
              {filtered.length} grade{filtered.length === 1 ? "" : "s"}
            </p>
          </div>

          {/* Results */}
          <div className="mt-10 space-y-16">
            {grouped.length === 0 ? (
              <p className="py-20 text-center opacity-55">
                No grades match those filters. Clear the search or pick another family.
              </p>
            ) : (
              grouped.map(({ family, items }) => (
                <div key={family.id}>
                  <div className="mb-6 flex items-baseline gap-4">
                    <span className={`eyebrow ${family.classes.text}`}>
                      {family.index}
                    </span>
                    <h2 className="font-display text-display-sm">{family.shortName}</h2>
                    <span className="font-mono text-spec-sm uppercase opacity-40">
                      {items.length}
                    </span>
                  </div>
                  <RevealGroup
                    as="ul"
                    className="rule divide-y divide-ink/10 border-y"
                    stagger={0.03}
                  >
                    {items.map((p) => (
                      <RevealItem key={p.slug} as="li">
                        <Link
                          to={`/products/${p.slug}`}
                          className="group grid grid-cols-1 items-baseline gap-1 py-4 sm:grid-cols-[1fr_8rem_6rem_auto] sm:gap-6"
                        >
                          <span className="font-display text-xl tracking-tight">
                            {p.display}
                            {p.featured && (
                              <span className="ml-3 font-mono text-spec-sm uppercase opacity-40">
                                Featured
                              </span>
                            )}
                          </span>
                          <span className="font-mono text-spec-sm tracking-tight opacity-45">
                            {p.code}
                          </span>
                          <span className="font-mono text-spec-sm tracking-tight opacity-45">
                            {p.hsn ?? "—"}
                          </span>
                          <span className="font-mono text-spec uppercase opacity-40 transition-opacity group-hover:opacity-100">
                            View →
                          </span>
                        </Link>
                      </RevealItem>
                    ))}
                  </RevealGroup>
                </div>
              ))
            )}
          </div>
        </div>
      </Section>
    </>
  );
}

function FilterChip({
  children,
  active,
  onClick,
  pigment,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  pigment?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-9 px-3.5 font-mono text-spec uppercase tracking-[0.11em] transition-colors",
        active
          ? "bg-ink text-bone-bright"
          : "border border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink",
        !active && pigment,
      )}
    >
      {children}
    </button>
  );
}
