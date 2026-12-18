# P0-01 Server Integration Record

**Date:** 2026-08-10

**Tool:** `P0-01` version `0.1.0`
**Environment contract:** `ENV-P0-CORE-v0.1`

Two public logical assets were exercised read-only with declared `layers/counts`, `count_ready` semantics and assay-specific candidate MeasurementSpecs.

| Logical asset | Assay | Shape | Observation contract | Gene-set coverage | Candidate view | Artifacts | Input hash |
|---|---|---:|---|---|---|---:|---|
| GSE76381 La Manno iPS-mDA product subset | scRNA-seq | 337 x 14,726 | `n_cells`; `QC-feature-set-scRNA-human-symbol-v0.1` | 0 mitochondrial; 125 ribosomal genes | `unavailable`: required mitochondrial set absent | 8 | unchanged |
| GSE200610 graft nucleus engineering subset | snRNA-seq | 114 x 53,008 | `n_nuclei`; `QC-feature-set-snRNA-human-symbol-v0.1` | 26 mitochondrial; 200 ribosomal genes | `candidate`: 114 nuclei | 9 | unchanged |

Both runs returned seven raw measurements, two registered visualizations, `score_state=unavailable` and `domain_score=null`. Visualization denominators were respectively `declared cells` and `declared nuclei`. The 114 nuclei are a derived engineering subset of the Storm paper cohort of 14,414 nuclei from 12 animals; 114 is neither study scale nor a biological benchmark denominator. A subset manifest and checksum remain required before reuse. The scRNA run also verifies that absent gene-set coverage is represented as unavailable evidence rather than a zero fraction or a passed filter. The record verifies input reading, assay-specific MeasurementSpec and feature policies, raw metric generation, immutable inputs and artifact checksums for these two objects.

