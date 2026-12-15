#!/usr/bin/env node
/**
 * Behavioural soundness check (STR-1…STR-4) — ADVISORY by default.
 *
 * Talks to the `rust_bpmn_analyzer` webserver (a BPMN-specific model checker;
 * github.com/timKraeuter/rust_bpmn_analyzer), pinned by image digest, over its
 * `POST /check_bpmn` JSON API. For each `.bpmn` it classifies:
 *
 *   SOUND        — all four properties fulfilled
 *   VIOLATION    — a supported model violates a property (the real finding):
 *                    OptionToComplete=STR-1, ProperCompletion=STR-2,
 *                    NoDeadActivities=STR-3, Safeness (1-safe, supports STR-2/4);
 *                    a deadlock/livelock (STR-4) surfaces as OptionToComplete=✗
 *   INCONCLUSIVE — the model uses elements outside the analyzer's supported subset
 *                  (`unsupported_elements`); e.g. OR-gateways, intermediate catch events,
 *                  typed start events (timer/message).
 *                  → human review, never a pass and never a hard block.
 *   ERROR        — the analyzer could not parse the model (malformed; also caught by
 *                  bpmnlint) → reported, non-blocking here.
 *
 * IMPORTANT (verified from the analyzer source): the API returns HTTP 200 even for a
 * violating model — there is NO exit-code signal from the tool. This wrapper derives
 * the verdict from `property_results[].fulfilled` / `unsupported_elements`. A naïve
 * "did the tool run" check would always pass. See docs/decisions/0003.
 *
 * Start the analyzer (pinned digest) first, e.g.:
 *   docker run -d --platform linux/amd64 -p 8090:8080 \
 *     tkra/rust_bpmn_analyzer@sha256:9d939b84e82ca0ef55e9b34847d55bacd32b293fc7ef670e53d37d2ebcd3778c
 *   SOUNDNESS_URL=http://localhost:8090/check_bpmn node tools/check-soundness.mjs
 *
 * Exit: 0 (advisory). With `--strict`, exit 1 if any SUPPORTED model has a VIOLATION
 * (INCONCLUSIVE/ERROR never block — they mean "remodel / human review", not "unsound").
 */
import { readFileSync } from 'node:fs';
import { resolveBpmnFiles } from './bpmn-files.mjs';
import { indexFromXml, labelForId } from './element-names.mjs';
import { routesFor, routeVariant } from './soundness-routes.mjs';

// Default host port 8090 (matches the documented `docker run -p 8090:8080` and avoids
// colliding with services commonly on 8080). Override with SOUNDNESS_URL.
const URL = process.env.SOUNDNESS_URL || 'http://localhost:8090/check_bpmn';
const PROPS = ['Safeness', 'OptionToComplete', 'ProperCompletion', 'NoDeadActivities'];
const STRICT = process.argv.includes('--strict');
const files = resolveBpmnFiles(process.argv.slice(2).filter((a) => !a.startsWith('--')));

if (!files.length) {
  console.log('soundness: no .bpmn files found — nothing to check.');
  process.exit(0);
}

async function check(file) {
  return checkXml(readFileSync(file, 'utf8'));
}

