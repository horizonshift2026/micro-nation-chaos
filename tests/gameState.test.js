import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GameState } from '../src/core/GameState.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const EVENTS_JSON_PATH = path.resolve(__dirname, '..', 'data', 'events.json');

async function loadCompiledEvents() {
  const raw = await fs.readFile(EVENTS_JSON_PATH, 'utf8');
  return JSON.parse(raw);
}

function makeSeededRng(seed = 42) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('GameState never repeats an eventId across 45+ turns in a single run', async () => {
  const events = await loadCompiledEvents();
  const game = new GameState(events, { ministers: ['vibes', 'conspiracy'] }, makeSeededRng(101));

  const drawnIds = new Set();
  for (let i = 0; i < 45; i++) {
    // Keep meters safely centered so we test deck exhaustion/non-repetition cleanly
    game.meters = { treasury: 50, citizens: 50, clout: 50, chaos: 50 };
    if (game.status === 'victory') {
      game.enterEndlessMode();
    }
    const ev = game.drawNextEvent();
    assert.ok(ev, `Expected event on iteration ${i + 1}`);
    assert.ok(!drawnIds.has(ev.id), `Repeated eventId "${ev.id}" within same run!`);
    drawnIds.add(ev.id);
    game.applyChoice(i % 2 === 0 ? 'left' : 'right');
  }

  assert.equal(drawnIds.size, 45);
});

test('Story-chain unlockEventId follow-ups do not leak early and surface within 2-4 turns', async () => {
  const events = await loadCompiledEvents();
  // Fixed RNG returning 0.5 -> delay = 2 + floor(0.5 * 3) = 3 turns
  const game = new GameState(events, { ministers: [] }, () => 0.5);

  // Force stage 1 of the Ferret chain on Turn 2
  game.turn = 2;
  const stage1 = events.find((e) => e.id === 'chain_ferret_1');
  assert.ok(stage1);
  game.currentEvent = stage1;
  game.seenEventIds.add(stage1.id);

  const res = game.applyChoice('left');
  assert.ok(res.queuedFollowUp, 'Stage 1 choice should queue chain_ferret_2');
  assert.equal(res.queuedFollowUp.eventId, 'chain_ferret_2');
  assert.equal(res.queuedFollowUp.dueTurn, 5, 'Should be scheduled 3 turns later (Turn 5)');

  // Turns 3 and 4 should NOT draw chain_ferret_2 yet
  const turn3Ev = game.drawNextEvent();
  assert.notEqual(turn3Ev.id, 'chain_ferret_2');
  game.applyChoice('left');
  game.meters = { treasury: 50, citizens: 50, clout: 50, chaos: 50 };

  const turn4Ev = game.drawNextEvent();
  assert.notEqual(turn4Ev.id, 'chain_ferret_2');
  game.applyChoice('left');
  game.meters = { treasury: 50, citizens: 50, clout: 50, chaos: 50 };

  // Turn 5 MUST draw chain_ferret_2
  assert.equal(game.turn, 5);
  const turn5Ev = game.drawNextEvent();
  assert.equal(turn5Ev.id, 'chain_ferret_2');
});

