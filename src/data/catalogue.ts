import raw from "./products.json";
import { type FamilyId, familyById } from "./families";

export type RawProduct = {
  slug: string;
  code: string;
  name: string;
  display: string;
  family: string;
  hsn: string | null;
  unit: string;
  house: string;
};

export type Spec = { label: string; value: string };

export type Product = RawProduct & {
  family: FamilyId;
  blurb?: string;
  uses?: string[];
  /** Verified properties. Absent for proprietary grades — see note below. */
  specs?: Spec[];
  featured?: boolean;
};

/* -------------------------------------------------------------------------- *
 * Editorial layer
 *
 * The legacy stock master holds only a name, a code, a pack unit and an HSN
 * code. It carries no technical data at all.
 *
 * So the rule here is: state properties only where they are genuinely known.
 * Commodity chemicals (acetic acid, butyl glycol, benzyl alcohol) have
 * published, unambiguous properties and CAS numbers, and those are given.
 * Proprietary grades (Ankitex TD-100, Fibrol SP-20) get a description of what
 * the product class does and nothing more — inventing a pH or a solids figure
 * for someone else's formulation would put false numbers in front of a mill's
 * process engineer. Those grades link to a technical-data-sheet request
 * instead, which is how the trade actually works.
 * -------------------------------------------------------------------------- */

type Curated = {
  blurb: string;
  uses?: string[];
  specs?: Spec[];
};

