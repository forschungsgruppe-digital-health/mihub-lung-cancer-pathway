# 0006 — Unchanged upstream source files in `sources/`

- Status: accepted — maintainer decision 2026-12-14 (Marcel Susky)
- Date: 2026-12-14
- Deciders: Forschungsgruppe Digital Health (FGDH), TU Dresden — agents draft, humans decide (`AGENTS.md`)
- Context: several sub-journeys of the Interop Council "Fachanwender Journey Onkologie" are referenced by the project but were not refined in MiHUB; the maintainer wants the unchanged originals kept in the repository for completeness and traceability, clearly separated from the project's own models.
- Relates: [`0005-licensing-of-derived-models.md`](0005-licensing-of-derived-models.md) (source terms, open legal questions Q1/Q3/Q6/Q10), [`0004-repo-structure-and-model-naming.md`](0004-repo-structure-and-model-naming.md) (`models/` naming gate), [`0002-versioning-and-release.md`](0002-versioning-and-release.md) (release archive = Zenodo deposit), [`0001-repo-tooling-and-conformance-gate.md`](0001-repo-tooling-and-conformance-gate.md) (file discovery `ROOTS`)

## Context

`models/` holds the ten project models (ADR-0004). Three of them carry file-level or partial copies of
Interop Council BPMNs, four more carry declared label-level derivations (ADR-0005). The project
prioritised which sub-pathways are refined: not every upstream sub-journey went into fine modelling
(maintainer decision 2026-12-14). For the sub-pathways that are taken over and not formally accepted,
the project refers to the original source instead of a modified copy.

Today the originals exist only on the publisher's website and in a working folder of the research
group. ADR-0005 records an archive gap for the source page (no snapshot between 2023-05-30 and
2026-01-21). Without a fixed copy, the provenance claims in `models/README.md`, `REUSE.toml` and
ADR-0005 cannot be re-checked by a reader.

Forces:

- **Licence.** The source page states attribution ("Interop Council") plus share-alike and links
  CC BY-SA 4.0 (ADR-0005, Source 1). CC BY-SA 4.0 permits reproducing and sharing the unchanged
  material (Section 2(a)(1)); it requires retaining attribution, a licence notice with URI and, where
  practicable, a link to the material (Section 3(a)(1)); the duty to indicate modifications applies only
  to modified material; no additional terms may be imposed (Section 2(a)(5)(C)). `models/` is already
  CC BY-SA 4.0, so the licence fits the repository layout. This is not legal advice; Q1, Q3 and Q10 of
  ADR-0005 remain with the Justiziariat.
- **CraNE source files.** No licence is published for the CraNE template; the editable BPMN was never
  published by CraNE; consortium consent is unverified (ADR-0005, Source 2, Q6). They are out of scope
  here.
- **Models are human-only.** Agents never write `.bpmn` files (`AGENTS.md`, model guard hook).
- **Citable artifact.** The release archive is the Zenodo deposit (ADR-0002). Third-party originals
  inside the deposit would blur what the DOI cites.
- **Gates.** `npm run check:naming` enforces `models/lung-cancer-<phase>-pathway.{bpmn,svg}`; the
  conformance layers discover files via `ROOTS` in `tools/bpmn-files.mjs`. Upstream files neither
  follow the naming convention nor the declared conformance class.

Options considered:

- **A** — keep unchanged originals in a separate top-level folder `sources/<publisher>/` with
  provenance README, checksums and a REUSE annotation; outside the gates and the release archive.
- **B** — link to the source page only and record checksums.
- **C** — place the originals under `models/` next to the project models.
- **D** — wait for the Justiziariat's opinion before storing anything.

A keeps the evidence reproducible and visibly separate. B is leaner but depends on the availability of
a third-party page with a known archive gap. C breaks the naming gate and presents third-party files as
project results. D is the most cautious; it does not change the licence position of the unchanged
files, which is clearer than that of the already published derived models.

## Decision

**Decision 2026-12-14 (maintainer, Marcel Susky):** the decisions below are confirmed, including the amendments of the same day (publisher prefix in the file names, files added on maintainer instruction, CraNE as link-only).

### Decision 1 — A separate `sources/` tree for unchanged upstream files

Unchanged third-party source files live under `sources/<publisher>/`, never under `models/`. The first
and only folder is `sources/interop-council/` with the 13 BPMN sub-journeys of the Fachanwender Journey
Onkologie. Files keep their original bytes. **Amended 2026-12-14 (maintainer):** file names carry the publisher prefix `interop-council-` in front of the original name (e.g. `interop-council-hausarzt.bpmn`); the original names are recorded in the folder README. Each folder carries a `README.md` (source URL,
retrieval date, verbatim reuse note, licence, attribution, statement that nothing was changed, use in
MiHUB per file) and a `SHA256SUMS` file.

### Decision 2 — Licence map and line endings

`REUSE.toml` gets an annotation for `sources/interop-council/*.bpmn`: copyright text naming the Interop
Council with the source URL, licence `CC-BY-SA-4.0`. The folder's `README.md` and `SHA256SUMS` are
FGDH documentation (CC BY 4.0, default annotation). `.gitattributes` marks `/sources/**/*.bpmn` as
`-text` so Git does not normalise line endings and the checksums stay valid.

