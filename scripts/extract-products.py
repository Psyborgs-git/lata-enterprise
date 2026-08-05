#!/usr/bin/env python3
"""Extract the product catalogue from the legacy MCS stock-item DBF files.

Reads QLY<ORG><FY>.dbf (the stock/quality item master) and emits a cleaned
JSON catalogue for the website.

Only descriptive fields are extracted — code, name, pack unit and HSN code.
Rates, MRP, stock levels and reorder points are deliberately left behind:
they are commercially sensitive and have no business being in a public bundle.

Usage:
    python3 scripts/extract-products.py
"""

from __future__ import annotations

import json
import re
import struct
import sys
import unicodedata
from dataclasses import dataclass, asdict
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
WEB_ROOT = Path(__file__).resolve().parents[1]
OUT_PATH = WEB_ROOT / "src" / "data" / "products.json"

SOURCES = [
    (REPO_ROOT / "MCS" / "LTE25" / "QLYLTE25.dbf", "Lata Enterprise"),
    (REPO_ROOT / "MCS" / "PAR25" / "QLYPAR25.dbf", "Parshwa Dye-Chem"),
]

WANTED = ("QC", "QN", "UN", "UN1", "UN2", "UN3", "HSNC")

# UN holds 1/2/3, selecting which of UN1..UN3 is the item's live unit. Each of
# those is a label plus an internal numeric code, e.g. "Kgs  732".
UNIT_LABELS = {
    "KGS": "kg",
    "KG": "kg",
    "LTR": "L",
    "LTRS": "L",
    "QNTY": "kg",
    "NOS": "nos",
    "PCS": "pcs",
    "MTR": "m",
    "MTS": "m",
    "DRUM": "drum",
    "BAG": "bag",
}


def resolve_unit(row: dict[str, str]) -> str:
    selector = clean_name(row.get("UN", "")) or "2"
    raw = clean_name(row.get(f"UN{selector}", "")) or clean_name(row.get("UN2", ""))
    label = re.match(r"([A-Za-z]+)", raw)
    if not label:
        return "kg"
    return UNIT_LABELS.get(label.group(1).upper(), label.group(1).lower())


@dataclass
class Field:
    name: str
    type: str
    length: int
    offset: int


def read_fields(data: bytes) -> list[Field]:
    fields: list[Field] = []
    offset = 1  # byte 0 of each record is the deletion flag
    cursor = 32
    while data[cursor] != 0x0D:
        raw = data[cursor : cursor + 11]
        name = raw.split(b"\x00")[0].decode("latin-1").strip()
        ftype = chr(data[cursor + 11])
        length = data[cursor + 16]
        fields.append(Field(name, ftype, length, offset))
        offset += length
        cursor += 32
    return fields


def read_dbf(path: Path) -> list[dict[str, str]]:
    data = path.read_bytes()
    _, _, _, _, count, header_len, rec_len = struct.unpack("<BBBBIHH", data[:12])
    fields = {f.name: f for f in read_fields(data) if f.name in WANTED}

    rows: list[dict[str, str]] = []
    for i in range(count):
        start = header_len + i * rec_len
        record = data[start : start + rec_len]
        if len(record) < rec_len or record[0:1] == b"*":  # deleted
            continue
        row = {
            name: record[f.offset : f.offset + f.length]
            .decode("latin-1")
            .strip()
            for name, f in fields.items()
        }
        rows.append(row)
    return rows


# --- Cleaning ---------------------------------------------------------------

