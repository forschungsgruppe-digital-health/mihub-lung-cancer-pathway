import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { disableBlankStart, routeVariant, routesFor } from '../soundness-routes.mjs';

const XML = `<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"><bpmn:process id="P">
<bpmn:startEvent id="A" name="a"><bpmn:outgoing>f1</bpmn:outgoing></bpmn:startEvent>
<bpmn:startEvent id="B"><bpmn:outgoing>f2</bpmn:outgoing></bpmn:startEvent>
<bpmn:startEvent id="M"><bpmn:outgoing>f3</bpmn:outgoing><bpmn:messageEventDefinition id="m" /></bpmn:startEvent>
<startEvent id="S" />
</bpmn:process></bpmn:definitions>`;

test('disableBlankStart adds a message event definition with the element prefix', () => {
  const out = disableBlankStart(XML, 'A');
  assert.match(out, /<bpmn:startEvent id="A" name="a"><bpmn:outgoing>f1<\/bpmn:outgoing><bpmn:messageEventDefinition id="SoundnessRoute_A" \/><\/bpmn:startEvent>/);
  assert.ok(out.includes('<bpmn:startEvent id="B"><bpmn:outgoing>f2</bpmn:outgoing></bpmn:startEvent>'));
});

test('disableBlankStart handles a self-closing start event in the default namespace', () => {
  assert.ok(disableBlankStart(XML, 'S').includes('<startEvent id="S"><messageEventDefinition id="SoundnessRoute_S" /></startEvent>'));
});

test('disableBlankStart refuses unknown and already typed start events', () => {
  assert.throws(() => disableBlankStart(XML, 'X'), /not found/);
  assert.throws(() => disableBlankStart(XML, 'M'), /not a blank start event/);
});

test('routeVariant keeps the active start and disables the other declared ones', () => {
  const routes = [{ label: 'a', start: 'A' }, { label: 'b', start: 'B' }];
  const out = routeVariant(XML, routes, routes[0]);
  assert.ok(!out.includes('SoundnessRoute_A'));
  assert.ok(out.includes('SoundnessRoute_B'));
});

test('every declared route start exists as a blank start event in its model', () => {
  const all = JSON.parse(readFileSync(new URL('../soundness-routes.json', import.meta.url), 'utf8'));
  for (const [file, entry] of Object.entries(all)) {
    const xml = readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
    assert.ok(routesFor(file), `${file}: at least two routes`);
    for (const r of entry.routes) assert.doesNotThrow(() => disableBlankStart(xml, r.start), `${file}: ${r.start}`);
  }
});
