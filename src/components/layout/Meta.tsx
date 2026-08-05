import { Helmet } from "react-helmet-async";

import { company } from "@/data/company";
import {
  DEFAULT_SOCIAL_IMAGE,
  SITE_URL,
  organizationSchema,
  websiteSchema,
  type JsonLd,
} from "@/lib/seo";

/**
 * Per-route metadata. The site is a SPA, so this is what search engines and
 * link unfurlers read after hydration; the static fallback in index.html
 * covers crawlers that do not run scripts.
 */
export function Meta({
  title,
  description,
  path,
  image = "/renders/og-cover.jpg",
  imageAlt = `${company.name} — textile dye and chemical auxiliaries`,
  pageType = "WebPage",
  structuredData = [],
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  pageType?:
    | "WebPage"
    | "AboutPage"
    | "ContactPage"
    | "CollectionPage"
    | "ItemPage";
  structuredData?: JsonLd[];
  noIndex?: boolean;
}) {
  const fullTitle =
    path === "/" ? title : `${title} — ${company.name}`;
  const url = `${SITE_URL}${path}`;
  const absoluteImage = image.startsWith("http")
    ? image
    : `${SITE_URL}${image}`;
  const pageSchema: JsonLd = {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: fullTitle,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteImage,
      width: 1200,
      height: 800,
    },
    inLanguage: "en-IN",
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema,
      websiteSchema,
      pageSchema,
      ...structuredData,
    ],
  };

  // Static generation writes route metadata directly into the document head.
  // Avoid rendering React 19 metadata nodes into the server-rendered body.
  if (typeof window === "undefined") return null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />

      <meta property="og:type" content={pageType === "ItemPage" ? "product" : "website"} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:secure_url" content={absoluteImage} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="800" />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage || DEFAULT_SOCIAL_IMAGE} />
      <meta name="twitter:image:alt" content={imageAlt} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
