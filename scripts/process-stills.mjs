/**
 * Turn the generated source stills into the AVIF/WebP/JPG derivatives the
 * Picture component serves.
 *
 * Sources live outside the repo (they are large PNGs); only the encoded
 * derivatives are committed. Point SRC at the folder holding them.
 *
 * Usage:  node scripts/process-stills.mjs [srcDir]
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "renders");

const DEFAULT_SRC = join(
  process.env.HOME ?? "",
  ".cursor/projects/Users-jainamshah-Documents-GitHub-Py-mono/assets",
);
const SRC = process.argv[2] || DEFAULT_SRC;

/**
 * Max encode width per asset. Full-bleed art gets more pixels than a card
 * that never renders wider than a third of the viewport.
 */
const WIDTHS = {
  "hero-carboy": 2000,
  "facility-drums": 2000,
  "og-cover": 1200,
  "macro-ink": 1600,
  "macro-pour": 1600,
  "macro-weave": 1600,
  "lab-glassware": 1600,
  "family-silicones": 1200,
  "family-softeners": 1200,
  "family-polymers": 1200,
  "family-auxiliaries": 1200,
  "family-solvents": 1200,
};

const WANTED = Object.keys(WIDTHS);

function mb(bytes) {
  return `${(bytes / 1024).toFixed(0)} kB`;
}

async function main() {
  await mkdir(OUT, { recursive: true });

  let files;
  try {
    files = await readdir(SRC);
  } catch {
    console.error(`Source folder not found: ${SRC}`);
    console.error("Pass it explicitly:  node scripts/process-stills.mjs <dir>");
    process.exit(1);
  }

  const found = files.filter((f) => {
    const name = basename(f, extname(f));
    return WANTED.includes(name) && /\.(png|jpe?g|webp)$/i.test(f);
  });

  if (found.length === 0) {
    console.error(`No matching stills in ${SRC}`);
    process.exit(1);
  }

  let total = 0;
  const report = [];

  for (const file of found.sort()) {
    const name = basename(file, extname(file));
    const src = join(SRC, file);
    const width = WIDTHS[name];
    const base = join(OUT, name);

    const pipeline = () =>
      sharp(src).resize({ width, withoutEnlargement: true });

    await pipeline().avif({ quality: 52, effort: 5 }).toFile(`${base}.avif`);
    await pipeline().webp({ quality: 80, effort: 5 }).toFile(`${base}.webp`);
    await pipeline()
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toFile(`${base}.jpg`);

    const sizes = {};
    for (const ext of ["avif", "webp", "jpg"]) {
      sizes[ext] = (await stat(`${base}.${ext}`)).size;
    }
    const meta = await sharp(`${base}.jpg`).metadata();
    total += sizes.avif + sizes.webp + sizes.jpg;

    report.push({ name, width: meta.width, height: meta.height });
    console.log(
      `  ${name.padEnd(18)} ${meta.width}x${meta.height}  avif ${mb(sizes.avif)} · webp ${mb(sizes.webp)} · jpg ${mb(sizes.jpg)}`,
    );
  }

  // Intrinsic sizes let the pages reserve space and avoid layout shift.
  await writeFile(
    join(OUT, "manifest.json"),
    `${JSON.stringify(report, null, 2)}\n`,
  );

  const missing = WANTED.filter((w) => !report.some((r) => r.name === w));
  if (missing.length) {
    console.log(`\nMissing sources: ${missing.join(", ")}`);
  }
  console.log(`\n${report.length} stills · ${mb(total)} total`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