# The operators typed names over 20 years, so casing and spacing are erratic.
# Normalise whitespace but preserve the trade names verbatim otherwise: these
# are real product identities that mills order by.
def clean_name(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = value.replace("\x00", " ")
    value = re.sub(r"\s+", " ", value).strip()
    value = value.strip(" .-_*/")
    return value


# Grade and chemistry markers that must never be lower-cased.
KEEP_UPPER = {
    "PVA", "PU", "MEK", "IPA", "DBP", "DOP", "EDC", "TEP", "HSB", "CST",
    "NV", "AB", "HL", "TD", "WR", "SP", "EF", "OA", "CS", "CB", "EX",
    "DI", "DC", "GE", "SF", "SM", "KS", "SE", "SB", "LX", "PMS", "OT",
    "CI", "RGN", "MCA", "RIF", "CWS", "FLW", "UNI", "CONC", "PLUS",
}


def titleize(value: str) -> str:
    """Present SHOUTED legacy names readably while keeping grade codes upper.

    Hyphenated compounds are handled part by part, so ANKITEX-HLA becomes
    Ankitex-HLA rather than Ankitex-hla.
    """

    def fix_part(part: str) -> str:
        if not part:
            return part
        # A token with a digit is a grade code — leave it exactly as typed.
        if re.search(r"\d", part):
            return part
        if part.upper() in KEEP_UPPER:
            return part.upper()
        # Short all-caps tokens are codes; longer ones are words.
        if part.isupper() and len(part) <= 3:
            return part
        if part.isupper():
            return part.capitalize()
        return part

    words = []
    for word in value.split(" "):
        if "-" in word:
            words.append("-".join(fix_part(p) for p in word.split("-")))
        else:
            words.append(fix_part(word))
    return " ".join(words)


def slugify(value: str) -> str:
    slug = value.lower()
    slug = re.sub(r"[^a-z0-9]+", "-", slug)
    return slug.strip("-")


# --- Family classification -------------------------------------------------

# The catalogue is organised into five families, each owning one pigment in the
# site's palette. Rules are evaluated in order and the first match wins, so the
# most specific signals are listed first.
#
# Trade names carry the signal here, not HSN: the mills order by brand name and
# the operators who typed these records used consistent naming per supplier
# (Wacker/Bluesil/Metroark are silicone houses, Rhodasurf/Lutensol/Noigen are
# surfactant houses, Bondex/Apcotex are binder houses).
FAMILY_RULES: list[tuple[str, str]] = [
    # Silicone fluids, emulsions and amino oils. Supplier trade names are the
    # strongest signal — these are all silicone houses.
    (
        r"SILICON|SIL(?=[A-Z\-]|$)|\bSI-|PDMS|SILOX|AMINO ?OIL|BASE ?OIL"
        r"|\bSF-?\d|WACKER|BLUESIL|RODOSIL|POWERSIL|METASIL|CATASIL|BODYSIL"
        r"|BODY ?SIL|METROARK|MAGNASOFT|SYLAST|VILCIL|ESTEEM-?\d+-?A"
        r"|MODFLUID|\bFLUID\b|DIMETH|HYDROPHOB|WATER ?REPELL|\bWR ?\d"
        r"|\bSM-?\d{3}|\bSLM\b",
        "silicones",
    ),
    # Softeners and hand/handle modifiers. Trade names concatenate freely
    # (SIGMASOFT, TRISOFT, TOYOFEEL) so these match as substrings.
    (
        r"SOFTNER|SOFTENER|SOFTNAR|SOFT|FEEL|TOUCH|HANDLE|\bBLOOM\b"
        r"|\bBODY-|CRUSH|BULKY|SILK|SUEDE|VELVET|PEACH|BOUNC|FIBROL"
        r"|CHIRITEX|DENISILK|TOYOTEX|MICRO ?EMUL",
        "softeners",
    ),
    # Polymers, binders and emulsions.
    (
        r"POLYMER|ACRYL|EMULSION|\bPVA\b|BIND(ER|AR)|LATEX|RESIN|\bPU\b"
        r"|URETHANE|BONDEX|APCOTEX|ACROMER|CELVOL|ACRODET|\bBOND\b|VINYL"
        r"|STYRENE|COPOLY|THICKEN|ANTPIL|ANTI ?PIL|EVATEX|CELLOSE|CELLULOSE"
        r"|POLEYSOL|POLYSOL",
        "polymers",
    ),
    # Solvents, acids and bulk reagents. Checked before auxiliaries because a
    # named solvent is a harder fact than a fuzzy auxiliary keyword.
    (
        r"SOLVENT|THINNER|GLYCOL|ALCOHOL|ACETATE|ACETONE|BENZ|TOLU|XYLE"
        r"|\bMEK\b|CELLOSOLVE|CYCLOHEX|KETONE|\bC\.?M\.?K\b|ACID|CAUSTIC"
        r"|\bSODA\b|SODIUM|ALKALI|PEROXIDE|BLEACH|\bSALT\b|SULPH|SULFA"
        r"|CHLOR|AMMONI|UREA|\bWATER\b|SALICYLATE|SLURY|SLURRY|PHENOL"
        r"|OCTANOL|PHTHAL|PHAHL|\bIPA\b|\bTEP\b|\bEDC\b|\bDOP\b|\bDBP\b"
        r"|D\.B\.P|OCTYL|BUTYL|PARAFFIN|TEXTILE OIL",
        "solvents",
    ),
    # Surfactants, wetting agents, defoamers and process auxiliaries.
    (
        r"SURF|RHODASURF|LUTENSOL|NOIGEN|\bPOE\b|ALPHOX|NONYL|ETHOXYL"
        r"|WETTING|\bWET\b|COWET|REWET|CIZOWET|SCOUR|DETERG|EMULSIF"
        r"|ANTIFOAM|ANTI ?FOAM|DEFOAM|DEFORMER|\bAF-?\d|\bAFE-?\d|FOAM"
        r"|LEVELL|DYELEV|DISPERS|SEQUEST|CHELAT|ANTISTATIC|RAJNONIC"
        r"|FINISH|ANKITEX|CLEANTEX|MODFINISH|VISITEX|AMPLIFY|EXCEL|LUBE"
        r"|STIFF|AQUA|ARRON|BUFF|\bBUF\b|\bLBSA?\b|SNOWMOL|NIRAMOL"
        r"|NEVALIN|NEBUPIL|LIZALINE|FORNAX|LAQURE|TEXFIN|AMITON",
        "auxiliaries",
    ),
]

FALLBACK_FAMILY = "auxiliaries"

# HSN is the tiebreaker when a trade name is a bare code like "BS-55".
HSN_RULES: list[tuple[str, str]] = [
    ("3910", "silicones"),
    ("3208", "polymers"),
    ("3906", "polymers"),
    ("3905", "polymers"),
    ("3902", "polymers"),
    ("3903", "polymers"),
    ("2915", "solvents"),
    ("2905", "solvents"),
    ("2914", "solvents"),
    ("2707", "solvents"),
    ("2806", "solvents"),
    ("2807", "solvents"),
    ("2836", "solvents"),
    ("2841", "solvents"),
    ("3402", "auxiliaries"),
    ("3809", "auxiliaries"),
]


def classify(name: str, hsn: str) -> tuple[str, str]:
    """Return (family, how) where `how` is name | hsn | fallback."""
    upper = name.upper()
    for pattern, family in FAMILY_RULES:
        if re.search(pattern, upper):
            return family, "name"
    for prefix, family in HSN_RULES:
        if hsn.startswith(prefix):
            return family, "hsn"
    return FALLBACK_FAMILY, "fallback"


# Packaging, consumables and ledger artefacts that live in the same master but
# are not products anyone would browse.
NOISE = re.compile(
    r"^(X+|-+|\.+|TEST|DUMMY|OPENING|N/?A|NIL|OTHER|MISC|ROUND ?OFF|\d+"
    r"|BOTTLE|BOX|CARTON|DRUM|CAN|BAG|LABEL|STICKER|TAPE|CAP|SEAL"
    r"|PRODUCT|SAMPLE|FREIGHT|TRANSPORT|LABOUR|SCRAP|RENT|EXPENSE)$",
    re.I,
)

# Rows describing packaging, hardware or consumables rather than chemistry.
PACKAGING = re.compile(
    r"\bBOTTLE\b|WITH CAP|EMPTY |CARBOY|JERRY ?CAN|\bBARREL\b|PACKING"
    r"|REPROSES|ROCKET$|^\d+\s*(KG|LTR|LITER|LITRE)\b|SPANNER|\bNUT\b"
    r"|\bBOLT\b|GASKET|\bPIPE\b|\bVALVE\b",
    re.I,
)


def is_real_product(name: str) -> bool:
    if len(name) < 3:
        return False
    if NOISE.match(name):
        return False
    if PACKAGING.search(name):
        return False
    if not re.search(r"[A-Za-z]", name):
        return False
    # Require at least two letters — filters stray codes like "O" or "P 3".
    if len(re.findall(r"[A-Za-z]", name)) < 2:
        return False
    return True


def main() -> None:
    report = "--report" in sys.argv
    seen: dict[str, dict] = {}
    how_counts: dict[str, int] = {}
    unmatched: list[str] = []

    for path, house in SOURCES:
        if not path.exists():
            print(f"  skip (missing): {path}")
            continue
        rows = read_dbf(path)
        kept = 0
        for row in rows:
            name = clean_name(row.get("QN", ""))
            if not is_real_product(name):
                continue

            hsn = clean_name(row.get("HSNC", ""))
            slug = slugify(name)
            if not slug or slug in seen:
                continue

            family, how = classify(name, hsn)
            how_counts[how] = how_counts.get(how, 0) + 1
            if how == "fallback":
                unmatched.append(f"{name}  [hsn={hsn or '-'}]")

            seen[slug] = {
                "slug": slug,
                "code": clean_name(row.get("QC", "")),
                "name": name,
                "display": titleize(name),
                "family": family,
                "hsn": hsn or None,
                "unit": resolve_unit(row),
                "house": house,
            }
            kept += 1
        print(f"  {path.name}: {len(rows)} rows -> {kept} products")

    catalogue = sorted(seen.values(), key=lambda p: p["name"])

    by_family: dict[str, int] = {}
    for item in catalogue:
        by_family[item["family"]] = by_family.get(item["family"], 0) + 1

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(catalogue, indent=2, ensure_ascii=False) + "\n")

    print(f"\n  wrote {len(catalogue)} products -> {OUT_PATH.relative_to(WEB_ROOT)}")
    for family, n in sorted(by_family.items(), key=lambda kv: -kv[1]):
        print(f"    {family:<12} {n}")

    total = sum(how_counts.values()) or 1
    print("\n  classified by:")
    for how, n in sorted(how_counts.items(), key=lambda kv: -kv[1]):
        print(f"    {how:<10} {n:>4}  ({n * 100 // total}%)")

    if report and unmatched:
        print(f"\n  --- {len(unmatched)} unmatched ---")
        for name in unmatched:
            print(f"    {name}")


if __name__ == "__main__":
    main()
