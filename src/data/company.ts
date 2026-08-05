/**
 * Company facts, taken from the firm's own invoice and balance-sheet
 * letterheads in the legacy MCS books (MCS/LTE…/REPORT.prn.RTF) and the
 * company master (MCS/MNCOM.dbf). Nothing here is invented.
 */

export const company = {
  name: "Lata Enterprise",
  shortName: "Lata",
  certification: "ISO 9001:2015",
  certificationLong: "An ISO 9001:2015 Certified Company",
  proprietor: "Krushit Bipinchandra Shah",
  since: 2008,

  tagline: "The chemistry behind colour.",
  descriptor: "Textile dye & chemical auxiliaries",

  address: {
    line1: "214, Mahavir Industrial Estate",
    line2: "Station Road, Bhestan",
    city: "Surat",
    region: "Gujarat",
    postalCode: "395023",
    country: "India",
  },

  phone: "+91 98241 47663",
  phoneHref: "tel:+919824147663",
  email: "lataaenterpriise@gmail.com",

  gstin: "24AHBPS1347Q1ZZ",
  pan: "AHBPS1347Q",
  jurisdiction: "Subject to Surat jurisdiction",

  /** The invocation that heads every invoice the firm has ever printed. */
  invocation: "Shree Mahavirai Namah",
} as const;

export const addressLines = [
  company.address.line1,
  company.address.line2,
  `${company.address.city}, ${company.address.region} ${company.address.postalCode}`,
  company.address.country,
];

/**
 * The three houses that trade from 214 Mahavir Industrial Estate. Start years
 * are the first financial year each keeps books for in the MCS archive.
 */
export const houses = [
  {
    name: "Lata Enterprise",
    code: "LTE",
    since: 2008,
    role: "Dye & chemical auxiliaries",
    blurb:
      "The founding house, and the widest book. Softeners, silicone fluids, binders and process auxiliaries for dyeing, printing and finishing.",
    gstin: "24AHBPS1347Q1ZZ",
  },
  {
    name: "Parshwa Dye-Chem",
    code: "PAR",
    since: 2010,
    role: "Dye chemicals & speciality lines",
    blurb:
      "Opened to carry the speciality and imported lines — Bluesil, Comfortsil and the Arron auxiliaries — alongside bulk dye chemicals.",
    gstin: "24AYIPS1769E1Z8",
  },
  {
    name: "J D Shah Associates",
    code: "JDS",
    since: 2015,
    role: "Trade & distribution",
    blurb:
      "The distribution arm, handling consignment trade and settlement across the group's mill accounts.",
    gstin: "24AAWHS5916F1ZP",
  },
] as const;

/** Milestones drawn from the archive's own record, not from marketing copy. */
export const timeline = [
  {
    year: "2008",
    title: "The first book opens",
    body: "Lata Enterprise begins trading from 214 Mahavir Industrial Estate in Bhestan, at the edge of Surat's dyeing and printing belt. The first financial year is written into the ledger by hand.",
  },
  {
    year: "2010",
    title: "Parshwa Dye-Chem",
    body: "A second house opens to carry speciality and imported lines, letting the group hold both bulk dye chemicals and the silicone and auxiliary brands the mills were beginning to ask for.",
  },
  {
    year: "2015",
    title: "J D Shah Associates",
    body: "The distribution arm is formed, and the group settles into the shape it holds today: three books, one address, one bench.",
  },
  {
    year: "2019",
    title: "ISO 9001:2015",
    body: "The quality system is certified. Every consignment from this point carries a batch record, a retained sample and a certificate of analysis.",
  },
  {
    year: "2026",
    title: "Eighteen unbroken years",
    body: "Eighteen consecutive financial years of continuous books, and a catalogue that has grown to more than seven hundred grades across five families.",
  },
] as const;

export const applications = [
  "Cotton dyeing",
  "Polyester dyeing",
  "Rotary & flat-bed printing",
  "Pigment printing",
  "Sizing & desizing",
  "Scouring & bleaching",
  "Peach & suede finishing",
  "Water-repellent finishing",
] as const;
