---
name: bpmn-soundness
description: Run the behavioural soundness check (acceptance-test STR-1..4) on the pathway models via the rust_bpmn_analyzer model checker (pinned Docker image), classifying each model SOUND / VIOLATION / INCONCLUSIVE / ERROR. Use to gather STR evidence. Advisory — an INCONCLUSIVE (unsupported elements) or ERROR (no usable verdict) is never a pass, and the overall acceptance test stays human.
---

# BPMN soundness (advisory)

> **🔒 Model guard — read-only.** Never edit, reformat, or otherwise modify a `.bpmn`
> model or its `.svg` export, *not even to fix a violation this skill finds*. The models are
> the human-authored source artifact and are **not clinically validated** (see
> [`DISCLAIMER.md`](../../DISCLAIMER.md)); their clinical content changes only via a human
> modeler, and every change is re-confirmed for face validity in the acceptance test
> (**SEM-6**). Found a BPMN-XML problem? **Report it** in
> [`docs/model-issues/`](../../docs/model-issues/) and propose a GitHub issue
> ([template](../../.github/ISSUE_TEMPLATE/bpmn-model-issue.md)) — do not change the model.
> Enforced in Claude Code by the `guard-model-files` PreToolUse hook.

The verdict comes from the analyzer's JSON, **not** from "did the tool run" — the API
returns HTTP 200 even for a violating or unsupported model (the exit-0 trap). The
wrapper handles this; your job is to run it and read the result honestly.

## Run

Start the analyzer (pinned by digest), then run the wrapper:

```bash
docker run -d --platform linux/amd64 -p 8090:8080 \
  tkra/rust_bpmn_analyzer@sha256:9d939b84e82ca0ef55e9b34847d55bacd32b293fc7ef670e53d37d2ebcd3778c
SOUNDNESS_URL=http://localhost:8090/check_bpmn npm run check:soundness
# add -- --strict to fail on a SUPPORTED model's violation
```

If the analyzer is not reachable, the wrapper skips (advisory, exit 0). In CI this runs
non-blocking via `.github/workflows/soundness.yml` (the analyzer as a service container).

## Interpreting results (per model)

| Result | Meaning | Acceptance-test implication |
|---|---|---|
| **SOUND** | all four properties fulfilled | STR-1…4 evidence = OK |
| **VIOLATION** | a supported model violates one of the four requested properties: OptionToComplete=STR-1, ProperCompletion=STR-2, NoDeadActivities=STR-3; Safeness (1-safe) is supporting evidence for STR-2/STR-4; a deadlock/livelock (STR-4) shows as OptionToComplete=✗. Each failed property lists its `problematic_elements` as `"Name" (id)` / `‹unnamed Type› (id)` | a real STR finding — **report it** (a human modeler fixes the model) |
| **INCONCLUSIVE** | model uses elements outside the analyzer's supported subset (`unsupported_elements`): OR-gateways, `intermediateCatchEvent`s **and typed start events** (e.g. the timer start event "Termin für das Patientengespräch" (`Event_0wmvigt`) in `patient-consultation`); the wrapper prints them as `"Name" (id)` / `‹unnamed Type› (id)` — the same format as VIOLATION | **human review / remodel — NOT a pass** |
| **ERROR** (icon `!`) | the analyzer gave no usable verdict: a non-JSON response, a timeout (`timeout (state-space blowup — the webserver runs without POR)` → raise `SOUNDNESS_TIMEOUT_MS`), the analyzer went unreachable mid-run, or the model could not be parsed. A model the analyzer cannot parse surfaces as `ERROR: analyzer unreachable: fetch failed` — the analyzer drops the connection but stays up; `curl http://localhost:8090/` tells "analyzer down" and "model unparsable" apart | counted together with INCONCLUSIVE in the summary; **treat like INCONCLUSIVE — human review, never a pass** |

## Hard rules

- **Alternative entry routes:** for models declared in `tools/soundness-routes.json` the wrapper also prints one `ROUTE "<label>" (<start id>)` line per declared route and a closing `ROUTES:` line. Report both the combined verdict and the per-route result; the per-route result is evidence for a justified obligation ("Auflage begründet") in the acceptance record, never a pass (ADR-0003, amendment 2026-12-15).
- **Never** treat INCONCLUSIVE or ERROR as sound, and never flip the `bpmn-acceptance`
  Protokoll STR rows from `HUMAN-INPUT-NEEDED` to ✓ on an INCONCLUSIVE or ERROR result.
- As of the 2026-06-25 pilot (run over the seven models then in the set; the set is now
  ten, and the 2026-09-04 per-model scan recorded a run for every model — see the per-model issues), **4 of 7 were inconclusive**
  (OR-gateways + catch events) and the 3 analyzable ones violated on existing structural
  defects — so this is **advisory** until the model remodel. Current (2026-09-04, ten models): 5 VIOLATION (screening, diagnostic, tumor-board,
  molecular-tumor-board, initial-entry) / 5 INCONCLUSIVE (overarching, patient-consultation,
  treatment, palliative-care, aftercare) / 0 SOUND / 0 ERROR — per-model records in issues
  #78–#86, #89 (parent
  [#49](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/49)). See
  `docs/decisions/0003-soundness-tooling.md`.
- Inter-process (Call Activity composition) soundness is **not** covered by checking the
  files independently — that stays human review.
