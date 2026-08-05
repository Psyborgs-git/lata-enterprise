import { Link, Navigate, useParams } from "react-router-dom";

import { Meta } from "@/components/layout/Meta";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { SpecTable } from "@/components/ui/SpecTable";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/motion/Reveal";
import { productBySlug, productsByFamily, sortForDisplay } from "@/data/catalogue";
import { getFamily } from "@/data/families";
import { company } from "@/data/company";
import { SITE_URL, breadcrumbSchema, type JsonLd } from "@/lib/seo";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productBySlug.get(slug) : undefined;

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const family = getFamily(product.family);
  const related = sortForDisplay(
    productsByFamily(product.family).filter((p) => p.slug !== product.slug),
  ).slice(0, 6);

  const baseSpecs = [
    { label: "Code", value: product.code },
    { label: "Family", value: family?.shortName ?? product.family },
    { label: "HSN", value: product.hsn ?? "On request" },
    { label: "Unit", value: product.unit },
    { label: "House", value: product.house },
  ];

  const specs = [...baseSpecs, ...(product.specs ?? [])];
  const image = family
    ? `/renders/family-${family.id}.jpg`
    : "/renders/hero-carboy.jpg";
  const productSchema: JsonLd = {
    "@type": "Product",
    "@id": `${SITE_URL}/products/${product.slug}#product`,
    name: product.display,
    description:
      product.blurb ??
      `${product.display}, a textile chemical auxiliary supplied by ${company.name} in Surat.`,
    sku: product.code,
    category: family?.name ?? "Textile chemical auxiliary",
    image: `${SITE_URL}${image}`,
    additionalProperty: specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.display, path: `/products/${product.slug}` },
  ]);

  return (
    <>
      <Meta
        title={product.display}
        description={
          product.blurb ??
          `${product.display} — textile chemical auxiliary from ${company.name}, Surat.`
        }
        path={`/products/${product.slug}`}
        image={image}
        imageAlt={`${product.display} — ${family?.shortName ?? "textile chemical auxiliary"}`}
        pageType="ItemPage"
        structuredData={[productSchema, breadcrumbs]}
      />

      <Section surface="bone" className="pt-28 md:pt-36" contain={false}>
        <div className="shell">
          <nav className="eyebrow mb-10 flex flex-wrap items-center gap-2 opacity-50" aria-label="Breadcrumb">
            <Link to="/products" className="hover:opacity-100">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            {family && (
              <>
                <Link
                  to={`/products?family=${family.id}`}
                  className="hover:opacity-100"
                >
                  {family.shortName}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span className="opacity-100">{product.display}</span>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden bg-bone-bright">
                <Picture
                  name={family ? `family-${family.id}` : "hero-carboy"}
                  alt={
                    family
                      ? `A ${family.name.toLowerCase()} drum in the colour used for this family`
                      : `Studio photograph representing ${product.display}`
                  }
                  priority
                  className="block h-full w-full"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                {family && (
                  <span
                    className={`absolute top-5 left-5 size-3 rounded-full ${family.classes.bg}`}
                    aria-hidden="true"
                  />
                )}
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal>
                <Eyebrow className={family?.classes.text}>
                  {family?.index} · {family?.shortName}
                </Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-5 font-display text-display-md">{product.display}</h1>
              </Reveal>
              {product.blurb && (
                <Reveal delay={0.1}>
                  <p className="text-lede mt-6 opacity-70">{product.blurb}</p>
                </Reveal>
              )}

              {product.uses && product.uses.length > 0 && (
                <Reveal delay={0.14}>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {product.uses.map((use) => (
                      <li
                        key={use}
                        className="border border-ink/15 px-3 py-1.5 font-mono text-spec-sm uppercase tracking-[0.11em] opacity-70"
                      >
                        {use}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}

              <Reveal delay={0.18}>
                <div className="mt-10">
                  <p className="eyebrow mb-4 opacity-45">Technical data</p>
                  <SpecTable specs={specs} />
                  {!product.specs && (
                    <p className="mt-4 text-sm opacity-50">
                      Detailed physical properties for proprietary grades are
                      issued on the technical data sheet. Request one below.
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <ButtonLink
                    to={`/contact?product=${encodeURIComponent(product.display)}`}
                    size="lg"
                    withArrow
                  >
                    Enquire about this grade
                  </ButtonLink>
                  <ButtonLink to="/products" variant="outline" size="lg">
                    Back to catalogue
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section surface="bone-bright">
          <div className="shell">
            <Eyebrow className="mb-8">Related in {family?.shortName}</Eyebrow>
            <ul className="rule divide-y divide-ink/10 border-y">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/products/${p.slug}`}
                    className="group flex items-baseline justify-between gap-6 py-5 transition-opacity hover:opacity-70"
                  >
                    <span className="font-display text-xl tracking-tight">
                      {p.display}
                    </span>
                    <span className="font-mono text-spec uppercase opacity-40 group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}
    </>
  );
}
