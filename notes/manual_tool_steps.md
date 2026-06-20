# Manual Tool Steps

Use these steps to turn the local project package into a fully validated portfolio submission.

## 1. NCBI Sequence Retrieval

1. Open https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5
2. Confirm the record is `Homo sapiens hemoglobin subunit beta (HBB), mRNA`.
3. Click FASTA.
4. Save the sequence as `data/hbb_nm_000518_5.fasta`.

## 2. CHOPCHOP Guide Design

1. Open https://chopchop.cbu.uib.no/
2. Use HBB, human, or paste the FASTA sequence.
3. Select CRISPR/Cas9.
4. Run analysis.
5. Export or screenshot the top guide candidates.
6. Record guide sequence, PAM, efficiency score, genomic location, and off-target summary.

## 3. Benchling Visualization

1. Create a free Benchling account.
2. Create a new DNA sequence.
3. Paste the HBB sequence.
4. Use the CRISPR design/analysis view.
5. Export a PNG or PDF showing guide binding and predicted cleavage sites.

## 4. Cas-OFFinder Off-Target Check

1. Open https://www.rgenome.net/cas-offinder/
2. Select human GRCh38.
3. Enter each top guide candidate with an SpCas9 NGG PAM setting.
4. Use 2 or 3 mismatches for a portfolio-level screen.
5. Export results and paste them into `outputs/off_target_analysis_template.csv`.

## 5. Report Update Checklist

- Replace local-scan candidate rows with validated CHOPCHOP/Benchling rows.
- Replace off-target placeholder rows with Cas-OFFinder export rows.
- Add screenshots into a final Google Doc or Word version.
- Keep the limitation statement that direct HBB repair is experimental and that approved CASGEVY targets a regulatory approach rather than direct HBB correction.

