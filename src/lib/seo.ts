import { company } from "@/data/company";

export const SITE_URL = "https://lataenterprise.com";
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/renders/og-cover.jpg`;

export type JsonLd = Record<string, unknown>;

export const organizationSchema: JsonLd = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: company.name,
  legalName: company.name,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon-512.png`,
    width: 512,
    height: 512,
  },
  image: DEFAULT_SOCIAL_IMAGE,
  description:
    "ISO 9001:2015 certified supplier of textile dye and chemical auxiliaries to dyeing and printing mills in Surat, Gujarat.",
  foundingDate: String(company.since),
  founder: {
    "@type": "Person",
    name: company.proprietor,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.address.line1}, ${company.address.line2}`,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: company.phone,
    email: company.email,
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Gujarati", "Hindi"],
  },
  taxID: company.gstin,
  knowsAbout: [
    "Textile chemical auxiliaries",
    "Textile softeners",
    "Silicone fluids and emulsions",
    "Polymers and binders",
    "Surfactants and process auxiliaries",
    "Industrial solvents and reagents",
    "Textile finishing agents",
  ],
};

export const websiteSchema: JsonLd = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: company.name,
  description: company.descriptor,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>,
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
