import { useRef } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion, type MotionValue } from "framer-motion";

import { useMediaQuery } from "@/lib/useMediaQuery";
import { Meta } from "@/components/layout/Meta";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { ParallaxFade } from "@/components/motion/ParallaxLayer";
import { DriftingBackdrop, KenBurns } from "@/components/motion/AnimatedStill";
import { Reveal, RevealGroup, RevealItem, MaskedLines } from "@/components/motion/Reveal";
import { ScrollScene, ScrollStep } from "@/components/motion/ScrollScene";
import { company, houses } from "@/data/company";
import { families } from "@/data/families";
import { catalogueStats, featuredProducts } from "@/data/catalogue";

const storyBeats = [
  {
    title: "A droplet becomes a shade",
    body: "Every colour that leaves a Surat print house begins as a measured addition of chemistry — a wetting agent, a leveller, a binder. We supply the reagents that make that addition possible.",
    render: "macro-ink",
    alt: "A drop of indigo dye blooming into clear water",
    drift: "in" as const,
  },
  {
    title: "Fluid finds the fibre",
    body: "Silicone fluids and softeners travel into the cloth, changing hand and drape without changing the shade. This is the quiet work of finishing — felt, not seen.",
    render: "macro-pour",
    alt: "A ribbon of viscous silicone fluid pouring into a shallow pool",
    drift: "up" as const,
  },
  {
    title: "Cloth that holds its finish",
    body: "Water-repellent, peach, crush, anti-pill. The mill's customer never meets the chemical. They meet the cloth. That is the chemistry of colour.",
    render: "macro-weave",
    alt: "Water beading on the surface of finished green woven cotton",
    drift: "left" as const,
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const wideEnough = useMediaQuery("(min-width: 1024px) and (min-height: 640px)");
  const pinStory = wideEnough && !reduced;

  return (
    <>
      <Meta
        title={`${company.name} — Textile Dye & Chemical Auxiliaries, Surat`}
        description="ISO 9001:2015 certified house of textile dye and chemical auxiliaries in Bhestan, Surat. Softeners, silicone fluids, polymers, solvents and finishing agents."
        path="/"
      />

      {/* —— Hero —— */}
      <section
        ref={heroRef}
        className="surface-ink relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-bone"
      >
        <div className="absolute inset-0">
          <DriftingBackdrop
            name="hero-carboy"
            alt="A matte industrial carboy and a beaker of silicone fluid on a stone podium under a shaft of light"
            track={heroRef}
            priority
            className="absolute inset-0"
          />
          {/* Scrim: the headline sits over a moving frame, so contrast is held
              by gradient rather than by luck. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/25"
          />
        </div>

        <ParallaxFade track={heroRef} className="shell relative z-10 w-full pb-16 pt-32 md:pb-24">
          <p className="eyebrow mb-6 opacity-60">{company.certificationLong}</p>
          <h1 className="font-display text-display-xl max-w-5xl">
            <MaskedLines lines={["The chemistry", "behind colour."]} />
          </h1>
          <p className="text-lede mt-8 max-w-xl opacity-70">
            Softeners, silicone fluids, polymers and process auxiliaries —
            supplied to the dyeing and printing mills of Surat since {company.since}.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/products" variant="inverse" size="lg" withArrow>
              Browse the catalogue
            </ButtonLink>
            <ButtonLink
              to="/contact"
              variant="outline"
              size="lg"
              className="border-bone/30 text-bone hover:border-bone hover:bg-bone hover:text-ink"
            >
              Request a quote
            </ButtonLink>
          </div>
        </ParallaxFade>
      </section>

      {/* —— Capability strip —— */}
      <Section surface="bone-bright" className="!py-0">
        <div className="shell">
          <ul className="rule divide-y divide-ink/10 border-y sm:grid sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {[
              { k: "Catalogue", v: `${catalogueStats.total}+ grades` },
              { k: "Families", v: `${catalogueStats.families} product lines` },
              { k: "Certified", v: company.certification },
              { k: "Trade", v: "Surat textile belt" },
            ].map((item) => (
              <li key={item.k} className="flex flex-col gap-2 px-0 py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
                <span className="eyebrow opacity-45">{item.k}</span>
                <span className="font-display text-display-sm">{item.v}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* —— Five families —— */}
      <Section id="families">
        <div className="shell">
          <SectionHeading
            align="split"
            eyebrow="Product families"
            eyebrowIndex="01"
            title="Five lines. One dyehouse."
            lede="Every grade in the book sits in one of five families — colour-coded by the dye spectrum, so the catalogue reads the way a mill thinks."
          />

          <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {families.map((family) => (
              <RevealItem key={family.id}>
                <Link
                  to={`/products?family=${family.id}`}
                  className="group rule relative flex h-full flex-col overflow-hidden border border-ink/10 bg-bone-bright transition-colors hover:border-ink/25"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Picture
                      name={`family-${family.id}`}
                      alt={`${family.shortName} product vessel`}
                      className="block h-full w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                      sizes="(min-width: 1024px) 33vw, 50vw"
                    />
                    <span
                      className={`absolute top-4 left-4 size-2.5 rounded-full ${family.classes.bg}`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="eyebrow opacity-45">
                      {family.index} · HSN {family.typicalHsn}
                    </p>
                    <h3 className="mt-3 font-display text-display-sm">{family.shortName}</h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-65">{family.summary}</p>
                    <span className="mt-auto pt-6 font-mono text-spec uppercase tracking-[0.11em] opacity-50 transition-opacity group-hover:opacity-100">
                      View line →
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}

            <RevealItem>
              <Link
                to="/products"
                className="group flex h-full min-h-[280px] flex-col justify-between border border-ink bg-ink p-6 text-bone transition-colors hover:bg-indigo-deep"
              >
                <Eyebrow className="opacity-50">Full catalogue</Eyebrow>
                <div>
                  <h3 className="font-display text-display-sm">
                    {catalogueStats.total}+ grades
                  </h3>
                  <p className="mt-3 text-sm opacity-65">
                    Browse every stock item across Lata Enterprise and Parshwa Dye-Chem.
                  </p>
                </div>
                <span className="font-mono text-spec uppercase tracking-[0.11em]">
                  Open catalogue →
                </span>
              </Link>
            </RevealItem>
          </RevealGroup>
        </div>
      </Section>

      {/* —— Chemistry of Colour scroll story —— */}
      <Section surface="ink" className="!py-0" contain={false}>
        {pinStory ? (
          <ScrollScene pages={3.2} className="bg-ink">
            {(progress) => <StoryPinned progress={progress} />}
          </ScrollScene>
        ) : (
          <StoryStatic />
        )}
      </Section>

      {/* —— Featured grades —— */}
      <Section surface="bone-bright">
        <div className="shell">
          <SectionHeading
            eyebrow="Selected grades"
            eyebrowIndex="02"
            title="From the working book."
            lede="A short list of the grades that move most often — silicones, softeners, binders and the commodity reagents a dyehouse consumes by weight."
          />
          <RevealGroup
            as="ul"
            className="rule mt-14 divide-y divide-ink/10 border-y"
            stagger={0.04}
          >
            {featuredProducts.slice(0, 10).map((p) => {
              const family = families.find((f) => f.id === p.family);
              return (
                <RevealItem key={p.slug} as="li">
                  <Link
                    to={`/products/${p.slug}`}
                    className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 transition-opacity hover:opacity-70 sm:grid-cols-[4rem_1fr_10rem_auto]"
                  >
                    <span className={`eyebrow ${family?.classes.text ?? ""} opacity-70`}>
                      {family?.index}
                    </span>
                    <span className="font-display text-xl tracking-tight sm:text-2xl">
                      {p.display}
                    </span>
                    <span className="col-span-2 font-mono text-spec-sm uppercase opacity-40 sm:col-span-1 sm:justify-self-end">
                      {family?.shortName}
                      {p.hsn ? ` · ${p.hsn}` : ""}
                    </span>
                    <span className="font-mono text-spec uppercase opacity-40 transition-opacity group-hover:opacity-100">
                      →
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
          <div className="mt-10">
            <ButtonLink to="/products" variant="outline" withArrow>
              All products
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* —— Quiet stats —— */}
      <Section>
        <div className="shell">
          <Reveal>
            <Eyebrow index="03" className="mb-10">
              By the numbers
            </Eyebrow>
          </Reveal>
          <RevealGroup className="grid gap-12 sm:grid-cols-3" stagger={0.1}>
            {[
              { n: `${catalogueStats.years}+`, l: "years of continuous books" },
              { n: `${catalogueStats.total}+`, l: "grades across five families" },
              { n: String(catalogueStats.houses), l: "houses, one address" },
            ].map((stat) => (
              <RevealItem key={stat.l} className="text-center sm:text-left">
                <p className="font-display text-display-lg">{stat.n}</p>
                <p className="mt-3 text-sm opacity-55">{stat.l}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* —— Three houses —— */}
      <Section surface="indigo">
        <div className="shell">
          <SectionHeading
            align="split"
            eyebrow="The group"
            eyebrowIndex="04"
            title="Three houses. One bench."
            lede="Lata Enterprise, Parshwa Dye-Chem and J D Shah Associates trade from the same shed in Bhestan — three books, one address, one quality system."
          />
          <div className="mt-16 grid gap-px bg-bone/15 lg:grid-cols-3">
            {houses.map((house, i) => (
              <Reveal key={house.code} delay={i * 0.08}>
                <article className="flex h-full flex-col bg-indigo-deep p-8 md:p-10">
                  <p className="eyebrow opacity-45">
                    {house.code} · Since {house.since}
                  </p>
                  <h3 className="mt-4 font-display text-display-sm">{house.name}</h3>
                  <p className="mt-2 font-mono text-spec-sm uppercase opacity-50">
                    {house.role}
                  </p>
                  <p className="mt-6 text-sm leading-relaxed opacity-65">{house.blurb}</p>
                  <p className="mt-auto pt-8 font-mono text-spec-sm tracking-tight opacity-40">
                    GSTIN {house.gstin}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 relative aspect-[21/9] overflow-hidden">
            <Picture
              name="facility-drums"
              alt="Rows of colour-coded chemical drums in a warehouse under shafts of daylight"
              className="block h-full w-full"
              sizes="100vw"
            />
          </div>
        </div>
      </Section>

      {/* —— CTA —— */}
      <Section surface="bone-bright">
        <div className="shell-narrow text-center">
          <Reveal>
            <Eyebrow className="justify-center">Enquire</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-6 font-display text-display-md">
              Tell us what the mill needs.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lede mx-auto mt-6 max-w-lg opacity-65">
              Quotes, technical data sheets, and sample packs for dyeing and
              printing houses across Gujarat.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <ButtonLink to="/contact" size="lg" withArrow>
                Contact the desk
              </ButtonLink>
              <ButtonLink to={company.phoneHref} variant="outline" size="lg">
                {company.phone}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

/**
 * The pinned sequence needs a viewport tall and wide enough to hold two
 * columns at once; below that it overflows the sticky frame and the stills
 * collide with the copy. So narrow screens and reduced motion get a genuinely
 * different tree rather than a CSS-hidden twin — which also means the browser
 * only ever decodes each macro still once.
 */
function StoryPinned({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="shell relative grid h-full w-full items-center gap-10 lg:grid-cols-12">
      <div className="relative h-[70vh] lg:col-span-6">
        {storyBeats.map((beat, i) => (
          <ScrollStep
            key={beat.title}
            progress={progress}
            range={[i / storyBeats.length, (i + 1) / storyBeats.length]}
            className="absolute inset-0 flex flex-col justify-center"
          >
            <Eyebrow index={`0${i + 1}`} className="mb-6 opacity-50">
              The chemistry of colour
            </Eyebrow>
            <h2 className="font-display text-display-md">{beat.title}</h2>
            <p className="text-lede mt-6 max-w-md opacity-65">{beat.body}</p>
          </ScrollStep>
        ))}
      </div>

      <div className="relative h-[70vh] overflow-hidden lg:col-span-6">
        {storyBeats.map((beat, i) => (
          <ScrollStep
            key={beat.render}
            progress={progress}
            range={[i / storyBeats.length, (i + 1) / storyBeats.length]}
            className="absolute inset-0"
          >
            <KenBurns
              name={beat.render}
              alt={beat.alt}
              drift={beat.drift}
              duration={30}
              className="h-full w-full"
              sizes="50vw"
            />
          </ScrollStep>
        ))}
      </div>
    </div>
  );
}

/** The same three beats as an ordinary article, for narrow or still screens. */
function StoryStatic() {
  return (
    <div className="shell space-y-16 py-(--spacing-section)">
      {storyBeats.map((beat, i) => (
        <div key={beat.title} className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index={`0${i + 1}`} className="mb-4 opacity-50">
              The chemistry of colour
            </Eyebrow>
            <h2 className="font-display text-display-sm">{beat.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed opacity-65">
              {beat.body}
            </p>
          </div>
          <Picture
            name={beat.render}
            alt={beat.alt}
            className="block aspect-[16/10] w-full overflow-hidden lg:col-span-6"
            imgClassName="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      ))}
    </div>
  );
}
