import { Meta } from "@/components/layout/Meta";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { company, houses, timeline, addressLines } from "@/data/company";
import { catalogueStats } from "@/data/catalogue";
import { breadcrumbSchema } from "@/lib/seo";

export default function About() {
  return (
    <>
      <Meta
        title="About"
        description={`The story of ${company.name} — an ISO 9001:2015 certified textile dye and chemical house in Bhestan, Surat, trading since ${company.since}.`}
        path="/about"
        pageType="AboutPage"
        structuredData={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />

      <Section surface="ink" className="pt-28 md:pt-36" contain={false}>
        <div className="shell">
          <Reveal>
            <Eyebrow index="01">About</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 max-w-4xl font-display text-display-lg">
              Eighteen years at the edge of the dyehouse.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lede mt-8 max-w-2xl opacity-70">
              {company.name} supplies textile dye and chemical auxiliaries to the
              dyeing and printing mills of Surat — from a single shed in Bhestan,
              under the books of three related houses.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The works"
              title="214 Mahavir Industrial Estate."
              lede="Station Road, Bhestan — where Surat's dyeing and printing belt meets the industrial estate. This is the address on every invoice."
            />
            <address className="mt-10 text-sm leading-relaxed opacity-65 not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-6 font-mono text-spec-sm tracking-tight opacity-45">
              GSTIN {company.gstin} · PAN {company.pan}
            </p>
            <p className="mt-2 font-mono text-spec-sm opacity-45">
              Proprietor {company.proprietor}
            </p>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Picture
                name="lab-glassware"
                alt="Laboratory glassware holding clear and indigo-tinted liquids on a slate bench"
                className="block h-full w-full"
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Timeline */}
      <Section surface="bone-bright">
        <div className="shell">
          <SectionHeading
            eyebrow="Chapters"
            eyebrowIndex="02"
            title="From the first book to the present."
            lede="Milestones drawn from the archive's own record — the financial years each house opened, and the year the quality system was certified."
          />
          <ol className="rule mt-16 divide-y divide-ink/10 border-y">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.05}>
                <li className="grid gap-4 py-10 sm:grid-cols-[8rem_1fr] sm:gap-12">
                  <p className="font-mono text-spec uppercase tracking-[0.11em] opacity-45">
                    {item.year}
                  </p>
                  <div>
                    <h3 className="font-display text-display-sm">{item.title}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-65">
                      {item.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* Three houses */}
      <Section surface="indigo">
        <div className="shell">
          <SectionHeading
            align="split"
            eyebrow="The group"
            eyebrowIndex="03"
            title="Three houses, one address."
            lede={`Together they hold more than ${catalogueStats.total} grades. Separately they keep their own books, GSTINs and customer accounts.`}
          />
          <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-3" stagger={0.08}>
            {houses.map((house) => (
              <RevealItem key={house.code}>
                <article className="rule flex h-full flex-col border border-bone/15 p-8">
                  <p className="eyebrow opacity-45">
                    {house.code} · Est. {house.since}
                  </p>
                  <h3 className="mt-5 font-display text-display-sm">{house.name}</h3>
                  <p className="mt-2 text-sm opacity-55">{house.role}</p>
                  <p className="mt-6 text-sm leading-relaxed opacity-65">{house.blurb}</p>
                  <p className="mt-auto pt-8 font-mono text-spec-sm tracking-tight opacity-40">
                    {house.gstin}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section surface="bone-bright">
        <div className="shell-narrow text-center">
          <Reveal>
            <h2 className="font-display text-display-md">
              Ready to talk chemistry.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <ButtonLink to="/contact" size="lg" withArrow>
                Contact
              </ButtonLink>
              <ButtonLink to="/quality" variant="outline" size="lg">
                Quality system
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