test('Cabinet Minister passive math modifiers work as specified', () => {
  const sampleEvent = {
    id: 'test_ev',
    category: 'economy',
    speaker: 'Tester',
    avatarType: 'banker',
    text: 'A completely valid test scenario with enough text length for our test suite.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Risky Gain',
      effects: { treasury: 10, citizens: -10, clout: 6, chaos: 8 },
      rivalEffects: { petoria: -10, turnip: 0, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Risky choice quip!'
    },
    rightChoice: {
      label: 'Costly Crash',
      effects: { treasury: -8, citizens: -6, clout: -4, chaos: -4 },
      rivalEffects: { petoria: -5, turnip: 0, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Crash choice quip!'
    }
  };

  // 1. Minister of Vibes: Citizens drops 20% slower (-10 -> -8) and +2 Chaos per turn
  const vibesGame = new GameState([sampleEvent], { ministers: ['vibes'] });
  const vibesAdj = vibesGame.computeAdjustedEffects(sampleEvent.leftChoice);
  assert.equal(vibesAdj.effects.citizens, -8);
  assert.equal(vibesAdj.passiveChaos, 2);
  assert.equal(vibesAdj.totalEffects.chaos, 10);

  // 2. Minister of Crypto-Finance: +50% Treasury on risky gains (10 -> 15), 2x crashes on losses (-8 -> -16)
  const cryptoGame = new GameState([sampleEvent], { ministers: ['crypto'] });
  assert.equal(cryptoGame.computeAdjustedEffects(sampleEvent.leftChoice).effects.treasury, 15);
  assert.equal(cryptoGame.computeAdjustedEffects(sampleEvent.rightChoice).effects.treasury, -16);

  // 3. Minister of Petti-Diplomacy: 2x Clout gains (6 -> 12), 2x faster rival mood drops (-10 -> -20) & threshold 35
  const pettyGame = new GameState([sampleEvent], { ministers: ['petty'] });
  const pettyAdj = pettyGame.computeAdjustedEffects(sampleEvent.leftChoice);
  assert.equal(pettyAdj.effects.clout, 12);
  assert.equal(pettyAdj.rivalEffects.petoria, -20);
  assert.equal(pettyGame.getRetaliationThreshold(), 35);

  // 4. Minister of Duct Tape: Reduces all negative core meter penalties by 2, glitches one UI meter
  const ductGame = new GameState([sampleEvent], { ministers: ['ductTape'] }, () => 0.1);
  const ductAdj = ductGame.computeAdjustedEffects(sampleEvent.rightChoice);
  assert.deepEqual(ductAdj.effects, { treasury: -6, citizens: -4, clout: -2, chaos: -2 });
  assert.ok(['treasury', 'citizens', 'clout', 'chaos'].includes(ductGame.glitchedMeter));

  // 5. Minister of Conspiracy: -10 starting Clout (40) and reveals exact numeric preview
  const conspGame = new GameState([sampleEvent], { ministers: ['conspiracy'] });
  assert.equal(conspGame.meters.clout, 40);
  assert.equal(conspGame.showsExactPreview, true);
  conspGame.drawNextEvent();
  const preview = conspGame.previewChoice('left');
  assert.equal(preview.exact, true);
  assert.equal(preview.meters.treasury.exactDelta, 10);
  assert.equal(preview.meters.citizens.exactDelta, -10);

  // Without Conspiracy, exactDelta is hidden (null)
  const normalGame = new GameState([sampleEvent], { ministers: [] });
  normalGame.drawNextEvent();
  const normalPreview = normalGame.previewChoice('left');
  assert.equal(normalPreview.exact, false);
  assert.equal(normalPreview.meters.treasury.exactDelta, null);
  assert.equal(normalPreview.meters.treasury.magnitude, 'large');
});

test('All eight 0 and 100 meter game-over triggers resolve to the right ending', () => {
  const cases = [
    { meter: 'treasury', delta: -60, expectedId: 'treasury_0' },
    { meter: 'treasury', delta: 60, expectedId: 'treasury_100' },
    { meter: 'citizens', delta: -60, expectedId: 'citizens_0' },
    { meter: 'citizens', delta: 60, expectedId: 'citizens_100' },
    { meter: 'clout', delta: -60, expectedId: 'clout_0' },
    { meter: 'clout', delta: 60, expectedId: 'clout_100' },
    { meter: 'chaos', delta: -60, expectedId: 'chaos_0' },
    { meter: 'chaos', delta: 60, expectedId: 'chaos_100' }
  ];

  for (const c of cases) {
    const ev = {
      id: `end_${c.expectedId}`,
      category: 'domestic',
      speaker: 'Doomsday Clerk',
      avatarType: 'bureaucrat',
      text: 'Pressing this dramatic lever pushes a single national meter straight to the edge.',
      conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
      leftChoice: {
        label: 'Pull Lever',
        effects: { treasury: 0, citizens: 0, clout: 0, chaos: 0, [c.meter]: c.delta },
        rivalEffects: { petoria: 0, turnip: 0, neutralia: 0 },
        unlockEventId: null,
        setFlag: null,
        ministerQuip: 'Here comes the newspaper front page!'
      },
      rightChoice: {
        label: 'Ignore',
        effects: { treasury: 0, citizens: 0, clout: 0, chaos: 0 },
        rivalEffects: { petoria: 0, turnip: 0, neutralia: 0 },
        unlockEventId: null,
        setFlag: null,
        ministerQuip: 'Calm decision.'
      }
    };

    const game = new GameState([ev], { ministers: [] });
    game.drawNextEvent();
    const res = game.applyChoice('left');
    assert.equal(res.status, 'gameover', `Expected gameover for ${c.expectedId}`);
    assert.equal(res.ending.id, c.expectedId);
  }
});

test('Rival retaliation triggers when mood crosses threshold and Turn 40 unlocks Victory + Endless Mode', () => {
  const calmEvent = (i) => ({
    id: `turn_${i}`,
    category: 'diplomacy',
    speaker: 'Envoy',
    avatarType: 'diplomat',
    text: 'A diplomatic dispatch arrives at the palace requesting your signature on cheese forms.',
    conditions: { minTurn: 1, maxTurn: 99, requiredMinister: null, requiredRivalMood: null, flagTag: null },
    leftChoice: {
      label: 'Insult Petoria',
      effects: { treasury: 0, citizens: 0, clout: 0, chaos: 0 },
      rivalEffects: { petoria: -30, turnip: 0, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Spicy move!'
    },
    rightChoice: {
      label: 'Sign Politely',
      effects: { treasury: 0, citizens: 0, clout: 0, chaos: 0 },
      rivalEffects: { petoria: 0, turnip: 0, neutralia: 0 },
      unlockEventId: null,
      setFlag: null,
      ministerQuip: 'Smooth sailing!'
    }
  });

  const events = Array.from({ length: 42 }, (_, i) => calmEvent(i + 1));
  const game = new GameState(events, { ministers: [] }, () => 0.2);

  // Trigger Petoria retaliation on Turn 1 (50 - 30 = 20 <= 25)
  game.drawNextEvent();
  const res1 = game.applyChoice('left');
  assert.ok(res1.rivalBanner, 'Expected Petoria-Prime retaliation banner');
  assert.equal(res1.rivalBanner.type, 'retaliation');
  assert.equal(res1.rivalBanner.rivalId, 'petoria');

  // Survive to Turn 40
  game.meters = { treasury: 50, citizens: 50, clout: 50, chaos: 50 };
  for (let t = 2; t <= 40; t++) {
    game.drawNextEvent();
    const r = game.applyChoice('right');
    if (t < 40) {
      assert.equal(r.status, 'playing');
    } else {
      assert.equal(r.status, 'victory');
      assert.equal(r.ending.id, 'victory_40');
    }
  }

  // Enter Endless Mode and play Turn 41
  assert.equal(game.enterEndlessMode(), true);
  assert.equal(game.status, 'playing');
  assert.equal(game.endlessMode, true);
  assert.equal(game.turn, 41);
  const turn41Ev = game.drawNextEvent();
  assert.ok(turn41Ev);
});
