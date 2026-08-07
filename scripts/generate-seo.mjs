/**
 * Generates machine-readable discovery files and crawlable route shells.
 *
 * Before Vite: writes sitemap.xml, robots.txt, llms.txt, llms-full.txt and the
 * web app manifest into public/.
 *
 * After Vite (`--dist`): creates an index.html for every public route,
 * including all product slugs. Each shell has route-specific title,
 * description, canonical, social cards, JSON-LD and noscript content. React
 * still hydrates the full page, while crawlers and unfurlers that do not run
 * JavaScript receive the correct metadata immediately.
 */
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PUBLIC = join(ROOT, "public");
const DIST = join(ROOT, "lataenterprise.com");
const SITE = "https://lataenterprise.com";
const SITE_NAME = "Lata Enterprise";
const DEFAULT_IMAGE = `${SITE}/renders/og-cover.jpg`;

const familyNames = {
  silicones: "Silicone Fluids & Emulsions",
  softeners: "Softeners & Handle Modifiers",
  polymers: "Polymers & Binders",
  auxiliaries: "Surfactants & Process Auxiliaries",
  solvents: "Solvents & Reagents",
};

const familyImages = Object.fromEntries(
  Object.keys(familyNames).map((id) => [
    id,
    `${SITE}/renders/family-${id}.jpg`,
  ]),
);

const products = JSON.parse(
  await readFile(join(ROOT, "src", "data", "products.json"), "utf8"),
);
const productSource = await stat(join(ROOT, "src", "data", "products.json"));
const lastmod = productSource.mtime.toISOString().slice(0, 10);

const mainRoutes = [
  {
    path: "/",
    title: "Lata Enterprise — Textile Dye & Chemical Auxiliaries, Surat",
    description:
      "ISO 9001:2015 certified house of textile dye and chemical auxiliaries in Bhestan, Surat. Softeners, silicone fluids, polymers, solvents and finishing agents.",
    priority: "1.0",
    changefreq: "monthly",
    type: "WebPage",
  },
  {
    path: "/products",
    title: "Products — Lata Enterprise",
    description: `Browse ${products.length}+ textile dye and chemical auxiliary grades: silicones, softeners, polymers, process auxiliaries, solvents and reagents.`,
    priority: "0.9",
    changefreq: "weekly",
    type: "CollectionPage",
  },
  {
    path: "/about",
    title: "About — Lata Enterprise",
    description:
      "The story of Lata Enterprise, an ISO 9001:2015 certified textile dye and chemical house in Bhestan, Surat, trading since 2008.",
    priority: "0.7",
    changefreq: "yearly",
    type: "AboutPage",
  },
  {
    path: "/quality",
    title: "Quality — Lata Enterprise",
    description:
      "ISO 9001:2015 quality system: incoming inspection, batch records, retained samples and certificates of analysis for every consignment.",
    priority: "0.7",
    changefreq: "yearly",
    type: "WebPage",
  },
  {
    path: "/contact",
    title: "Contact — Lata Enterprise",
    description:
      "Reach Lata Enterprise at 214 Mahavir Industrial Estate, Station Road, Bhestan, Surat, or call +91 98241 47663.",
    priority: "0.8",
    changefreq: "yearly",
    type: "ContactPage",
  },
];

const productRoutes = products.map((product) => {
  const family = familyNames[product.family] ?? "Textile Chemical Auxiliaries";
  return {
    ...product,
    path: `/products/${product.slug}`,
    title: `${product.display} — Lata Enterprise`,
    description: `${product.display} (${product.code}) — ${family.toLowerCase()} supplied by Lata Enterprise in Surat. HSN ${product.hsn ?? "available on request"}.`,
    image: familyImages[product.family] ?? DEFAULT_IMAGE,
    priority: "0.6",
    changefreq: "monthly",
    type: "ItemPage",
  };
});

function xml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function html(value) {
  return xml(value);
}

function jsonForHtml(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: SITE_NAME,
    url: `${SITE}/`,
    logo: `${SITE}/icon-512.png`,
    telephone: "+91 98241 47663",
    email: "lataaenterpriise@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "214, Mahavir Industrial Estate, Station Road, Bhestan",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      postalCode: "395023",
      addressCountry: "IN",
    },
  };
}

