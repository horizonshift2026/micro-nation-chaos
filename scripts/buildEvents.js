import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import domesticEvents from '../src/decks/domestic.js';
import diplomacyEvents from '../src/decks/diplomacy.js';
import economyEvents from '../src/decks/economy.js';
import chaosAndScienceEvents from '../src/decks/chaosAndScience.js';
import storyChainsAndMinistersEvents from '../src/decks/storyChainsAndMinisters.js';
import militaryAndKaijuEvents from '../src/decks/militaryAndKaiju.js';
import { VALID_MINISTER_IDS } from '../src/data/ministers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'data', 'events.json');

const EXPECTED_DECKS = [
  { name: 'domestic', minCount: 25, events: domesticEvents },
  { name: 'diplomacy', minCount: 25, events: diplomacyEvents },
  { name: 'economy', minCount: 22, events: economyEvents },
  { name: 'chaosAndScience', minCount: 22, events: chaosAndScienceEvents },
  { name: 'storyChainsAndMinisters', minCount: 22, events: storyChainsAndMinistersEvents },
  { name: 'militaryAndKaiju', minCount: 25, events: militaryAndKaijuEvents }
];

const VALID_AVATAR_TYPES = new Set([
  'bureaucrat',
  'citizen',
  'techbro',
  'general',
  'diplomat',
  'banker',
  'scientist',
  'kaiju',
  'alien',
  'celebrity',
  'minister_vibes',
  'minister_crypto',
  'minister_petty',
  'minister_ductTape',
  'minister_conspiracy'
]);

