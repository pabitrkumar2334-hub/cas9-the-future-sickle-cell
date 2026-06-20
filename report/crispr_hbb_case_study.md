# Simulated CRISPR-Cas9 Gene Editing for Sickle Cell Disease Using HBB Bioinformatics

## Objective

This project demonstrates a no-lab CRISPR-Cas9 design workflow for sickle cell disease using the human HBB gene as an educational target. Sickle cell disease is caused by pathogenic variants in beta-globin, including the classic Glu6Val substitution. The goal of this portfolio project is to retrieve an HBB reference sequence, identify candidate SpCas9 guide RNAs, prepare an off-target analysis workflow, and explain how computational guide design connects to real gene-editing therapies.

This is a simulated bioinformatics project. Candidate guide RNAs generated locally must be validated with tools such as CHOPCHOP, Benchling, and Cas-OFFinder before being described as optimized results.

## Methodology

### Tools Used

| Tool | Purpose |
|---|---|
| NCBI Nucleotide/Gene | Retrieved HBB reference sequence and gene metadata |
| Local Python scan | Identified SpCas9 NGG/CCN-adjacent guide candidates in the reference sequence |
| CHOPCHOP | Planned guide RNA scoring and initial off-target review |
| Benchling | Planned visualization of guide binding and cleavage sites |
| Cas-OFFinder | Planned off-target search against human GRCh38 |

### Workflow

1. Retrieved the HBB RefSeq mRNA sequence NM_000518.5 from NCBI.
2. Ran a reproducible local script to scan the sequence for SpCas9-compatible PAM-adjacent candidates.
3. Ranked local candidates by GC balance as a simple screening heuristic.
4. Prepared a template for off-target analysis using Cas-OFFinder against human GRCh38.
5. Drafted a final case study structure for screenshots, tool exports, guide selection, and discussion.

## Preliminary Results

The local scan identifies guide candidates adjacent to NGG PAMs on the plus strand and CCN motifs corresponding to reverse-strand NGG PAMs. These are not final therapeutic guide RNAs. The table below should be replaced with CHOPCHOP/Benchling results after external validation.

See `outputs/grna_candidates_local_scan.csv` for the complete generated table.

| Field | Interpretation |
|---|---|
| `guide_20nt` | Candidate 20-base protospacer sequence |
| `pam` | SpCas9-compatible PAM inferred from the local sequence |
| `gc_percent` | Simple GC-content score used only for first-pass screening |
| `note` | Reminder that candidates require GRCh38 off-target validation |

## Off-Target Analysis Plan

For each top candidate, Cas-OFFinder should be run against the human GRCh38 genome with a 2-3 mismatch tolerance. Final selection should prioritize guides with strong predicted editing performance and low off-target burden. Any guide with predicted off-targets in coding regions, cancer-associated genes, regulatory elements, or repetitive regions should be treated cautiously.

## Discussion

This workflow shows the logic of CRISPR guide selection: choose a biologically relevant target, identify PAM-adjacent protospacers, evaluate predicted efficiency, and screen for off-target effects. For a portfolio project, the value is not claiming a therapy has been designed. The value is demonstrating that the student understands the practical computational steps behind guide RNA design and can document limitations.

The clinical connection is important. The FDA approved CASGEVY, exagamglogene autotemcel, for sickle cell disease on December 8, 2023. CASGEVY uses CRISPR/Cas9 genome editing in a patient's hematopoietic stem cells. However, it does not simply repair the HBB sickle mutation directly in this report's simplified model. The approved therapeutic strategy is based on editing that increases fetal hemoglobin expression. Therefore, this HBB-focused project should be described as an educational direct-targeting design exercise, not as the same mechanism as CASGEVY.

## Limitations

- The local scan uses an HBB mRNA reference sequence, not the full genomic locus with introns and regulatory context.
- GC balance is only a crude heuristic and does not replace validated guide-scoring models.
- Off-target counts are not known until CHOPCHOP, Benchling, Cas-OFFinder, or another genome-aware tool is run against GRCh38.
- Any real therapeutic CRISPR design would require expert review, cell-type-specific delivery planning, empirical validation, and safety testing.

## Conclusion

This project creates a reproducible, no-lab CRISPR design portfolio workflow for HBB and sickle cell disease. It retrieves a reference sequence, generates first-pass SpCas9 candidate guides, prepares off-target analysis templates, and connects the design exercise to FDA-approved CRISPR therapy while clearly distinguishing educational simulation from clinical development.

## Sources

- FDA. "FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease." December 8, 2023. https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease
- FDA. "CASGEVY." https://www.fda.gov/vaccines-blood-biologics/casgevy
- NCBI Gene. "HBB hemoglobin subunit beta [Homo sapiens]." https://www.ncbi.nlm.nih.gov/gene/3043
- NCBI Nucleotide. "NM_000518.5 Homo sapiens hemoglobin subunit beta (HBB), mRNA." https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5
- CHOPCHOP. https://chopchop.cbu.uib.no/
- Cas-OFFinder. https://www.rgenome.net/cas-offinder/