function graphFor(route) {
  const url = `${SITE}${route.path}`;
  const graph = [
    organizationSchema(),
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: SITE_NAME,
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": route.type,
      "@id": `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      inLanguage: "en-IN",
    },
  ];

  if (route.path !== "/") {
    const items = [{ name: "Home", item: `${SITE}/` }];
    if (route.path.startsWith("/products/")) {
      items.push({ name: "Products", item: `${SITE}/products` });
    }
    items.push({
      name: route.display ?? route.title.replace(` — ${SITE_NAME}`, ""),
      item: url,
    });
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        ...item,
      })),
    });
  }

  if (route.slug) {
    graph.push({
      "@type": "Product",
      "@id": `${url}#product`,
      name: route.display,
      description: route.description,
      sku: route.code,
      category: familyNames[route.family],
      image: route.image,
      additionalProperty: [
        { "@type": "PropertyValue", name: "HSN", value: route.hsn ?? "On request" },
        { "@type": "PropertyValue", name: "Unit", value: route.unit },
        { "@type": "PropertyValue", name: "Trading house", value: route.house },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

async function generatePublic() {
  await mkdir(PUBLIC, { recursive: true });

  const urls = [...mainRoutes, ...productRoutes]
    .map((route) => {
      const image = route.image ?? DEFAULT_IMAGE;
      return `  <url>
    <loc>${xml(`${SITE}${route.path}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <image:image>
      <image:loc>${xml(image)}</image:loc>
      <image:title>${xml(route.title)}</image:title>
    </image:image>
  </url>`;
    })
    .join("\n");

  await writeFile(
    join(PUBLIC, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`,
  );

  await writeFile(
    join(PUBLIC, "robots.txt"),
    `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`,
  );

  const familyLinks = Object.entries(familyNames)
    .map(([id, name]) => `- [${name}](${SITE}/products?family=${id})`)
    .join("\n");
  await writeFile(
    join(PUBLIC, "llms.txt"),
    `# ${SITE_NAME}

> ISO 9001:2015 certified supplier of textile dye and chemical auxiliaries to dyeing and printing mills in Surat, Gujarat, India.

${SITE_NAME} trades from 214 Mahavir Industrial Estate, Station Road, Bhestan, Surat 395023. The catalogue contains ${products.length} grades across silicone fluids, softeners, polymers, process auxiliaries, solvents and reagents. Product pages state only verified catalogue facts; detailed technical data sheets are available on request.

## Primary pages

- [Home](${SITE}/): Company overview and product families
- [Product catalogue](${SITE}/products): All ${products.length} grades
- [About](${SITE}/about): History, premises and related trading houses
- [Quality](${SITE}/quality): ISO 9001:2015 quality process
- [Contact](${SITE}/contact): Address, telephone and email
- [Full catalogue for language models](${SITE}/llms-full.txt): Plain-text product index

## Product families

${familyLinks}

## Contact

- Telephone: +91 98241 47663
- Email: lataaenterpriise@gmail.com
- GSTIN: 24AHBPS1347Q1ZZ

## Crawling

- [XML sitemap](${SITE}/sitemap.xml)
- Canonical origin: ${SITE}
`,
  );

  const grouped = Object.entries(familyNames)
    .map(([familyId, familyName]) => {
      const rows = products
        .filter((product) => product.family === familyId)
        .sort((a, b) => a.display.localeCompare(b.display))
        .map(
          (product) =>
            `- [${product.display}](${SITE}/products/${product.slug}) — Code ${product.code}; HSN ${product.hsn ?? "on request"}; unit ${product.unit}; trading house ${product.house}.`,
        )
        .join("\n");
      return `## ${familyName}\n\n${rows}`;
    })
    .join("\n\n");
  await writeFile(
    join(PUBLIC, "llms-full.txt"),
    `# ${SITE_NAME}: complete product catalogue

> Machine-readable index of ${products.length} textile dye and chemical auxiliary grades. For current availability, pricing, safety data and technical data sheets, contact ${SITE_NAME}; this file is not a safety data sheet.

${grouped}

## Company record

- Legal name: ${SITE_NAME}
- Certification: ISO 9001:2015
- Proprietor: Krushit Bipinchandra Shah
- Address: 214, Mahavir Industrial Estate, Station Road, Bhestan, Surat, Gujarat 395023, India
- Telephone: +91 98241 47663
- Email: lataaenterpriise@gmail.com
- GSTIN: 24AHBPS1347Q1ZZ
- Trading since: 2008
`,
  );

  await writeFile(
    join(PUBLIC, "site.webmanifest"),
    `${JSON.stringify(
      {
        name: "Lata Enterprise",
        short_name: "Lata",
        description: "Textile dye and chemical auxiliaries, Surat.",
        start_url: "/",
        display: "standalone",
        background_color: "#F4F1EA",
        theme_color: "#14161A",
        lang: "en-IN",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      null,
      2,
    )}\n`,
  );

  console.log(
    `SEO discovery files: ${mainRoutes.length + productRoutes.length} URLs, ${products.length} products`,
  );
}

function replaceMeta(source, key, value, attribute = "name") {
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}="${key}")[^>]*>`,
  );
  const tag = `<meta ${attribute}="${key}" content="${html(value)}" />`;
  return pattern.test(source)
    ? source.replace(pattern, tag)
    : source.replace("</head>", `    ${tag}\n  </head>`);
}

function routeHtml(base, route, noIndex = false) {
  const url = `${SITE}${route.path}`;
  const image = route.image ?? DEFAULT_IMAGE;
  let output = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${html(route.title)}</title>`)
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${html(url)}" />`,
    );

  output = replaceMeta(output, "description", route.description);
  output = replaceMeta(
    output,
    "robots",
    noIndex
      ? "noindex, nofollow"
      : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  );
  output = replaceMeta(output, "og:type", route.slug ? "product" : "website", "property");
  output = replaceMeta(output, "og:title", route.title, "property");
  output = replaceMeta(output, "og:description", route.description, "property");
  output = replaceMeta(output, "og:url", url, "property");
  output = replaceMeta(output, "og:image", image, "property");
  output = replaceMeta(output, "og:image:secure_url", image, "property");
  output = replaceMeta(output, "og:image:alt", route.title, "property");
  output = replaceMeta(output, "twitter:title", route.title);
  output = replaceMeta(output, "twitter:description", route.description);
  output = replaceMeta(output, "twitter:image", image);
  output = replaceMeta(output, "twitter:image:alt", route.title);

  output = output.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${jsonForHtml(graphFor(route))}</script>`,
  );
  output = output.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <main>
        <h1>${html(route.display ?? route.title.replace(` — ${SITE_NAME}`, ""))}</h1>
        <p>${html(route.description)}</p>
        ${route.slug ? `<p>Code: ${html(route.code)} · HSN: ${html(route.hsn ?? "On request")} · Unit: ${html(route.unit)}</p>` : ""}
        <p><a href="/products">Browse the complete product catalogue</a></p>
        <address>214, Mahavir Industrial Estate, Station Road, Bhestan, Surat, Gujarat 395023 · +91 98241 47663</address>
      </main>
    </noscript>`,
  );
  return output;
}