async function checkXml(xml) {
  // id → editor label, so the analyzer's element ids are locatable by a reviewer.
  let index = new Map();
  try { index = await indexFromXml(xml); } catch { /* malformed model → analyzer reports it below */ }
  const body = JSON.stringify({ bpmn_file_content: xml, properties_to_be_checked: PROPS });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), Number(process.env.SOUNDNESS_TIMEOUT_MS || 120000));
  try {
    const res = await fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body, signal: ctrl.signal });
    const text = await res.text();
    let j = null;
    try { j = JSON.parse(text); } catch { /* non-JSON */ }
    if (!j) return { kind: 'ERROR', detail: `HTTP ${res.status} non-JSON` };
    if ((j.unsupported_elements || []).length) {
      // Same editor labels as VIOLATION below, so the unsupported element is locatable, not a bare id.
      return { kind: 'INCONCLUSIVE', detail: [...new Set(j.unsupported_elements)].map((id) => labelForId(id, index)).join(', ') };
    }
    const viol = (j.property_results || []).filter((r) => !r.fulfilled);
    if (viol.length)
      return {
        kind: 'VIOLATION',
        properties: viol.map((v) => v.property),
        dead: (viol.find((v) => v.property === 'NoDeadActivities')?.problematic_elements || []).map((id) => labelForId(id, index)),
        detail: viol
          .map((v) => {
            const els = (v.problematic_elements || []).slice(0, 4).map((id) => labelForId(id, index));
            return `${v.property}${els.length ? ` [${els.join(', ')}]` : ''}`;
          })
          .join('; '),
      };
    return { kind: 'SOUND', detail: 'all properties fulfilled' };
  } catch (e) {
    if (e.name === 'AbortError') return { kind: 'ERROR', detail: 'timeout (state-space blowup — the webserver runs without POR)' };
    return { kind: 'ERROR', detail: `analyzer unreachable: ${e.message}` };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Alternative entry routes (tools/soundness-routes.json): check each declared route on its own,
 * in addition to the combined run above. Informational — it never changes the verdict or the
 * counters. A route is "clean" when nothing but NoDeadActivities is reported; an activity counts
 * as dead only if it is dead in EVERY route (it may belong to another route).
 */
async function checkRoutes(file) {
  const routes = routesFor(file);
  if (!routes) return;
  const xml = readFileSync(file, 'utf8');
  const results = [];
  for (const route of routes) {
    let r;
    try { r = await checkXml(routeVariant(xml, routes, route)); } catch (e) { r = { kind: 'ERROR', detail: e.message }; }
    results.push(r);
    console.log(`    ROUTE "${route.label}" (${route.start}): ${r.kind}: ${r.detail}`);
  }
  const verdicts = results.every((r) => r.kind === 'SOUND' || r.kind === 'VIOLATION');
  if (!verdicts) return console.log('    ROUTES: no verdict for at least one route.');
  const other = [...new Set(results.flatMap((r) => (r.properties || []).filter((p) => p !== 'NoDeadActivities')))];
  const deadEverywhere = results.map((r) => new Set(r.dead || [])).reduce((a, b) => new Set([...a].filter((x) => b.has(x))));
  if (!other.length && !deadEverywhere.size) console.log('    ROUTES: every declared entry route completes properly; no activity is dead in all routes.');
  else console.log(`    ROUTES: findings remain — ${[...other, ...(deadEverywhere.size ? [`dead in all routes: ${[...deadEverywhere].join(', ')}`] : [])].join('; ')}`);
}

// Fail fast with guidance if the analyzer is not reachable at all.
try {
  await fetch(URL.replace(/\/check_bpmn$/, '/'), { method: 'GET', signal: AbortSignal.timeout(3000) });
} catch {
  console.log(`soundness: analyzer not reachable at ${URL}.`);
  console.log('  Start it (pinned digest), then re-run — see the header of this file / docs/decisions/0003.');
  console.log('  Skipping (advisory).');
  process.exit(0);
}

const icon = { SOUND: '✓', VIOLATION: '✖', INCONCLUSIVE: '?', ERROR: '!' };
let violations = 0;
let inconclusive = 0;
console.log(`soundness: checking ${files.length} file(s) via ${URL}\n`);
for (const file of files) {
  const r = await check(file);
  if (r.kind === 'VIOLATION') violations++;
  if (r.kind === 'INCONCLUSIVE' || r.kind === 'ERROR') inconclusive++;
  console.log(`${icon[r.kind]} ${file}`);
  console.log(`    ${r.kind}: ${r.detail}`);
  await checkRoutes(file);
  console.log('');
}

console.log('---------------------------------------------------------------');
console.log(`soundness: ${violations} violation(s), ${inconclusive} inconclusive/error, ${files.length - violations - inconclusive} sound.`);
console.log('Note: INCONCLUSIVE = unsupported elements (OR-gateways, intermediate catch events, typed start events such as timer/message) → human review / remodel, never a pass.');
if (STRICT && violations) {
  console.error('soundness: FAIL (--strict) — a supported model violates a soundness property.');
  process.exit(1);
}
console.log(STRICT ? 'soundness: OK (--strict; no supported-model violations).' : 'soundness: advisory run complete (use --strict to fail on supported-model violations).');
