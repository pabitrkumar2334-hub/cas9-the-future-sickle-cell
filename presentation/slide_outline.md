# Five-Slide Presentation Outline

## Slide 1: Title

Simulated CRISPR-Cas9 Design for Sickle Cell Disease

Subtitle: HBB guide RNA design using no-lab bioinformatics tools

## Slide 2: Why HBB?

- Sickle cell disease is linked to pathogenic variants in beta-globin.
- HBB is a clear educational target because the disease mechanism is well known.
- The project is computational and simulated, not a clinical therapy design.

## Slide 3: Workflow

Show the workflow diagram:

NCBI sequence -> local PAM scan -> CHOPCHOP guide scoring -> Benchling visualization -> Cas-OFFinder off-target analysis -> final candidate selection

## Slide 4: Preliminary Results

- Include the top rows from `outputs/grna_candidates_local_scan.csv`.
- Label them as local scan candidates pending CHOPCHOP/Cas-OFFinder validation.
- Add screenshots from CHOPCHOP and Benchling after manual tool runs.

## Slide 5: Clinical Connection and Limitations

- FDA approved CASGEVY for sickle cell disease on December 8, 2023.
- CASGEVY uses CRISPR/Cas9-edited hematopoietic stem cells.
- This project is an educational HBB direct-targeting simulation, while approved therapy uses a different clinical strategy.
- Key limitation: off-target safety must be genome-validated and experimentally tested.

