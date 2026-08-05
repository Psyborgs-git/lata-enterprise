import { Meta } from "@/components/layout/Meta";
import { Section, SectionHeading, Eyebrow } from "@/components/ui/Section";
import { Picture } from "@/components/ui/Picture";
import { SpecTable, type Spec } from "@/components/ui/SpecTable";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { company, houses, addressLines, applications } from "@/data/company";
import { breadcrumbSchema } from "@/lib/seo";

const registration: Spec[] = [
  { label: "Proprietor", value: company.proprietor },
  { label: "GSTIN", value: company.gstin },
  { label: "PAN", value: company.pan },
  { label: "Trading since", value: String(company.since) },
  { label: "Certification", value: company.certification },
];

const enquiry = [
  {
    n: "01",
    title: "Tell us the grade, or the problem",
    body: "A product name and pack size is enough if you know it. If you do not, describe the process step and the hand you are chasing — that is usually faster.",
  },
  {
    n: "02",
    title: "We quote against the current book",
    body: "Rates move with the imported lines. You get a live rate, the pack sizes we hold, and honest lead time rather than an optimistic one.",
  },
  {
    n: "03",
    title: "Sample before commitment",
    body: "For anything going into a new recipe we would rather send a trial quantity first. A drum that fails on the floor is expensive for both of us.",
  },
];

export default function Contact() {
  const mapQuery = encodeURIComponent(
    `${company.address.line1}, ${company.address.line2}, ${company.address.city}, ${company.address.region} ${company.address.postalCode}`,
  );

  return (
    <>
      <Meta
        title="Contact"
        description={`Reach ${company.name} at 214 Mahavir Industrial Estate, Station Road, Bhestan, Surat — by phone on ${company.phone} or by email.`}
        path="/contact"
        pageType="ContactPage"
        structuredData={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />

      <Section surface="ink" className="pt-28 md:pt-36" contain={false}>
        <div className="shell">
          <Reveal>
            <Eyebrow index="01">Contact</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 max-w-4xl font-display text-display-lg">
              One address, one bench, one phone.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lede mt-8 max-w-2xl opacity-70">
              There is no call centre between you and the person who knows the
              stock. Ring the number below during working hours and you will
              reach the bench directly.
            </p>
          </Reveal>

          <RevealGroup
            className="mt-16 grid gap-px border-t border-bone/15 sm:grid-cols-2"
            stagger={0.08}
          >
            <RevealItem>
              <div className="border-b border-bone/15 py-10 sm:pr-12">
                <p className="eyebrow opacity-45">Telephone</p>
                <a
                  href={company.phoneHref}
                  className="mt-4 block font-display text-display-sm transition-opacity hover:opacity-60"
                >
                  {company.phone}
                </a>
                <p className="mt-4 text-sm opacity-55">
                  Monday to Saturday, 10:00 – 19:00 IST. Closed on public
                  holidays.
                </p>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="border-b border-bone/15 py-10 sm:pl-12">
                <p className="eyebrow opacity-45">Email</p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-4 block font-display text-display-sm break-all transition-opacity hover:opacity-60"
                >
                  {company.email}
                </a>
                <p className="mt-4 text-sm opacity-55">
                  Best route for specifications, certificates of analysis and
                  purchase orders.
                </p>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </Section>

      {/* Address and registration */}
      <Section>
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The works"
              eyebrowIndex="02"
              title="214 Mahavir Industrial Estate."
              lede="Station Road, Bhestan — at the edge of Surat's dyeing and printing belt. Goods are received and despatched from this address."
            />
            <address className="mt-10 text-sm leading-relaxed opacity-65 not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block font-mono text-spec-sm uppercase tracking-[0.11em] underline decoration-1 underline-offset-4 opacity-55 transition-opacity hover:opacity-100"
            >
              Open in maps
            </a>
            <div className="mt-12">
              <p className="eyebrow mb-4 opacity-45">Registration</p>
              <SpecTable specs={registration} />
            </div>
            <p className="mt-8 font-mono text-spec-sm opacity-40">
              {company.jurisdiction}
            </p>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden bg-bone-bright">
              <Picture
                name="facility-drums"
                alt="Rows of colour-coded chemical drums in a warehouse under shafts of daylight"
                className="block h-full w-full"
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* How an enquiry runs */}
      <Section surface="bone-bright">
        <div className="shell">
          <SectionHeading
            align="split"
            eyebrow="Enquiries"
            eyebrowIndex="03"
            title="How an enquiry actually runs."
            lede="No portal, no ticket number. Three steps between your first call and a drum on your floor."
          />
          <RevealGroup
            className="mt-16 grid gap-px bg-ink/10 sm:grid-cols-3"
            stagger={0.07}
          >
            {enquiry.map((step) => (
              <RevealItem key={step.n}>
                <article className="flex h-full flex-col bg-bone-bright p-8 md:p-10">
                  <p className="eyebrow opacity-45">{step.n}</p>
                  <h3 className="mt-4 font-display text-display-sm">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed opacity-65">
                    {step.body}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Which house to invoice */}
      <Section surface="indigo">
        <div className="shell">
          <SectionHeading
            align="split"
            eyebrow="Accounts"
            eyebrowIndex="04"
            title="Three houses, three sets of books."
            lede="Tell us which account you trade on and the invoice will come from the right house. If you are new, we will place you on the one that carries your grades."
          />
          <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-3" stagger={0.08}>
            {houses.map((house) => (
              <RevealItem key={house.code}>
                <article className="rule flex h-full flex-col border border-bone/15 p-8">
                  <p className="eyebrow opacity-45">
                    {house.code} · Est. {house.since}
                  </p>
                  <h3 className="mt-5 font-display text-display-sm">
                    {house.name}
                  </h3>
                  <p className="mt-2 text-sm opacity-55">{house.role}</p>
                  <p className="mt-auto pt-8 font-mono text-spec-sm tracking-tight opacity-40">
                    {house.gstin}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      {/* Applications served */}
      <Section>
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Scope"
              eyebrowIndex="05"
              title="Where our chemistry is used."
              lede="If your process is on this list, we almost certainly hold something for it."
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="rule grid border-t sm:grid-cols-2 sm:gap-x-12">
              {applications.map((app) => (
                <li
                  key={app}
                  className="rule border-b py-4 font-mono text-spec uppercase tracking-[0.11em] opacity-65"
                >
                  {app}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
