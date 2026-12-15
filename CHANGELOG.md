# Changelog

## [0.7.0-rc.3](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.7.0-rc.2...v0.7.0-rc.3) (2026-12-15)


### ⚠ BREAKING CHANGES

* **models:** models/lung-cancer-patient-consultation-pathway, models/lung-cancer-tumor-board-pathway and models/lung-cancer-molecular-tumor-board-pathway (.bpmn and .svg) are removed.

### Pathway changes

* **models:** remove the adopted patient-consultation, tumor-board and molecular-tumor-board models from models/ ([92290da](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/92290dac3e83c629c6ee39888bfa9fddbf1a0e43))


### Documentation & governance

* **readme:** update status and roadmap to the state of 2026-12-15 ([59ebb78](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/59ebb787a1767a3c187131efc66d97bbc9264253))
* **readme:** update status and roadmap to the state of 2026-12-15 ([7f622a2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/7f622a2dda08eccf7c35cc5fcfa5b71cb23dacd8))

## [0.7.0-rc.2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.7.0-rc.1...v0.7.0-rc.2) (2026-12-15)


### Documentation & governance

* **aftercare:** soundness justification by review and guideline re-read against long version 5.1 ([#161](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/161)) ([d41cf02](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d41cf0278a13fe99d2fd4d23249705317705cb24))
* **aftercare:** soundness justification by review and guideline re-read against long version 5.1 ([#161](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/161)) ([1f22827](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/1f22827b66be048a34c88a1e46a8178a8b4cd668))
* **readme:** remove the example view of the tumor-board sub-pathway ([27b2597](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/27b25978d62e876fd3aa699a28f6bacdab36e845))
* **readme:** remove the example view of the tumor-board sub-pathway ([08e504c](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/08e504cb06bf68748616bf508e8432d64a648462))

## [0.7.0-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.6.3-rc.1...v0.7.0-rc.1) (2026-12-15)


### ⚠ BREAKING CHANGES

* **aftercare:** control flow, activities, lanes and end events of the aftercare sub-pathway changed.
* **palliative-care:** elements of the palliative-care model removed.
* **overarching:** structure, element ids and process id of the overarching model changed.

### Pathway changes

* **aftercare:** revised aftercare sub-pathway with interval-based and symptom-oriented aftercare ([4638519](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/463851932bf875398cc69f927023da5024247f71)), closes [#86](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/86)
* **diagnostic:** process ids and uniform gender-neutral role terms (CONVENTIONS § 4.3) ([450c884](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/450c884c3a6a3c3076095602ca119ec3ea57b69e))
* **models:** English labels for all twelve models (AI-based translation) ([560bbbd](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/560bbbd7852565e7391cbcfc89019f73550b06cc))
* **models:** English labels for all twelve models (AI-based translation); German is authoritative ([c73ec80](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c73ec80af1fbfc485d0f486f57a60ae1cbfb401d))
* **models:** process ids and process names in the sub-pathways ([36266e6](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/36266e681ce0bb735cb04f3d23bb39ba6b7eadb9))
* **models:** process ids Process_lung-cancer-&lt;phase&gt;-pathway and process names in the sub-pathways ([d06aa6c](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d06aa6cd1ed3e7b24bb391adf72cc21d268b8431))
* **models:** refined sub-pathways into dev; uniform gender-neutral role terms ([ec08083](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ec080838bdd5c6f0f53c64c8da450dba5ca797f4))
* **models:** uniform gender-neutral role terms (CONVENTIONS § 4.3) in overarching, aftercare and palliative-care; docs for the refined models ([f7e1427](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/f7e1427c4c66c810b09e0d84cd82f2a15c5d653a))
* **overarching:** call activity for the clinical study targets the MASTER study-inclusion pathway ([699b627](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/699b627f8a671ede0f10878efba80da6c3a61a75))
* **overarching:** working version of 2026-12-14 ([#143](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/143)) ([a9d219e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/a9d219e03a1d75cb8c4048dd6652140a5aaf7651))
* **palliative-care:** state of the Pathway Modeler of 2026-12-14 ([d464860](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d4648602f112ba914b1856dd2b718caf141d21c6))
* **study-inclusion:** add MASTER study-inclusion pathway; add Interop Council source files ([1e55ffc](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/1e55ffccd3e59d455ed15f740b034419c76450df))
* **study-inclusion:** add MASTER study-inclusion pathway; add Interop Council source files (ADR-0006) ([14ee7a0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/14ee7a04fc8a483e67bf03058a01de787d77f205))
* **study-inclusion:** translate group labels, align i18n attributes with the modeler; accept ADR-0006 ([43b1b56](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/43b1b56fdb6a3a0010d5234d61acadd40fc18590))
* **tools:** check declared alternative entry routes in the soundness run ([37fb567](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/37fb567d125f94e368aa8689011e329370fbc5d1))
* **tools:** check declared alternative entry routes in the soundness run ([b9979d7](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b9979d7d4fada63fe54de6cb944fff654694a5fa))
* **treatment-planning:** process ids and uniform gender-neutral role terms (CONVENTIONS § 4.3) ([241bbe6](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/241bbe640984b094e4674cbe761fc42121f79d65))
* **treatment:** process ids and uniform gender-neutral role terms (CONVENTIONS § 4.3) ([23021d8](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/23021d89edb3b8f4878ed9f9d067df5f8bb826fe))


### Corrections

* **aftercare:** declare German as the document language (xml:lang="de" on definitions) ([ca9e46a](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ca9e46aac67110eb7c65d9f55e0be120dc59baa0))
* **models:** replace two leftover German texts in English entries (aftercare, diagnostic) ([8761736](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/876173687e6893d8eb3125326eadb258d3306afb))
* **overarching:** standard size 100x80 for all activities ([cd1d972](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/cd1d9720f29976f3435f05347975c0c03d4d6c62))
* **overarching:** standard size 100x80 for all activities ([232973b](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/232973bdb325b25165992aff6150777b17b24398))
* **overarching:** standard width for the supportive-care activity ([378ce00](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/378ce00f125a466c6a8c77334e6f6116e73aefd7))
* **treatment-planning:** return path to diagnostics in the patient pool; repair SVG file endings ([b42364c](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b42364ce4bdafa9877e7dc93c482d06b0a5e9356))
* **treatment-planning:** return path to diagnostics in the patient pool; repair SVG file endings ([4102a9f](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/4102a9f885350b1e364d8df20ef23c9c735d9fda))


### Documentation & governance

* **aftercare:** record the CI soundness result (INCONCLUSIVE, timer event) in the acceptance record ([acea48e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/acea48e3e7e69e3af6866e8382110eeb95596b71))
* **conventions:** § 4.3 spelling of roles and persons ([a334120](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/a3341202cad8afdeaa57fe819b558a452ccba714))
* **conventions:** § 4.3 spelling of roles and persons (gender-neutral, function instead of person) ([f5fed62](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/f5fed627db1a48139c2aa128b60a926ea2056622))
* **governance:** initial-entry acceptance record — soundness obligation justified, model unchanged ([#89](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/89), option A) ([b70bc87](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b70bc877c6df91b57f60a026fa4de9091c7a7526))
* **governance:** instrument v0.4.0 (procedure and evidence, § 3a); acceptance records and skeletons ([#144](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/144)) ([e1b2340](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/e1b2340b6cde704fb2010641d5a56c9a213b1fc7))
* **governance:** instrument v0.4.0 (procedure and evidence) and acceptance records ([#144](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/144)) ([b8d571d](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b8d571da8c982a36c3c5649d8e224442d04c0126))
* **governance:** record the documented acceptance of screening and initial-entry ([#144](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/144)) ([26b9b75](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/26b9b7523a11e8c05ac6cfa08412937ba0d53905))
* **governance:** S3 and Onkopedia guidelines as general basis; participants are MiHUB project partners ([910d8a0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/910d8a0a7e8fc0303d41cbe716b206e35a71f7b2))
* **governance:** screening acceptance record — soundness obligation justified per entry route ([06aae1b](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/06aae1b924edb3d556f464ea24f68bab92ddd961))
* list the study-inclusion model in the root README; refine its German labels ([b18ce76](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b18ce769f60022ee3df0cb7d30b9cbb20e1d83db))
* **overarching:** record AI assistance for the working version in AI_USAGE.md ([e842ade](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/e842ade62c760b4f6cb9f02c2d59c9c65ae360af))
* **palliative-care:** state the bpmnlint error count precisely in the model inventory ([875f2f9](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/875f2f9190b64e1098731f57c8b9ae821a70f7f7))
* refresh release metadata and governance docs before 0.7.0-rc.1 ([347b346](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/347b346b8fa3bdb2c8cc40be0d5271a10343b361))
* refresh release metadata and governance docs before 0.7.0-rc.1 ([b58eb3f](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b58eb3fd1bcb9543b8ed72047e47b919f3b9ce5e))
* **sources:** add provenance scaffold for unchanged Interop Council BPMNs (ADR-0006) ([d8e0d1b](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d8e0d1b20246c53fd665d7264e674a5318d7cc33))
* **sources:** link the CraNE documents without storing files (no licence published) ([3c0fc4e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/3c0fc4ecbf2a299875a7f0621317f62a09b3bc4a))

## [0.6.3-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.6.2-rc.1...v0.6.3-rc.1) (2026-11-16)


### Corrections

* **initial-entry:** Notfallzweig, Patientenwunsch und Befundgespräche ergänzt ([84f8e85](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/84f8e8543697b8d2ed63691d03ee047e5a05b60b))
* **initial-entry:** Notfallzweig, Patientenwunsch und Befundgespräche ergänzt ([12c2743](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/12c2743ff6324567cc78d7b5dbb5670c87ab979c))

## [0.6.2-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.6.1-rc.1...v0.6.2-rc.1) (2026-11-16)


### Corrections

* **screening:** Teilnahmeentscheidung und berufliche Exposition ergänzt ([29dcfd7](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/29dcfd7ae065c528f3126fa5867a208c72e5a879))
* **screening:** Teilnahmeentscheidung und berufliche Exposition ergänzt ([100364e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/100364e146f4f3299f6341419df4be1a45cd1ef7))

## [0.6.1-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.6.0-rc.1...v0.6.1-rc.1) (2026-11-12)


### Corrections

* **screening:** Annotationen zu Befundübermittlung und Konferenz präzisiert ([df094f5](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/df094f5c2df94684e1c2d6bb2ac1c66c4a8c216e))
* **screening:** Annotationen zu Befundübermittlung und Konferenz präzisiert ([c0a2200](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c0a2200730a06a71b983039e901bdda70523d70a))
* **screening:** finale Überarbeitung (Feedback RW) ([d2b2327](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d2b232742db418ff2ef5257d64049b1ae76a443a))
* **screening:** finale Überarbeitung (Feedback RW) ([6ea546a](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/6ea546a78d1a995b66aea9c3f761047f1c26f373))


### Documentation & governance

* **model-issues:** correct the XSD placement note — 'by design' was an unsupported premise ([4e8f494](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/4e8f49416df085a5a6ed120365d2c0778b9c1d3b))
* **model-issues:** correct the XSD placement note — the 'by design' premise was unsupported ([f75b48e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/f75b48eb0062aca653117cec77e1fc5828d3e6ab))

## [0.6.0-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.5.0-rc.1...v0.6.0-rc.1) (2026-09-16)


### Pathway changes

* **feedback:** plain-language clinical feedback route and a no-health-data notice ([4fae07e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/4fae07e89341954bc4eabb47371c02a7b9edc4f8))


### Documentation & governance

* make the quality signals readable for non-technical visitors ([d778595](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d7785951bf9176fd8142b703c1083adee445437e))
* models are the human-authored source artefact, not a clinically validated one ([421b07c](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/421b07c9c541653a57f355cc484d0e1327379e60))
* **readme:** version that cannot go stale, viewable diagrams, usable instructions ([1da5895](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/1da5895fff95791451623c621604fe68b794aa3f))
* record v0.5.0-rc.1 and its Zenodo deposit ([08a6731](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/08a67316b32d7a9280ecafffbe5516e47cc427d0))
* record v0.5.0-rc.1 and its Zenodo deposit (10.5281/zenodo.22696244) ([30ded29](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/30ded291f37bf818768266d030151025808d73ad))

## [0.5.0-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.4.0-rc.1...v0.5.0-rc.1) (2026-09-10)


### ⚠ BREAKING CHANGES

* **license:** the BPMN models and their SVG renders (models/) are now licensed CC BY-SA 4.0 instead of CC BY 4.0 — parts are derived from the CC BY-SA 4.0 BPMNs of the gematik INA Fachanwender Journey Onkologie (Interop Council), whose share-alike condition is adopted for the whole model set. Adaptations of the models must be shared under CC BY-SA 4.0 (or a compatible licence). The acceptance-test instrument (docs/governance/) and the documentation stay CC BY 4.0; the tooling stays CC BY 4.0 for now (ADR-0005 Q13).

### Corrections

* 2026-09-05 audit follow-ups — tests, Node 22, Fleischer as author, AI_USAGE, governance, inventories ([2aece7a](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/2aece7a254f76e1ebac93d712edfbe706ee38ac6))
* **screening:** drop the AI exporter stamp — model reviewed by humans twice ([ac7e9c2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ac7e9c23938368f500df48a49b95891242e4c78d))
* **tools:** fail-closed arguments, repo-root discovery, prefix-aware roundtrip, Protokoll columns; add unit tests ([5547a3a](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/5547a3a932a486f7c2e03761f4cdfba350bd805e))


### Documentation & governance

* add AI_USAGE.md (EU AI Act Art. 50 / COPE disclosure) and wire it into README, CONTRIBUTING, PR template, AGENTS.md ([20579e9](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/20579e9746ae4c980439bdedfdd96a4debd6ea1a))
* **adr-0002:** pre-1.0 Zenodo RC records stay as minted (maintainer decision 2026-09-05) ([1f2a1da](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/1f2a1da2db38aabea0703724ce1aec24e4a84ca6))
* **adr-0004:** screening model name applies per convention — open item closed ([6924670](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/6924670597ff24feea6ba922fcc3d0923a24ea1f))
* **adr-0005:** licensing of derived models — proposed ADR, verbatim INA/CraNE terms, provenance ([5bacb75](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/5bacb75a4182ffde9bbe469b468478a0d4bdf804))
* **adr-0005:** licensing of derived models — proposed ADR, verbatim source terms, provenance ([2e43283](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/2e43283177c2f82bbf6437b6efecaa7c9b3d3230))
* audit follow-ups — governance, ADRs, clinical sources, model inventory, README status, changelogs ([4ee133e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/4ee133e6227a3da1d81e34dabd3d30985e5b4bb9))
* **citation:** add Nick Fleischer as author; AI_USAGE corrections; SECURITY, .editorconfig, .mailmap, issue-template config, contributor guidance ([c352964](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c352964481cf5a6110bf6150ae96215ca95bcd69))
* **governance:** set the acceptance-test instrument's authors (Susky, Scheel, Schlieter) ([f1f6d4f](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/f1f6d4fa74fed54ca67e615963ba10336884db6a))
* instrument authorship, ADR-0004 naming closed, AI_USAGE.md disclosure ([c0d576e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c0d576e8dd9c3dc4786cb78e9d3070ecc666c84e))
* **license:** relicense models/ to CC BY-SA 4.0 (ADR-0005); REUSE layout; Nick Fleischer ORCID ([cff4537](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/cff4537a91a89236fc583e2e9c0a9f66e52f7255))
* **readme:** quote the INA source terms verbatim (CC BY-SA 4.0 link), correct the CraNE attribution, provenance table ([a369e79](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/a369e797f382d53f797fd764580639da3baf2295))
* **readme:** quote the INA source terms verbatim (CC BY-SA 4.0 link), correct the CraNE attribution, provenance table ([78a35fc](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/78a35fc2e6f7d687600f86f8fc8498b70391d3c8))
* **readme:** verbatim INA source terms, corrected CraNE attribution, provenance table (ADR-0005 Decision 1) ([43d3b9b](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/43d3b9b2afd50b80d36fe3c57319f07011529708))
* **readme:** verbatim INA source terms, corrected CraNE attribution, provenance table (ADR-0005 Decision 1) ([f53b088](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/f53b088e815d324d1572d2a4c98371504cb77eb3))


### Tooling & maintenance

* **release:** prepare release candidate 0.5.0-rc.1 ([15b3c46](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/15b3c464efd9cb4ffa3f2057ed451e2cd5d20a10))

## [0.4.0-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.3.0-rc.1...v0.4.0-rc.1) (2026-09-05)


### Pathway changes

* **aftercare:** post-AMED-workshop rewrite of the aftercare sub-pathway (branch refinement/update-aftercare-amed-workshop, 9 modeller commits 2026-03-20 → 2026-07-08, merged byte-exact in e835f5e) — added by hand because the merge carried no Conventional Commit
* **citation:** add .zenodo.json (dataset) and a CITATION.cff sync check ([4048b64](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/4048b6487fa38585a6ab59edd931739dc15cc124))
* **initial-entry:** add traditional initial entry pathway (symptomatic + incidental) ([58d55b9](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/58d55b97058dc890abde5e84e041d80007ee87e8))
* **models:** initial-entry pathway (symptomatic + incidental) — tenth model ([1b191de](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/1b191def63220699cbed6e7e3c90ca295aba0631))
* **tools:** stamp the Protokoll with version.txt + git describe; harden the model guard ([62c7867](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/62c78671633b493740fc72288679b9ba44b3899a))


### Corrections

* **initial-entry:** Zufallsbefund-Deadlock behoben, CT-Entwarnung + Datenobjekte ergänzt ([87f9172](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/87f917229b8b51269bf05fe25ff8d9f76ee7994a))
* **tools:** per-file bpmnlint Linter, labelled INCONCLUSIVE elements, default-namespace prefix ([ffd5537](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ffd55371c5e8b3eaa385b8088933b7c4263a0770))
* whole-repo verification 2026-09-04 — 24 confirmed + 38 low findings applied ([45240ea](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/45240eab3e11cc60c4d15b767ecb42096954258c))
* **xsd:** exclude BPMN4CP cp: extension elements from the XSD-core view — placement is by design ([0434ada](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/0434adac2c2864f1d9f2a1336df55c52f61be4d4))
* **xsd:** treat BPMN4CP cp: elements as by-design; add .zenodo.json (dataset) + CITATION sync check ([34430f5](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/34430f56965baa3127d0751ff39fb519ae4c43cb))


### Documentation & governance

* align agent, skill and ADR docs with the tooling as built ([0baac57](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/0baac5728b996ee96da10d81382ce2eb93d5aa21))
* apply the 2026-09-04 whole-repo verification (24 confirmed + 38 low findings) ([57ae513](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/57ae5132cacb24fb28989530cc2ce48e37d62ce7))
* **readme:** link companion data-elements repo [HOLD: merge when data-elements is public] ([01337cf](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/01337cf62f0a178a5d34c3385e397278eb84c62a))
* **readme:** link the companion data-elements repository ([d85f3b4](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d85f3b41398d34bdf7c9cfa6a7487cce522374f2))
* refresh counts, DOI references and archive links; file XSD-core findings ([b711dc1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b711dc1f1152d2e184bca367d0d5cf2241d8e694))
* **synthea:** dataset-generation plan, BPMN-to-GMF primer, and data-source catalog ([7e8d928](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/7e8d9283543cfb19b617d4f3dfb1a026ce97c1fc))
* **synthea:** realign generation docs to models/ layout, read-only-model rules & conformance gate ([e982703](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/e982703b22f3c2cecafc81b9cbe3b99e3d0dbfe2))
* **synthea:** split BPMN tooling into three extension repos; drop out-of-scope assets ([9fc12ac](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/9fc12ac5522e64a4f829b13881ca6fb6f0be82c1))
* ten models — add the initial-entry pathway to inventories and counts; sync CITATION.cff version via release-please ([802fc79](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/802fc79f31044a3f50dc2302abbe9f8965afdad1))
* ten models (initial-entry) in all inventories; CITATION.cff version via release-please extra-files ([6045fd2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/6045fd223b2fcb1fbd67a604f5e192ce9134bd44))


### Tooling & maintenance

* **release:** prepare release candidate 0.4.0-rc.1 (date-released 2026-09-05) ([c2aa563](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c2aa56372cecadb7b030f8fe2fe7333b5ffee77d))

## [0.3.0-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.2.1-rc.2...v0.3.0-rc.1) (2026-06-29)


### Pathway changes

* **models:** integrate palliative-care sub-pathway + README (cut 0.3.0-rc.1) ([f6b94a1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/f6b94a14c202fdef005143f53e6727d289b9ca49))
* **models:** integrate palliative-care sub-pathway + README; release as 0.3.0-rc.1 ([ecb38e9](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ecb38e91cdec7bad77b45238a4590d8102962e53))


### Documentation & governance

* **model-issues:** file palliative-care WIP conformance findings (2026-06-29) ([66310cc](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/66310cc3d4670ec4f3fdbfc68a052dfd394f28f9))
* **model-issues:** palliative-care WIP conformance findings ([b08f656](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/b08f656de0ab612cf86611d4b5175a439dc223e3))

## [0.2.1-rc.2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.2.1-rc.1...v0.2.1-rc.2) (2026-06-26)


### Documentation & governance

* **citation:** wire the Zenodo concept DOI (CITATION.cff, README, instrument) ([e0daec2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/e0daec25eb590c7c2a5e1e123f2ac6d7a8f1882c))
* **citation:** wire the Zenodo concept DOI into CITATION.cff, README + the instrument ([5efbba3](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/5efbba3124d585a9e95f15127ee20e3fd6c58cde))
* **readme:** add Zenodo DOI badge ([c7660c0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c7660c04465767d64dfeac95f28655e4eb169873))
* **readme:** add Zenodo DOI badge (concept/all-versions, repo-id keyed) ([1f6070a](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/1f6070a9d0d6fbd4abf8163bd0bde05192dca240))
* **release:** control the release archive (.gitattributes) + add authors/ORCIDs + sync version ([87f42bc](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/87f42bc846a15a31dba7be8f6354216798fe80b3))
* **release:** keep instrument in archive + author order (Susky first, Schlieter senior) ([74650c7](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/74650c7f7776a3257ed9b598df1f6ea74facf612))
* **release:** keep the acceptance-test instrument in the archive + set author order ([400fcd9](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/400fcd95996111f8277d582118c0ca6ef284bce3))
* **release:** release-archive control (.gitattributes) + CITATION authors/ORCIDs + version sync ([7250be2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/7250be2d6e95caaf006dc20dfb87f83379ce9887))


### Tooling & maintenance

* release as 0.2.1-rc.2 (next candidate) ([ef3177f](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ef3177f166fcbce036c3810887663b73e03b447a))

## [0.2.1-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.2.0-rc.1...v0.2.1-rc.1) (2026-06-26)


### Corrections

* **release:** unpin release-as — stop the duplicate-tag release-please failure ([8a917c0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/8a917c09fafdcbf4b72347c49f9e5186497b1e6c))
* **release:** unpin release-as after v0.2.0-rc.1 (stop the duplicate-tag loop) ([c8c08f4](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c8c08f48666423e1229ca7553a97d59aaf240fad))
* **release:** unpin release-as after v0.2.0-rc.1 (stop the duplicate-tag loop) ([609441b](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/609441b23d03b2d639e7e220934b63232a5b40a8))


### Documentation & governance

* restore consistency after the terminology / RC / warn-mode changes ([d6405bc](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d6405bc9f7b1ebdb846aa52758bcae06515ceb64))
* restore consistency after the terminology / RC / warn-mode changes ([c7a5e1d](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c7a5e1d4f4f4809e310955c8dae7dd730b0429a5))

## [0.2.0-rc.1](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/compare/v0.1.0...v0.2.0-rc.1) (2026-06-26)


### ⚠ BREAKING CHANGES

* **models:** model file paths/names changed (e.g. lung-cancer_treatment-subpathway.bpmn -> models/lung-cancer-treatment-pathway.bpmn). The team's lcs-pathway-post-workshop2-final is renamed to models/lung-cancer-screening-pathway (confirm the 'screening' term with the model author).

### Pathway changes

* **ci:** add blocking model naming-convention check (check:naming) ([af45fce](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/af45fced0c72b7682cd42d77459d94a31ef3578f))
* **governance:** add bpmn-acceptance Protokoll pre-filler (evidence only, never approves) ([590329e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/590329ec197d1e2597735f4df5fc86f3187c4f7b))
* **governance:** guard models read-only for agents + model-issues reporting workflow ([95c95da](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/95c95da7ccbd85ddffff0043a83d0b982d1e996c))
* **release:** add release-please (simple) + CITATION.cff and validation ([c9793cb](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c9793cbcce0135e24f6117bd70919cbdfffd4761))
* **skills:** add advisory review skills + soundness ADR (STR-1..4 deferred, piloted) ([a315c6f](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/a315c6f082c7067e4e8ccf0a485a0f1c2ae56dc2))
* **soundness:** execute STR-1..4 pilot; ship advisory soundness wrapper + CI ([d3e14f0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/d3e14f0b31bf6e7dbbb0f4b4a9f85a7c099f436b))
* **tooling:** add BPMN conformance gate and CI ([3a3f2a0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/3a3f2a09a44261092e8be5c4833d97c9b7de1c44))
* **tooling:** register cp: (BPMN4CP) moddle descriptor — lossless roundtrip, now blocking ([79cde22](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/79cde227b76f2896559354d351ae1e5161bed225))


### Corrections

* **governance:** land intended .en.md + Abnahmetest/acceptance-test state (PR [#37](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/37) merged a superseded head) ([c8eedd3](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c8eedd320392f555502797bbe41eeead685e65c6))
* **governance:** land intended .en.md + Abnahmetest/acceptance-test state (stale [#37](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/37) merge) ([7694b2b](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/7694b2b537f3f85ad41f4fc2dc1ea976ff799961))


### Documentation & governance

* **governance:** add clinical-use disclaimer, Abnahme governance docs and contributor on-ramp ([c30095f](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/c30095fd9768c1c148fa9d65fea569ae381ce0db))
* **governance:** add English translations of the Abnahme instrument + changelog ([cca45e3](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/cca45e347ea4d24e7caf82c46ed50ac8f94b5ab5))
* **governance:** align CONVENTIONS.md with the Abnahme instrument + translate EN filenames ([99c9867](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/99c98676babe07663dc02281eafff9fd7e87c236))
* **governance:** align CONVENTIONS.md with the Abnahme instrument + translate English filenames ([df574ff](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/df574ffa1ff308629253357fd6ec936a1a7bb8a9))
* **model-issues:** cite flagged elements by editor label, not bare id ([5237dcc](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/5237dcc212c36b8726227cd7337afd5ce1a19571))
* **model-issues:** cite flagged elements by editor label, not bare id ([a039534](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/a0395343c32c77c98d327b5f55b6da145bb75d39))
* **readme:** add CI build-status badges (conformance gate, soundness, link-check) ([fedc48a](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/fedc48a556ebf48eec9d099e60c33c817e706336))
* **readme:** CI build-status badges (ok/failed) ([ad635b3](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/ad635b3754d3cfea421cf5eb672e04a32699162b))
* **release:** document SemVer policy and edit-to-bump classification (ADR-0002) ([0a0495e](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/0a0495e0fd38b3f5ec4159b72039240fbc73c436))
* repo language policy (DE default, technical=EN, Abnahme bilingual) + bilingual issue template + reporting via tracker ([8bc768c](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/8bc768ccb82c3f23ac7713d9f28b87b1292c1f3a))
* update references for the models/ restructure + reconcile model count to 8 ([76b4ef0](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/76b4ef0d2a3f9dc7d6eb256671e1cac5fa3e6860))


### Model refactoring

* **models:** move models into models/ and adopt kebab naming (ADR-0004) ([8277cd2](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/commit/8277cd2c8757c21e804f110034df1f6af792987a))
