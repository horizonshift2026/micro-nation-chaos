import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VALID_MINISTER_IDS } from '../src/data/ministers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const EVENTS_JSON_PATH = path.join(ROOT_DIR, 'data', 'events.json');
const GAMESTATE_PATH = path.join(ROOT_DIR, 'src', 'core', 'GameState.js');

const PLACEHOLDER_REGEX = /\b(TODO|TBD|FIXME|LOREM IPSUM|PLACEHOLDER|INSERT TEXT|SAMPLE EVENT|EVENT #\d+)\b|\{\{.+?\}\}/i;

test('data/events.json contains >= 140 unique, schema-valid events across all 6 categories', async () => {
  const raw = await fs.readFile(EVENTS_JSON_PATH, 'utf8');
  const events = JSON.parse(raw);

  assert.ok(Array.isArray(events), 'data/events.json must be a JSON array');
  assert.ok(events.length >= 140, `Expected >= 140 events, got ${events.length}`);
  assert.equal(events.length, 141, `Expected exact 141 events, got ${events.length}`);

  const expectedCounts = {
    domestic: 25,
    diplomacy: 25,
    economy: 22,
    chaosAndScience: 22,
    storyChainsAndMinisters: 22,
    militaryAndKaiju: 25
  };

  const actualCounts = {};
  const ids = new Set();
  const texts = new Set();

  for (const ev of events) {
    assert.equal(typeof ev.id, 'string');
    assert.ok(!ids.has(ev.id), `Duplicate event id: ${ev.id}`);
    ids.add(ev.id);

    const normalizedText = ev.text.trim().toLowerCase();
    assert.ok(!texts.has(normalizedText), `Duplicate event text: ${ev.id}`);
    texts.add(normalizedText);

    actualCounts[ev.category] = (actualCounts[ev.category] || 0) + 1;

    assert.ok(ev.text.trim().length >= 40, `Event text too short on ${ev.id}`);
    assert.ok(!PLACEHOLDER_REGEX.test(ev.text), `Placeholder detected in ${ev.id}.text`);
    assert.ok(!PLACEHOLDER_REGEX.test(ev.speaker), `Placeholder detected in ${ev.id}.speaker`);

    // Validate conditions
    assert.equal(typeof ev.conditions.minTurn, 'number');
    assert.equal(typeof ev.conditions.maxTurn, 'number');
    assert.ok(
      ev.conditions.requiredMinister === null || VALID_MINISTER_IDS.includes(ev.conditions.requiredMinister),
      `Invalid requiredMinister on ${ev.id}`
    );

    // Validate both choices
    for (const side of ['leftChoice', 'rightChoice']) {
      const choice = ev[side];
      assert.ok(choice && typeof choice === 'object', `${ev.id}.${side} missing`);
      assert.ok(choice.label.trim().length >= 3, `${ev.id}.${side}.label too short`);
      assert.ok(!PLACEHOLDER_REGEX.test(choice.label), `Placeholder detected in ${ev.id}.${side}.label`);
      assert.ok(choice.ministerQuip.trim().length >= 8, `${ev.id}.${side}.ministerQuip too short`);
      assert.ok(!PLACEHOLDER_REGEX.test(choice.ministerQuip), `Placeholder detected in ${ev.id}.${side}.ministerQuip`);

      for (const m of ['treasury', 'citizens', 'clout', 'chaos']) {
        assert.equal(typeof choice.effects[m], 'number', `${ev.id}.${side}.effects.${m} must be number`);
      }
      for (const r of ['petoria', 'turnip', 'neutralia']) {
        assert.equal(typeof choice.rivalEffects[r], 'number', `${ev.id}.${side}.rivalEffects.${r} must be number`);
      }
    }
  }

  for (const [cat, expected] of Object.entries(expectedCounts)) {
    assert.equal(actualCounts[cat], expected, `Category "${cat}" expected ${expected} events, got ${actualCounts[cat]}`);
  }

  // Referential integrity for unlockEventId
  let chainLinkCount = 0;
  for (const ev of events) {
    for (const side of ['leftChoice', 'rightChoice']) {
      const target = ev[side].unlockEventId;
      if (target !== null) {
        assert.ok(ids.has(target), `${ev.id}.${side}.unlockEventId points to missing "${target}"`);
        chainLinkCount += 1;
      }
    }
  }
  assert.ok(chainLinkCount >= 8, `Expected multi-part story chains with >= 8 unlockEventId links, got ${chainLinkCount}`);
});

test('src/core/GameState.js has zero DOM or browser global dependencies', async () => {
  const source = await fs.readFile(GAMESTATE_PATH, 'utf8');
  assert.doesNotMatch(source, /\b(document|window|localStorage|sessionStorage|HTMLElement)\b/);
});
