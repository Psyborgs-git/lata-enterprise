import { Meta } from "@/components/layout/Meta";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { SpecTable } from "@/components/ui/SpecTable";
import { Picture } from "@/components/ui/Picture";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { company } from "@/data/company";
import { breadcrumbSchema } from "@/lib/seo";

const steps = [
  {
    n: "01",
    title: "Incoming inspection",
    body: "Every drum and carboy that arrives is checked against the purchase order — grade, pack size, manufacturer lot and seal integrity — before it enters stock.",
  },
  {
    n: "02",
    title: "Batch record",
    body: "Each consignment is logged against a batch number. The record ties the mill's delivery challan back to the manufacturer's certificate of analysis.",
  },
  {
    n: "03",
    title: "Retained sample",
    body: "A retained sample is drawn and held for the life of the batch, so any question from the dyehouse can be answered against the same material that was shipped.",
  },
  {
    n: "04",
    title: "Certificate of analysis",
    body: "Where the manufacturer supplies a CoA, it travels with the goods. For house blends and diluted emulsions, an internal check sheet accompanies the delivery.",
  },
];

const credentials = [
  { label: "Certification", value: company.certification },
  { label: "Scope", value: "Textile chemical auxiliaries" },
  { label: "Works", value: "Bhestan, Surat" },
  { label: "GSTIN", value: company.gstin },
  { label: "Jurisdiction", value: "Surat, Gujarat" },
  { label: "Since", value: String(company.since) },
];

export default function Quality() {
  return (
    <>
      <Meta
        title="Quality"
        description={`${company.certification} certified quality system at ${company.name} — batch records, retained samples and certificates of analysis for every consignment.`}
        path="/quality"
        structuredData={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Quality", path: "/quality" },
          ]),
        ]}
      />

      <Section surface="ink" className="pt-28 md:pt-36" contain={false}>
        <div className="shell">
          <Reveal>
            <Eyebrow index="01">Quality</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 max-w-4xl font-display text-display-lg">
              {company.certification}. Measured, not assumed.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lede mt-8 max-w-2xl opacity-70">
              The quality system is certified to ISO 9001:2015. What that means
              in practice: every consignment carries a batch record, a retained
              sample, and a path back to the manufacturer's data.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Credentials"
              title="What the certificate covers."
            />
            <div className="mt-10">
              <SpecTable specs={credentials} />
            </div>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-bone-bright">
              <Picture
                name="macro-weave"
                alt="Water beading on finished woven cotton, showing an intact water-repellent finish"
                className="block h-full w-full"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section surface="bone-bright">
        <div className="shell">
          <SectionHeading
            align="split"
            eyebrow="Process"
            eyebrowIndex="02"
            title="From the gate to the mill."
            lede="Four steps between a drum arriving at Bhestan and the same drum being accepted on a dyehouse floor."
          />
          <RevealGroup className="mt-16 grid gap-px bg-ink/10 sm:grid-cols-2" stagger={0.07}>
            {steps.map((step) => (
              <RevealItem key={step.n}>
                <article className="flex h-full flex-col bg-bone-bright p-8 md:p-10">
                  <p className="eyebrow opacity-45">{step.n}</p>
                  <h3 className="mt-4 font-display text-display-sm">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed opacity-65">{step.body}</p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <Section surface="indigo">
        <div className="shell grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-6 opacity-50">Compliance</Eyebrow>
            <h2 className="font-display text-display-md">
              HSN-coded. GST-ready. Surat jurisdiction.
            </h2>
            <p className="text-lede mt-6 max-w-xl opacity-65">
              Consignments ship under the correct HSN chapters — principally 3809
              for finishing agents, 3910 for silicones, 3402 for surfactants, and
              2915 for organic acids. Invoices carry GSTIN {company.gstin}.
            </p>
          </div>
          <div className="lg:col-span-5">
            <Picture
              name="macro-pour"
              alt="A ribbon of viscous silicone fluid pouring into a shallow pool"
              className="block aspect-square overflow-hidden"
              imgClassName="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </div>
      </Section>

      <Section surface="bone-bright">
        <div className="shell-narrow text-center">
          <Reveal>
            <h2 className="font-display text-display-md">
              Need a certificate of analysis?
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lede mx-auto mt-6 max-w-lg opacity-65">
              Request a CoA or technical data sheet for any grade in the catalogue.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-10">
              <ButtonLink to="/contact" size="lg" withArrow>
                Request documents
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
