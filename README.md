# Cas9 The Future (Sickle Cell)

This is a portfolio-ready, no-lab CRISPR bioinformatics project focused on the human HBB gene and sickle cell disease.

Important: this is an educational computational project only. It is not a therapeutic design, clinical recommendation, wet-lab protocol, or substitute for validated CRISPR design tools and expert review.

## What This Project Does

This project shows a beginner-friendly CRISPR-Cas9 guide RNA design workflow:

1. Uses the human HBB reference sequence from NCBI.
2. Scans the sequence for SpCas9-compatible PAM sites.
3. Generates possible 20-base guide RNA candidates.
4. Calculates GC content for each candidate.
5. Exports candidate guides into a CSV table.
6. Presents the results in a simple futuristic local website.
7. Prepares the next validation steps for CHOPCHOP, Benchling, and Cas-OFFinder.

In short: it combines biology, Python, data analysis, and scientific communication.

## Contents

- `data/hbb_nm_000518_5.fasta` - HBB RefSeq mRNA FASTA retrieved from NCBI.
- `scripts/scan_spcas9_pams.py` - reproducible local scan for SpCas9-compatible NGG/CCN PAM-adjacent candidates.
- `outputs/grna_candidates_local_scan.csv` - generated candidate guide table from the local scan.
- `outputs/off_target_analysis_template.csv` - table template for Cas-OFFinder or CHOPCHOP off-target results.
- `report/crispr_hbb_case_study.md` - editable case study report draft.
- `report/linkedin_and_resume_copy.md` - LinkedIn post and resume bullet draft.
- `presentation/slide_outline.md` - 5-slide presentation outline.
- `visuals/crispr_workflow.svg` - workflow diagram.
- `notes/manual_tool_steps.md` - exact steps to run NCBI, CHOPCHOP, Benchling, and Cas-OFFinder manually.

## Quick Start

Run the local PAM scan:

```powershell
python scripts/scan_spcas9_pams.py
```

Run the website locally:

```powershell
python -m http.server 8765
```

Open:

```text
http://localhost:8765/site/index.html
```

Then complete the external validation steps in `notes/manual_tool_steps.md`:

1. Submit the HBB sequence or HBB gene target to CHOPCHOP.
2. Export top guide RNA results.
3. Run top candidates through Cas-OFFinder against human GRCh38.
4. Replace the placeholder/local-scan values in the report with exported tool results and screenshots.

## Source Notes

- NCBI Gene: HBB, Gene ID 3043.
- NCBI RefSeq mRNA used here: NM_000518.5.
- FDA approved CASGEVY for sickle cell disease on December 8, 2023; it edits patient hematopoietic stem cells using CRISPR/Cas9 and is not a direct HBB repair product.

## Suggested GitHub Repository Name

Use this GitHub-safe repository slug:

```text
cas9-the-future-sickle-cell
```

Use this display title in the repository description:

```text
Cas9 The Future (Sickle Cell): an educational CRISPR-Cas9 guide RNA design project for HBB.
```

## GitHub Pages

After uploading this project to GitHub, enable Pages using:

```text
Settings -> Pages -> Deploy from a branch -> main -> /root
```

Then the site will be available at:

```text
https://YOUR-USERNAME.github.io/cas9-the-future-sickle-cell/site/
```