This is an engineering integration check, not a biological benchmark, reference validation or product-quality conclusion. At the time of this run, independent rebuild validation of the generic Conda contract was still pending. The later environment and engineering status is recorded in [Server reproducibility validation, 2026-08-12](https://github.com/starvingarc/BRIDGE/blob/d3d69363c50541fb34320f703db2995edb27105e/docs/validation/server_reproducibility_20260812.md).

## Additive V2 lineage output closeout — 2026-08-25

P0-01 package `0.1.2` writes `qc_readiness_profile_v2.json` in addition to the unchanged v0.1 `ToolRun.result` and `qc_readiness_profile.json`. For `analysis_ready` and `count_ready`, the v2 profile binds the exact immutable input checksum, declared matrix location/semantics, observation count and observation-ID digest. The current candidate h5ad is not misrepresented as a selected subset because it contains candidate flags without removing rows. For `droplet_ready`, `selected_data_view` remains null until cell calling defines cells.

When `asset.metadata.biological_unit_lineage` supplies a complete versioned declaration, including an explicit capture mapping for `count_ready`, the run also writes `biological_unit_assignment.json` and `biological_unit_manifest.json`. A preparation/analysis unit may span multiple captures only under one coherent independence contract, while capture pooling across biological sources remains unavailable. For `count_ready`, typed capture refs must define the same bidirectional observation partition as the row-complete caller-declared capture IDs actually used by QC/Scrublet; labels may differ, but a split, merge or unavailable QC partition leaves only v2 lineage unavailable. Assignment bytes are checksummed into the manifest; manifest bytes are checksummed into the `DataViewBinding`; all additive files are checksummed in the existing artifact manifest. The versioned `structured_output_index.json` makes the generated v2 objects discoverable without changing v0.1 `ArtifactManifest` or `ToolRun`. P0-01 fixes `lineage_state=declared` and leaves review-gate fields null. Missing or invalid lineage metadata yields an explicit v2 `unavailable` reason without blocking a legal v0.1 run or leaving partial lineage artifacts.

Package `0.1.2` adds adversarial coverage for null/blank/sentinel capture values, multi-capture typed bindings, typed-versus-QC capture split/merge refusal, pooled-source refusal, zero-count fraction semantics, mixed-feature 10x MTX inputs, canonical directory digests, immutable snapshot reads, final input rechecks, staging cleanup, deterministic bundle reuse and mismatched-bundle refusal.

Exact source SHA, wheel identities, validation logs and checksummed server-evidence manifests are recorded in the PR and private server evidence store. This tracked record deliberately does not prewrite or self-embed a wheel digest.

This closeout is engineering contract evidence only. Caller declarations have not been confirmed against real manufacturing records; constant refs do not prove that every observation shares one source; and `declared` does not establish reviewed/frozen authority, biological independence, an estimand, product quality, potency, safety or release suitability.

## Public QC visualization checks — 2026-08-28

These engineering checks covered four static figures showing observation
retention and eligibility, per-capture quality metrics, library complexity
and mitochondrial fraction, and QC-flag combinations. They did not assess
product quality or the Web interface.

### GSE192405

The end-to-end source run used the reviewed processed matrix for
[GSE192405](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE192405):
77,804 observations by 25,032 genes, grouped by 13 GEO accessions. These groups
are treated only as caller-declared technical captures. The biological sample
unit remains unresolved, so the 13 accessions are not counted as independent
samples or biological replicates.

The run produced 23 artifacts. The typed visualization layer contained four
figure objects and 274 evidence records, including 273 `measured` and one `unavailable`
record for downstream sensitivity results. Capture labels were published only
as `capture_001` through `capture_013` and displayed as `Capture 1` through
`Capture 13`.

| Public artifact | SHA-256 |
|---|---|
| Typed visualization data JSON | `c0a0092e688f9faf0f771b8be8d1ad08266bd1c6120df23b00aa2f58565637ee` |
| Table fallback TSV | `d1c31eb169aee5292a443ae7e73a8d520145d366c4d834db4bbb0724698d25f6` |
| Visualization artifact set | `ad02cd76617b17281ca217b07da53c372c9628bf586500b71ac9126f3975691b` |

The public JSON, TSV and artifact set exposed only anonymized capture labels,
typed scientific records and checksums. All four current SVGs contained zero
embedded raster images; PNG fallbacks were rendered at 300 dpi. Missing or
unavailable evidence was shown explicitly with a distinct status.

### GSE204796

The repository's
[foundation-materials matrix](../registries/BRIDGE_foundation_materials_matrix_20260713.tsv)
identifies [GSE204796](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE204796)
as a public hPSC midbrain dopaminergic differentiation time course. It is used
here only as a supplemental multi-capture engineering stress test. The
checksummed input object contains 37,397 cells by 33,538 genes, with raw counts
and normalized-expression layers.

| Caller-declared capture | Differentiation time | Cells |
|---|---:|---:|
| capture_001 | D8 | 4,013 |
| capture_002 | D14 | 10,036 |
| capture_003 | D21 | 10,233 |
| capture_004 | D28 | 6,247 |
| capture_005 | D35 | 6,868 |

These captures are successive time points in one reported differentiation
protocol. They are not treated as independent preparations, product lots or
biological replicates. The complete panel was used to exercise the per-capture
figure layout; D28 and D35 remain candidate product-stage query units for later
product-facing examples.

| Item | Value |
|---|---|
| Input SHA-256 | 679206f530f233dd85cf39e4c36cfc1c270603a4a785614513d1c22fa04474b7 |
| Wheel SHA-256 | 52c4be95fa6f55ecbf3c1c0129112c53e2c31d773f28d8bc40c7ea82783f5b1a |

The run retained all 37,397 cells. Under the selected candidate MeasurementSpec,
37,190 were candidate-eligible and 207 carried at least one review flag. Of these, 201
had a high mitochondrial fraction, five had high detected-gene counts, and one
had both low detected-gene counts and a high mitochondrial fraction. The flags prompted technical review only.

The real-data audit found that the first implementation stored raw medians and
quartiles while labeling them with display-transformed units. The implementation
now records counts as counts, detected features as genes, and expression
fractions as fraction; log10 and percentage transformations remain confined
to figure axes. All eight rendered SVG/PNG files remained byte-identical across
this correction.

| Public artifact | SHA-256 |
|---|---|
| Typed visualization data JSON | 70b37acb816b51f12c6ca8b080810e597ff72488b1bbcad65466096c78f51fd4 |
| Table fallback TSV | f57613536fbcc684b9a987903d422ecf1decf80f9804d2f9c22012adb5e006bb |
| Visualization artifact set | 6d6400c25ea2414fdf24d6041e20c3248fed2ab3e4f00328ab72caf53a404d1f |

Gzip compression reduced the derived all-observation candidate-flag H5AD from
3,080,543,078 to 690,995,440 bytes (77.6%). The exact compressed run took
145.82 s wall time, 1,644.58 s CPU and 5.99 GiB peak RSS under the observed
workload, compared with 42.09 s wall time for the initial uncompressed run. These timings apply only
to the measured workload. The public
visualization JSON, TSV, artifact set and SVGs used anonymized capture
identifiers and typed aggregate records.