async function generateDist() {
  const ssrFlag = process.argv.indexOf("--ssr");
  const ssrEntry = process.argv[ssrFlag + 1];
  if (ssrFlag === -1 || !ssrEntry) {
    throw new Error("A server build is required: --ssr <entry-file>");
  }

  const { render } = await import(pathToFileURL(resolve(ssrEntry)).href);
  const base = await readFile(join(DIST, "index.html"), "utf8");
  const renderRoute = (route, noIndex = false) => {
    const { html: appHtml } = render(route.path);
    return routeHtml(base, route, noIndex).replace(
      /<div id="root"><\/div>/,
      `<div id="root">${appHtml}</div>`,
    );
  };

  for (const route of mainRoutes.filter((item) => item.path !== "/")) {
    const directory = join(DIST, route.path.slice(1));
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "index.html"), renderRoute(route));
  }

  for (const route of productRoutes) {
    const directory = join(DIST, route.path.slice(1));
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "index.html"), renderRoute(route));
  }

  const home = mainRoutes[0];
  await writeFile(join(DIST, "index.html"), renderRoute(home));

  const notFound = {
    path: "/404",
    title: "Page not found — Lata Enterprise",
    description: "This page does not exist.",
    type: "WebPage",
  };
  await writeFile(join(DIST, "404.html"), renderRoute(notFound, true));

  console.log(
    `Static pages: ${mainRoutes.length + productRoutes.length} routes + 404`,
  );
}

if (process.argv.includes("--dist")) {
  await generateDist();
} else {
  await generatePublic();
}