const PLACEHOLDER_REGEX = /\b(TODO|TBD|FIXME|LOREM IPSUM|PLACEHOLDER|INSERT TEXT|SAMPLE EVENT|EVENT #\d+)\b|\{\{.+?\}\}/i;
const METER_KEYS = ['treasury', 'citizens', 'clout', 'chaos'];
const RIVAL_KEYS = ['petoria', 'turnip', 'neutralia'];

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Event validation failed: ${message}`);
  }
}

function validateChoice(choice, side, eventId) {
  assert(choice && typeof choice === 'object', `${eventId}.${side} must be an object`);
  assert(typeof choice.label === 'string' && choice.label.trim().length >= 3, `${eventId}.${side}.label must be a non-empty string`);
  assert(!PLACEHOLDER_REGEX.test(choice.label), `${eventId}.${side}.label contains placeholder text`);
  assert(typeof choice.ministerQuip === 'string' && choice.ministerQuip.trim().length >= 8, `${eventId}.${side}.ministerQuip must be a punchy string`);
  assert(!PLACEHOLDER_REGEX.test(choice.ministerQuip), `${eventId}.${side}.ministerQuip contains placeholder text`);

  assert(choice.effects && typeof choice.effects === 'object', `${eventId}.${side}.effects missing`);
  for (const key of METER_KEYS) {
    assert(typeof choice.effects[key] === 'number' && Number.isFinite(choice.effects[key]), `${eventId}.${side}.effects.${key} must be a finite number`);
  }

  assert(choice.rivalEffects && typeof choice.rivalEffects === 'object', `${eventId}.${side}.rivalEffects missing`);
  for (const key of RIVAL_KEYS) {
    assert(typeof choice.rivalEffects[key] === 'number' && Number.isFinite(choice.rivalEffects[key]), `${eventId}.${side}.rivalEffects.${key} must be a finite number`);
  }

  assert(choice.unlockEventId === null || typeof choice.unlockEventId === 'string', `${eventId}.${side}.unlockEventId must be string or null`);
  assert(choice.setFlag === null || typeof choice.setFlag === 'string', `${eventId}.${side}.setFlag must be string or null`);
}

function validateEvent(event, expectedCategory) {
  assert(event && typeof event === 'object', `Event in ${expectedCategory} is not an object`);
  assert(typeof event.id === 'string' && event.id.trim().length >= 3, `Invalid event id in ${expectedCategory}`);
  assert(event.category === expectedCategory, `${event.id} has category "${event.category}" instead of "${expectedCategory}"`);
  assert(typeof event.speaker === 'string' && event.speaker.trim().length >= 2, `${event.id}.speaker invalid`);
  assert(VALID_AVATAR_TYPES.has(event.avatarType), `${event.id}.avatarType "${event.avatarType}" is not supported`);
  assert(typeof event.text === 'string' && event.text.trim().length >= 40, `${event.id}.text is too short`);
  assert(!PLACEHOLDER_REGEX.test(event.text), `${event.id}.text contains placeholder text`);
  assert(!PLACEHOLDER_REGEX.test(event.speaker), `${event.id}.speaker contains placeholder text`);

  const cond = event.conditions;
  assert(cond && typeof cond === 'object', `${event.id}.conditions missing`);
  assert(typeof cond.minTurn === 'number' && cond.minTurn >= 1, `${event.id}.conditions.minTurn must be >= 1`);
  assert(typeof cond.maxTurn === 'number' && cond.maxTurn >= cond.minTurn, `${event.id}.conditions.maxTurn must be >= minTurn`);
  assert(
    cond.requiredMinister === null || VALID_MINISTER_IDS.includes(cond.requiredMinister),
    `${event.id}.conditions.requiredMinister "${cond.requiredMinister}" invalid`
  );
  if (cond.requiredRivalMood !== null) {
    assert(typeof cond.requiredRivalMood === 'object', `${event.id}.conditions.requiredRivalMood must be null or object`);
    assert(RIVAL_KEYS.includes(cond.requiredRivalMood.rival), `${event.id}.conditions.requiredRivalMood.rival invalid`);
    const hasBound = typeof cond.requiredRivalMood.min === 'number' || typeof cond.requiredRivalMood.max === 'number';
    assert(hasBound, `${event.id}.conditions.requiredRivalMood needs min or max`);
  }
  assert(cond.flagTag === null || typeof cond.flagTag === 'string', `${event.id}.conditions.flagTag must be string or null`);

  validateChoice(event.leftChoice, 'leftChoice', event.id);
  validateChoice(event.rightChoice, 'rightChoice', event.id);
}

export async function buildEvents() {
  const allEvents = [];
  const seenIds = new Set();
  const seenTexts = new Set();
  const countsByCategory = {};

  for (const deck of EXPECTED_DECKS) {
    assert(Array.isArray(deck.events), `Deck "${deck.name}" must export an array`);
    assert(
      deck.events.length >= deck.minCount,
      `Deck "${deck.name}" has ${deck.events.length} events, expected at least ${deck.minCount}`
    );

    countsByCategory[deck.name] = deck.events.length;

    for (const event of deck.events) {
      validateEvent(event, deck.name);
      assert(!seenIds.has(event.id), `Duplicate event id "${event.id}"`);
      const normalizedText = event.text.trim().toLowerCase();
      assert(!seenTexts.has(normalizedText), `Duplicate event text on "${event.id}"`);
      seenIds.add(event.id);
      seenTexts.add(normalizedText);
      allEvents.push(event);
    }
  }

  // Referential integrity check for unlockEventId
  for (const event of allEvents) {
    for (const side of ['leftChoice', 'rightChoice']) {
      const targetId = event[side].unlockEventId;
      if (targetId !== null) {
        assert(seenIds.has(targetId), `${event.id}.${side}.unlockEventId references missing event "${targetId}"`);
        assert(targetId !== event.id, `${event.id}.${side}.unlockEventId cannot self-reference`);
      }
    }
  }

  assert(allEvents.length >= 140, `Expected at least 140 total events, got ${allEvents.length}`);

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, `${JSON.stringify(allEvents, null, 2)}\n`, 'utf8');

  return {
    total: allEvents.length,
    countsByCategory,
    outputPath: OUTPUT_PATH
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  buildEvents()
    .then(({ total, countsByCategory, outputPath }) => {
      console.log(`Compiled ${total} unique validated events into ${outputPath}`);
      for (const [cat, count] of Object.entries(countsByCategory)) {
        console.log(`  - ${cat}: ${count}`);
      }
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
}