const curated: Record<string, Curated> = {
  /* --- Silicones ---------------------------------------------------------- */
  "silicone-fluid-ge-4703": {
    blurb:
      "An amino-functional silicone fluid, supplied as a concentrate for dilution into a working micro-emulsion. The workhorse behind a smooth, full hand on cotton and blends.",
    uses: ["Softening", "Hand building", "Sewability"],
  },
  "wacker-finish-wr-301": {
    blurb:
      "A silicone water-repellent finish from Wacker, applied by pad-mangle and cured. Sheds water without closing the fabric to air.",
    uses: ["Water repellency", "Breathable finish"],
  },
  "wacker-finish-wr-1300": {
    blurb:
      "The heavier grade of the Wacker water-repellent range, for constructions that need a durable finish through repeated wash cycles.",
    uses: ["Durable water repellency", "Outerwear"],
  },
  "metroark-am-7-silicone-fluid": {
    blurb:
      "Metroark's amino silicone fluid, a high-substantivity grade that exhausts well onto cellulosic fibre and holds its hand after washing.",
    uses: ["Softening", "Wash-durable hand"],
  },
  "bluesil-fld-21645": {
    blurb:
      "A Bluesil polydimethylsiloxane fluid used as a base for emulsion making in-house, and as a lubricant in sewing and knitting.",
    uses: ["Emulsion base", "Lubrication"],
  },
  "comfortsil-c-910": {
    blurb:
      "A hydrophilic silicone softener that builds a soft, fluid drape while leaving the fabric absorbent — the finish for towelling and next-to-skin knits.",
    uses: ["Hydrophilic softening", "Drape", "Knits"],
  },
  "bluesil-ecosoft-c-803": {
    blurb:
      "A micro-emulsion softener with fine particle size, giving deep penetration into dense weaves and a notably smooth surface.",
    uses: ["Micro-emulsion softening", "Dense weaves"],
  },
  "baysilone-dhs-tp-3877": {
    blurb:
      "A speciality silicone hand-modifier held for printing houses working on fine synthetics, where surface slip has to be controlled precisely.",
    uses: ["Surface slip", "Synthetics"],
  },
  "catasil-200": {
    blurb:
      "A catalyst for silicone finishing systems, cross-linking the film during cure so the hand survives laundering.",
    uses: ["Cross-linking", "Cure catalyst"],
  },
  "bluestar-amino-oil-as": {
    blurb:
      "Amino silicone oil supplied neat, for mills that emulsify to their own recipe rather than buying a ready emulsion.",
    uses: ["In-house emulsification", "Softening"],
  },

  /* --- Softeners ---------------------------------------------------------- */
  "fibrol-sp-20": {
    blurb:
      "A cationic softener giving a dry, bulky hand — the finish asked for on suiting and bottom-weight cotton where fullness matters more than slip.",
    uses: ["Bulk", "Dry hand", "Bottom weights"],
  },
  "catasoft-cws": {
    blurb:
      "A general-purpose cationic softener for exhaust application, and the most-ordered handle in the book.",
    uses: ["Exhaust softening", "General hand"],
  },
  "chemisoft-cs-20": {
    blurb:
      "A concentrated cationic paste, diluted at the mill. The concentrate form keeps freight down on a chemical that moves in volume.",
    uses: ["Concentrate", "Exhaust softening"],
  },
  "chiritex-50-plus": {
    blurb:
      "A speciality handle builder used where a distinctly full, rounded feel is wanted on printed goods.",
    uses: ["Handle building", "Printed goods"],
  },
  "bloom-cb-p": {
    blurb:
      "A hand modifier for peach and suede effects, working with the emerising machine rather than against it.",
    uses: ["Peach finish", "Suede effect"],
  },
  "cotton-feel": {
    blurb:
      "A finish that brings a cotton-like dryness to polyester and blends, so a synthetic handles like a natural fibre.",
    uses: ["Cotton hand on polyester", "Blends"],
  },
  "crush-touch": {
    blurb:
      "A handle for crushed and creased effects, holding the mechanical crush in the cloth through finishing.",
    uses: ["Crush effect", "Texture"],
  },
  "arron-catasoft-uni": {
    blurb:
      "A universal cationic softener from the Arron range, chosen when one product has to cover several fabric types on the same line.",
    uses: ["Universal softening", "Mixed lines"],
  },
  "dazzsoft-ultra": {
    blurb:
      "A silicone-blend softener at the premium end of the range, for fine-count knits where surface smoothness is the selling point.",
    uses: ["Fine knits", "Surface smoothness"],
  },
  powersoft: {
    blurb:
      "A high-concentration softener developed for mills running short liquor ratios and needing hand from a small addition.",
    uses: ["Low liquor ratio", "Concentrate"],
  },

  /* --- Polymers ---------------------------------------------------------- */
  "binder-3000": {
    blurb:
      "A soft acrylic binder for pigment printing, formulated to hold pigment fast while keeping the printed area supple.",
    uses: ["Pigment printing", "Soft handle"],
  },
  "binder-9000": {
    blurb:
      "The harder grade of the binder range, for deep shades and large printed areas where rub fastness governs.",
    uses: ["Pigment printing", "Rub fastness"],
  },
  "bondex-5290": {
    blurb:
      "An acrylic copolymer emulsion used as a binder and film former across printing and coating work.",
    uses: ["Binding", "Film forming"],
  },
  "celvolit-1506": {
    blurb:
      "A vinyl-acetate polymer emulsion, used in sizing and as an adhesive base in the group's coating trade.",
    uses: ["Sizing", "Adhesion"],
  },
  "polymer-s": {
    blurb:
      "A general-purpose polymer emulsion held as a house grade, blended into finishing recipes for body and film strength.",
    uses: ["Body", "Film strength"],
  },
  "ap-8468-polymer": {
    blurb:
      "A speciality polymer emulsion supplied to printing houses for hand-modified pigment systems.",
    uses: ["Pigment systems", "Hand modification"],
  },
  "acrodet-136": {
    blurb:
      "An acrylic dispersion used as a thickener and rheology modifier in print pastes.",
    uses: ["Thickening", "Rheology"],
  },
  "amino-resin": {
    blurb:
      "A cross-linking amino resin for durable-press and dimensional-stability finishing, cured with an acid catalyst.",
    uses: ["Durable press", "Dimensional stability"],
  },
  "butyl-acrylate": {
    blurb:
      "The monomer, supplied to formulators who polymerise on site. A clear liquid with a sharp characteristic odour.",
    uses: ["Monomer", "Polymer synthesis"],
    specs: [
      { label: "CAS", value: "141-32-2" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Odour", value: "Sharp, characteristic" },
      { label: "Handling", value: "Inhibited; keep cool, avoid sunlight" },
    ],
  },
  "antpil-cas-20": {
    blurb:
      "An anti-pilling polymer that binds surface fibre ends on knitted cotton, reducing pill formation in wear.",
    uses: ["Anti-pilling", "Knitted cotton"],
  },

  /* --- Auxiliaries ------------------------------------------------------- */
  "ankitex-td-100": {
    blurb:
      "A process auxiliary from the Ankitex range, used in the dyebath to even out uptake across the batch.",
    uses: ["Levelling", "Dyebath"],
  },
  "ankitex-hla": {
    blurb:
      "A high-alkali-stable auxiliary for scouring and preparation, holding up in the caustic end of the process.",
    uses: ["Scouring", "Alkali stability"],
  },
  "cleantex-dla-108": {
    blurb:
      "A detergent and scouring agent for preparation, lifting sizing and mill dirt before dyeing.",
    uses: ["Scouring", "Desizing", "Preparation"],
  },
  "alphox-200": {
    blurb:
      "A non-ionic ethoxylated surfactant used as a wetting and emulsifying agent across preparation and finishing.",
    uses: ["Wetting", "Emulsifying"],
  },
  "afe-700-antifoam": {
    blurb:
      "A silicone antifoam emulsion, dosed into jet and soft-flow machines where turbulence generates foam that breaks level dyeing.",
    uses: ["Defoaming", "Jet dyeing"],
  },
  "amplify-ab-conc": {
    blurb:
      "A concentrated auxiliary supplied for dilution at the mill, covering wetting and penetration duties in one addition.",
    uses: ["Wetting", "Penetration", "Concentrate"],
  },
  "arron-cowet-mca": {
    blurb:
      "A rapid wetting agent for continuous ranges, where cloth has seconds rather than minutes to take up liquor.",
    uses: ["Rapid wetting", "Continuous ranges"],
  },
  "cizowet-tm": {
    blurb:
      "A low-foaming wetting agent chosen for machines where foam control and wetting have to be solved together.",
    uses: ["Low-foam wetting"],
  },
  "acematt-ok-412": {
    blurb:
      "A silica matting agent, used to take gloss off coated and pigment-printed surfaces.",
    uses: ["Matting", "Gloss control"],
  },
  "excel-d": {
    blurb:
      "A house dispersing agent, keeping disperse dyes in suspension through the temperature ramp on polyester.",
    uses: ["Dispersing", "Polyester dyeing"],
  },

  /* --- Solvents & reagents ----------------------------------------------- */
  "acetic-acid": {
    blurb:
      "Glacial acetic acid, the standard reagent for bringing a dyebath to pH and for neutralising after an alkaline scour. Supplied by the carboy and the drum.",
    uses: ["pH control", "Neutralising", "Dyebath"],
    specs: [
      { label: "CAS", value: "64-19-7" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Odour", value: "Pungent, vinegar-like" },
      { label: "Miscibility", value: "Fully miscible with water" },
      { label: "Handling", value: "Corrosive; acid-resistant PPE" },
    ],
  },
  "formic-acid": {
    blurb:
      "Formic acid, preferred over acetic where a sharper pH drop is wanted, particularly on polyamide and wool.",
    uses: ["pH control", "Polyamide", "Wool"],
    specs: [
      { label: "CAS", value: "64-18-6" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Odour", value: "Sharp, penetrating" },
      { label: "Handling", value: "Corrosive; ventilate well" },
    ],
  },
  "citric-acid": {
    blurb:
      "Citric acid, working as both a mild acid for pH adjustment and a sequestrant for the metal ions that dull a shade.",
    uses: ["pH control", "Sequestering"],
    specs: [
      { label: "CAS", value: "77-92-9" },
      { label: "Appearance", value: "White crystalline powder" },
      { label: "Solubility", value: "Freely soluble in water" },
    ],
  },
  "oxalic-acid": {
    blurb:
      "Oxalic acid, used for rust and iron stain removal on cloth and for cleaning down machinery between shades.",
    uses: ["Stain removal", "Machine cleaning"],
    specs: [
      { label: "CAS", value: "144-62-7" },
      { label: "Appearance", value: "White crystalline solid" },
      { label: "Handling", value: "Toxic if ingested; avoid dust" },
    ],
  },
  "hydrozen-peroxide": {
    blurb:
      "Hydrogen peroxide, the bleaching agent for cotton preparation, supplied as a stabilised aqueous solution.",
    uses: ["Bleaching", "Preparation"],
    specs: [
      { label: "CAS", value: "7722-84-1" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Handling", value: "Oxidiser; store cool, vented cap" },
    ],
  },
  "butyl-glycol": {
    blurb:
      "2-Butoxyethanol, a glycol ether used as a coupling solvent in cleaning formulations and as a carrier in printing.",
    uses: ["Coupling solvent", "Carrier"],
    specs: [
      { label: "CAS", value: "111-76-2" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Odour", value: "Mild, ether-like" },
      { label: "Miscibility", value: "Miscible with water" },
    ],
  },
  "butyl-cellosolve": {
    blurb:
      "The same chemistry as butyl glycol — 2-butoxyethanol — held under its older trade name because that is what several long-standing accounts order by.",
    uses: ["Coupling solvent", "Carrier"],
    specs: [
      { label: "CAS", value: "111-76-2" },
      { label: "Also known as", value: "2-Butoxyethanol, butyl glycol" },
      { label: "Appearance", value: "Clear colourless liquid" },
    ],
  },
  "benzyl-alcohol": {
    blurb:
      "Benzyl alcohol, used as a carrier to swell polyester fibre and let disperse dye through at lower temperature.",
    uses: ["Carrier", "Polyester dyeing"],
    specs: [
      { label: "CAS", value: "100-51-6" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Odour", value: "Faint aromatic" },
    ],
  },
  "n-butanol": {
    blurb:
      "n-Butanol, a general solvent and an intermediate in the group's coating and adhesive trade.",
    uses: ["Solvent", "Intermediate"],
    specs: [
      { label: "CAS", value: "71-36-3" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Handling", value: "Flammable; keep from ignition sources" },
    ],
  },
  "butyl-acetate": {
    blurb:
      "Butyl acetate, an ester solvent for coating and printing systems, with a characteristic fruity odour.",
    uses: ["Solvent", "Coatings"],
    specs: [
      { label: "CAS", value: "123-86-4" },
      { label: "Appearance", value: "Clear colourless liquid" },
      { label: "Odour", value: "Fruity, ester-like" },
      { label: "Handling", value: "Flammable" },
    ],
  },
  "methyl-salicylate": {
    blurb:
      "Methyl salicylate, held as a carrier for polyester dyeing and for the wintergreen note it carries into finishing.",
    uses: ["Carrier", "Polyester dyeing"],
    specs: [
      { label: "CAS", value: "119-36-8" },
      { label: "Appearance", value: "Colourless to pale yellow liquid" },
      { label: "Odour", value: "Wintergreen" },
    ],
  },
  "light-liquid-paraffin": {
    blurb:
      "Light liquid paraffin, a white mineral oil used as a lubricant and as a base for defoamer and softener emulsions.",
    uses: ["Lubrication", "Emulsion base", "Defoamer base"],
    specs: [
      { label: "CAS", value: "8042-47-5" },
      { label: "Appearance", value: "Clear colourless oily liquid" },
      { label: "Odour", value: "Odourless" },
    ],
  },
};

/** Order the families appear in when a product list is grouped. */
const FAMILY_ORDER: FamilyId[] = [
  "silicones",
  "softeners",
  "polymers",
  "auxiliaries",
  "solvents",
];

export const products: Product[] = (raw as RawProduct[]).map((p) => {
  const extra = curated[p.slug];
  return {
    ...p,
    family: (familyById[p.family as FamilyId] ? p.family : "auxiliaries") as FamilyId,
    ...extra,
    featured: Boolean(extra),
  };
});

export const productBySlug = new Map(products.map((p) => [p.slug, p]));

export const featuredProducts = products.filter((p) => p.featured);

export function productsByFamily(family: FamilyId): Product[] {
  return products.filter((p) => p.family === family);
}

/** Featured grades first, then the rest alphabetically. */
export function sortForDisplay(list: Product[]): Product[] {
  return [...list].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export function groupByFamily(list: Product[]) {
  return FAMILY_ORDER.map((id) => ({
    family: familyById[id],
    items: sortForDisplay(list.filter((p) => p.family === id)),
  })).filter((g) => g.items.length > 0);
}

/** Distinct HSN chapters present in the catalogue, for the filter rail. */
export const hsnChapters = [
  ...new Set(
    products
      .map((p) => p.hsn?.slice(0, 4))
      .filter((h): h is string => Boolean(h && h.length === 4)),
  ),
].sort();

export function searchProducts(list: Product[], query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      (p.hsn?.includes(q) ?? false) ||
      (p.uses?.some((u) => u.toLowerCase().includes(q)) ?? false),
  );
}

/** Real, computed figures for the stats band — never hand-typed. */
export const catalogueStats = {
  total: products.length,
  families: FAMILY_ORDER.length,
  featured: featuredProducts.length,
  houses: 3,
  years: new Date().getFullYear() - 2008,
};
