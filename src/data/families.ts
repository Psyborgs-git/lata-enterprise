export type FamilyId =
  | "silicones"
  | "softeners"
  | "polymers"
  | "auxiliaries"
  | "solvents";

export type Family = {
  id: FamilyId;
  /** Two-digit index used as a mono prefix throughout the site. */
  index: string;
  name: string;
  shortName: string;
  /** One line for cards and nav. */
  summary: string;
  /** Two or three sentences for the family header. */
  body: string;
  /** Pigment token — drives the accent for every surface tied to this family. */
  pigment: string;
  /** Tailwind classes, pre-composed so cards stay declarative. */
  classes: {
    text: string;
    bg: string;
    bgSoft: string;
    border: string;
    ring: string;
  };
  render: string;
  typicalHsn: string;
  uses: string[];
};

export const families: Family[] = [
  {
    id: "silicones",
    index: "01",
    name: "Silicone Fluids & Emulsions",
    shortName: "Silicones",
    summary: "Amino, hydrophilic and micro-emulsion fluids for hand and drape.",
    body: "The heart of the book. Amino-functional and hydrophilic fluids, micro-emulsions and water-repellent finishes — from Wacker, Bluesil, Comfortsil and Metroark — held in grades from 100 to 4000 cSt.",
    pigment: "steel",
    classes: {
      text: "text-pigment-steel",
      bg: "bg-pigment-steel",
      bgSoft: "bg-pigment-steel/8",
      border: "border-pigment-steel/30",
      ring: "ring-pigment-steel",
    },
    render: "/renders/family-silicones",
    typicalHsn: "3910",
    uses: ["Softening", "Water repellency", "Drape", "Sewability"],
  },
  {
    id: "softeners",
    index: "02",
    name: "Softeners & Handle Modifiers",
    shortName: "Softeners",
    summary: "Cationic, non-ionic and speciality handles from crisp to buttery.",
    body: "Every register of hand a mill might ask for. Cationic and non-ionic softeners, peach and suede handles, bulk and crush effects — the Fibrol, Catasoft and Chiritex lines among them.",
    pigment: "viridian",
    classes: {
      text: "text-pigment-viridian",
      bg: "bg-pigment-viridian",
      bgSoft: "bg-pigment-viridian/8",
      border: "border-pigment-viridian/30",
      ring: "ring-pigment-viridian",
    },
    render: "/renders/family-softeners",
    typicalHsn: "3809",
    uses: ["Hand building", "Peach finish", "Bulk", "Anti-pilling"],
  },
  {
    id: "polymers",
    index: "03",
    name: "Polymers & Binders",
    shortName: "Polymers",
    summary: "Acrylic and vinyl binders, thickeners and print emulsions.",
    body: "Acrylic and vinyl-acetate binders for pigment printing, film formers, thickeners and anti-pilling polymers. The Bondex, Binder and Celvolit grades that hold pigment to cloth.",
    pigment: "violet",
    classes: {
      text: "text-pigment-violet",
      bg: "bg-pigment-violet",
      bgSoft: "bg-pigment-violet/8",
      border: "border-pigment-violet/30",
      ring: "ring-pigment-violet",
    },
    render: "/renders/family-polymers",
    typicalHsn: "3906",
    uses: ["Pigment printing", "Film forming", "Thickening", "Anti-pilling"],
  },
  {
    id: "auxiliaries",
    index: "04",
    name: "Surfactants & Process Auxiliaries",
    shortName: "Auxiliaries",
    summary: "Wetting, scouring, levelling, dispersing and antifoam agents.",
    body: "The working chemistry of the dyehouse. Wetting and rewetting agents, scouring detergents, levelling and dispersing agents, sequestrants and antifoams — the largest and most varied part of the catalogue.",
    pigment: "amber",
    classes: {
      text: "text-pigment-amber",
      bg: "bg-pigment-amber",
      bgSoft: "bg-pigment-amber/8",
      border: "border-pigment-amber/30",
      ring: "ring-pigment-amber",
    },
    render: "/renders/family-auxiliaries",
    typicalHsn: "3809",
    uses: ["Wetting", "Scouring", "Levelling", "Defoaming"],
  },
  {
    id: "solvents",
    index: "05",
    name: "Solvents & Reagents",
    shortName: "Solvents",
    summary: "Glycol ethers, esters, alcohols and bulk process acids.",
    body: "Bulk commodity chemistry supplied by the drum and the tanker. Glycol ethers, acetates and alcohols, acetic and formic acid, peroxide and caustic — the reagents a dyehouse consumes by weight.",
    pigment: "rose",
    classes: {
      text: "text-pigment-rose",
      bg: "bg-pigment-rose",
      bgSoft: "bg-pigment-rose/8",
      border: "border-pigment-rose/30",
      ring: "ring-pigment-rose",
    },
    render: "/renders/family-solvents",
    typicalHsn: "2915",
    uses: ["pH control", "Bleaching", "Solvency", "Stripping"],
  },
];

export const familyById = Object.fromEntries(
  families.map((f) => [f.id, f]),
) as Record<FamilyId, Family>;

export function getFamily(id: string): Family | undefined {
  return familyById[id as FamilyId];
}
