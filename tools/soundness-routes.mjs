/**
 * Entry routes for the soundness check (STR-1…STR-4).
 *
 * Why: the analyzer puts a token on EVERY blank start event of the collaboration at once.
 * A model that offers alternative entry routes (e.g. "own initiative" vs. "invited by the
 * practice") is then checked as if both happened in the same case — every end event is reached
 * twice and the run reports ProperCompletion violations that are an artefact of the check, not of
 * the pathway. For such models `tools/soundness-routes.json` declares the alternative blank start
 * events; `check-soundness.mjs` then checks each route on its own, IN ADDITION to the combined run.
 *
 * How: for one route the other declared blank start events are disabled IN MEMORY by giving them a
 * message event definition without a message flow (the analyzer never triggers such a start). The
 * model file is never touched. Which start events are alternatives is a modelling statement and is
 * decided by a human maintainer — the JSON file records that decision, the tool only applies it.
 */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROUTES_FILE = path.join(HERE, 'soundness-routes.json');

/** Declared routes for a repo-relative model path, or null. */
export function routesFor(file, routesFile = ROUTES_FILE) {
  if (!existsSync(routesFile)) return null;
  const all = JSON.parse(readFileSync(routesFile, 'utf8'));
  const key = file.split(path.sep).join('/').replace(/^\.\//, '');
  const entry = all[key];
  return entry && Array.isArray(entry.routes) && entry.routes.length > 1 ? entry.routes : null;
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Disable one blank start event in memory (adds a message event definition). Throws if not found or already typed. */
export function disableBlankStart(xml, id) {
  const open = new RegExp(`<((?:[\\w-]+:)?)startEvent\\b([^>]*\\bid="${esc(id)}"[^>]*?)(/?)>`);
  const m = open.exec(xml);
  if (!m) throw new Error(`start event ${id} not found`);
  const [tag, prefix, , selfClosing] = m;
  const def = `<${prefix}messageEventDefinition id="SoundnessRoute_${id}" />`;
  if (selfClosing) return xml.replace(tag, `${tag.slice(0, -2).trimEnd()}>${def}</${prefix}startEvent>`);
  const close = `</${prefix}startEvent>`;
  const end = xml.indexOf(close, m.index);
  if (end < 0) throw new Error(`start event ${id} is not closed`);
  if (/EventDefinition\b/.test(xml.slice(m.index, end))) throw new Error(`start event ${id} is not a blank start event`);
  return xml.slice(0, end) + def + xml.slice(end);
}

/** XML variant in which only `route.start` of the declared alternative start events stays active. */
export function routeVariant(xml, routes, route) {
  return routes.filter((r) => r.start !== route.start).reduce((x, r) => disableBlankStart(x, r.start), xml);
}
