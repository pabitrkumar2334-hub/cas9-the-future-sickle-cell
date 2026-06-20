from __future__ import annotations

import csv
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
FASTA_PATH = ROOT / "data" / "hbb_nm_000518_5.fasta"
OUTPUT_PATH = ROOT / "outputs" / "grna_candidates_local_scan.csv"


def read_fasta(path: Path) -> tuple[str, str]:
    header = ""
    parts: list[str] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith(">"):
            header = line[1:]
        else:
            parts.append(line.upper())
    return header, "".join(parts)


def reverse_complement(seq: str) -> str:
    table = str.maketrans("ACGT", "TGCA")
    return seq.translate(table)[::-1]


def gc_percent(seq: str) -> float:
    return round((seq.count("G") + seq.count("C")) / len(seq) * 100, 1)


def scan_spcas9(seq: str) -> list[dict[str, object]]:
    candidates: list[dict[str, object]] = []

    # Plus strand: 20 nt protospacer immediately upstream of NGG PAM.
    for pam_start in range(20, len(seq) - 2):
        pam = seq[pam_start : pam_start + 3]
        if len(pam) == 3 and pam[1:] == "GG":
            guide = seq[pam_start - 20 : pam_start]
            candidates.append(
                {
                    "candidate_id": f"HBB_plus_{pam_start - 19}",
                    "strand": "+",
                    "start_1based": pam_start - 19,
                    "end_1based": pam_start,
                    "guide_20nt": guide,
                    "pam": pam,
                    "gc_percent": gc_percent(guide),
                    "note": "Local sequence scan only; validate in CHOPCHOP/Cas-OFFinder against GRCh38.",
                }
            )

    # Minus strand: CCN on the plus strand corresponds to NGG PAM on the reverse strand.
    for pam_start in range(0, len(seq) - 22):
        genomic_pam = seq[pam_start : pam_start + 3]
        if len(genomic_pam) == 3 and genomic_pam[:2] == "CC":
            protospacer_plus = seq[pam_start + 3 : pam_start + 23]
            guide = reverse_complement(protospacer_plus)
            pam = reverse_complement(genomic_pam)
            candidates.append(
                {
                    "candidate_id": f"HBB_minus_{pam_start + 4}",
                    "strand": "-",
                    "start_1based": pam_start + 4,
                    "end_1based": pam_start + 23,
                    "guide_20nt": guide,
                    "pam": pam,
                    "gc_percent": gc_percent(guide),
                    "note": "Local sequence scan only; validate in CHOPCHOP/Cas-OFFinder against GRCh38.",
                }
            )

    candidates.sort(key=lambda row: (abs(float(row["gc_percent"]) - 50), row["candidate_id"]))
    return candidates


def main() -> None:
    header, seq = read_fasta(FASTA_PATH)
    candidates = scan_spcas9(seq)
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with OUTPUT_PATH.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=[
                "rank_by_gc_balance",
                "candidate_id",
                "strand",
                "start_1based",
                "end_1based",
                "guide_20nt",
                "pam",
                "gc_percent",
                "note",
            ],
        )
        writer.writeheader()
        for rank, row in enumerate(candidates, start=1):
            writer.writerow({"rank_by_gc_balance": rank, **row})

    print(f"Source: {header}")
    print(f"Sequence length: {len(seq)} nt")
    print(f"Candidate guides written: {len(candidates)}")
    print(f"Output: {OUTPUT_PATH}")


if __name__ == "__main__":
    main()