### Decision 3 — Outside the gates

`sources/` is not added to `ROOTS` in `tools/bpmn-files.mjs`, and `tools/check-naming.mjs` skips `sources/`
(rule 1 "every `.bpmn` lives under `models/`" would otherwise fail; covered by a test). The naming convention (ADR-0004), bpmnlint,
the metrics gate, the roundtrip and the XSD layer do not apply. The files are not subject to the
acceptance test.

### Decision 4 — Outside the release archive, for now

`/sources/` is `export-ignore`d and therefore not part of the release archive and the Zenodo deposit.
Whether the originals should be archived with the deposit is deferred until the Justiziariat has
answered Q1 and Q3 of ADR-0005.

### Decision 5 — Who adds the files

A human adds the `.bpmn` files, from a fresh download of the source page where possible, enters the
retrieval date in the folder README and verifies `sha256sum -c SHA256SUMS`. **Amended 2026-12-14:** on
explicit maintainer instruction the 13 files were added AI-assisted in the initial pull request. The files on
the source server were hashed on 2026-12-14 (server `Last-Modified` 2023-07-25); all 13 SHA-256 values and
sizes equal the research group's working copy of 2026-04-07, from which the bytes were taken. This is a
one-off exception for unchanged third-party files; the rule for project models is unchanged. If the fresh download
differs from the recorded checksums, the checksums of the fresh download are recorded and the
difference is noted here with a dated marker. Agents prepare documentation only.

### Decision 6 — Not included

PNG renders, the position paper, the data-elements spreadsheet and the GOLD whitepaper of the source
page (no licence stated, or the reach of the reuse note is open — ADR-0005, Q10); the CraNE source files
— `sources/crane/README.md` only links to the published CraNE documents and states that no licence is
published (maintainer decision 2026-12-14) —
(pending the internal confirmation of ADR-0005, Decision 3); models whose origin and rights are not
documented. The MASTER study-inclusion pathway is **not** upstream material: it was developed by FGDH and
NCT Dresden in the predecessor project MiHUBx and is added as a project model under
`models/lung-cancer-study-inclusion-pathway` (maintainer statement 2026-12-14: publishable under the licence
of the other models).

### Amendment 2026-12-15 — Adopted models removed from `models/`

**Decision 2026-12-15 (maintainer, Marcel Susky):** the three sub-pathways that were adopted from the upstream work and not refined in MiHUB — `lung-cancer-patient-consultation-pathway`, `lung-cancer-tumor-board-pathway` (both derived from the CraNE template with Interop Council steps) and `lung-cancer-molecular-tumor-board-pathway` (file-level copy of the Interop Council sub-journey via the CraNE import) — are removed from `models/` on `dev` and `main`. `models/` now holds the overarching pathway and the sub-pathways modelled or refined in the project. No model called the three removed models. Their last state (release 0.7.0-rc.2, also in the Zenodo deposit of that version) is kept on the branch `archive/adopted-models-0.7.0-rc.2` for later use. The unchanged Interop Council originals stay in `sources/interop-council/` (Decision 1). The removal was carried out AI-assisted on explicit maintainer instruction (`AGENTS.md`, exception for model changes).

## Consequences

- Provenance statements become verifiable against a fixed copy; the comparison "derived model vs.
  source" can be repeated by anyone.
- The repository distributes third-party models that are not checked, not accepted and not clinically
  validated. The folder README says so prominently; `DISCLAIMER.md` applies.
- Upstream may publish new versions; the copy is a snapshot and can drift. A new retrieval is a new
  dated entry, never an in-place edit.
- `README.md` § "Vorarbeiten und Grundlagen" and `AGENTS.md` § "Artifacts vs. tooling" point to
  `sources/`. `AI_USAGE.md` lists the new documentation class.
- The model guard hook also blocks agent writes to `.bpmn` files under `sources/`, which matches
  Decision 5.

## Open items

- *(status 2026-12-14: confirmed by the maintainer; nothing open on the decision itself.)*
- Maintainer / Justiziariat: Q1, Q3, Q10 of ADR-0005; afterwards decide on Decision 4 (archive or not).
- Maintainer + group lead: CraNE source files — only after the internal confirmation (ADR-0005,
  Decision 3); would become `sources/crane/` with its own README.
- EU4Health terms for the CraNE results (checked 2026-12-14, EU4H MGA v1.1): results are owned by the
  beneficiaries (Art. 16.2), the granting authority receives its own rights of use (Art. 16.3), and an
  open-licence duty towards third parties exists only where the call conditions impose continuity or
  interoperability obligations (Annex 5). There is no general open licence for project outputs; the licence
  is granted by the owning beneficiaries.

> Amendments: never rewrite an accepted ADR — add a dated marker in place
> (`*(status YYYY-MM-DD: …)*`, `**Amended YYYY-MM-DD:** …`, `*[Corrected YYYY-MM-DD: …]*`,
> `**Decision YYYY-MM-DD — …**`) and update "Last amendment" in [`README.md`](README.md).
