import { MINISTER_MAP } from '../data/ministers.js';
import { RIVALS, RIVAL_IDS } from '../data/rivals.js';
import { ENDINGS, DEFAULT_FLAG } from '../data/presets.js';

export const CORE_METERS = ['treasury', 'citizens', 'clout', 'chaos'];

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Pure, DOM-free core state machine for Micro-Nation Chaos.
 * Designed for direct unit testing in Node.js and 1:1 porting to Godot 4 GDScript.
 */
export class GameState {
  constructor(events = [], config = {}, rng = Math.random) {
    this.events = Array.isArray(events) ? events : [];
    this.eventById = new Map(this.events.map((ev) => [ev.id, ev]));
    this.rng = typeof rng === 'function' ? rng : Math.random;

    // Identify all event IDs that are follow-up targets of unlockEventId chains
    this.chainTargetIds = new Set();
    for (const ev of this.events) {
      if (ev.leftChoice?.unlockEventId) this.chainTargetIds.add(ev.leftChoice.unlockEventId);
      if (ev.rightChoice?.unlockEventId) this.chainTargetIds.add(ev.rightChoice.unlockEventId);
    }

    this.nationName = (config.nationName || 'The Democratic Republic of Snackistan').trim();
    this.motto = (config.motto || 'In Vibes We Trust').trim();
    this.flag = { ...DEFAULT_FLAG, ...(config.flag || {}) };
    this.ministers = Array.isArray(config.ministers)
      ? [...new Set(config.ministers.filter((id) => Boolean(MINISTER_MAP[id])))].slice(0, 2)
      : [];

    this.meters = {
      treasury: 50,
      citizens: 50,
      clout: this.hasMinister('conspiracy') ? 40 : 50,
      chaos: 50
    };

    this.rivals = {
      petoria: 50,
      turnip: 50,
      neutralia: 50
    };

    this.rivalCooldowns = {
      petoria: 0,
      turnip: 0,
      neutralia: 0
    };

    this.turn = 1;
    this.maxTurns = config.maxTurns || 40;
    this.endlessMode = false;
    this.status = 'playing'; // 'playing' | 'victory' | 'gameover'
    this.ending = null;

    this.seenEventIds = new Set();
    this.flags = new Set();
    this.pendingChainQueue = []; // [{ eventId, dueTurn, minDrawTurn, maxDrawTurn }]
    this.currentEvent = null;
    this.lastCategory = null;
    this.history = [];

    // Stats for achievements & end-of-run summary
    this.retaliationsTriggered = 0;
    this.storyChainsPlayed = 0;
    this.turnsCompleted = 0;

    // Minister of Duct Tape randomly glitches one UI meter per run
    this.glitchedMeter = this.hasMinister('ductTape')
      ? CORE_METERS[Math.floor(this.rng() * CORE_METERS.length)]
      : null;
  }

  hasMinister(ministerId) {
    return this.ministers.includes(ministerId);
  }

  get showsExactPreview() {
    return this.hasMinister('conspiracy');
  }

  getRetaliationThreshold() {
    return this.hasMinister('petty') ? 35 : 25;
  }

  /**
   * Determines whether a choice counts as a "risky" financial choice
   * for the Minister of Crypto-Finance's +50% bonus.
   */
  isRiskyChoice(choice) {
    if (!choice || !choice.effects) return false;
    const e = choice.effects;
    return (
      e.treasury > 0 &&
      (e.chaos >= 5 || e.citizens < 0 || e.clout < 0 || e.treasury >= 10)
    );
  }

  /**
   * Computes modified core meter deltas and rival mood deltas according to hired Cabinet Ministers.
   */
  computeAdjustedEffects(choice) {
    const effects = {
      treasury: choice.effects.treasury || 0,
      citizens: choice.effects.citizens || 0,
      clout: choice.effects.clout || 0,
      chaos: choice.effects.chaos || 0
    };

    const rivalEffects = {
      petoria: choice.rivalEffects.petoria || 0,
      turnip: choice.rivalEffects.turnip || 0,
      neutralia: choice.rivalEffects.neutralia || 0
    };

    // 1. Minister of Vibes: Citizens drops 20% slower
    if (this.hasMinister('vibes') && effects.citizens < 0) {
      effects.citizens = Math.round(effects.citizens * 0.8);
    }

    // 2. Minister of Crypto-Finance: +50% Treasury on risky gains, 2x harder crashes on losses
    if (this.hasMinister('crypto')) {
      if (this.isRiskyChoice(choice)) {
        effects.treasury = Math.round(effects.treasury * 1.5);
      } else if (effects.treasury < 0) {
        effects.treasury = effects.treasury * 2;
      }
    }

    // 3. Minister of Petti-Diplomacy: 2x Clout gains, 2x faster rival mood drops
    if (this.hasMinister('petty')) {
      if (effects.clout > 0) {
        effects.clout = effects.clout * 2;
      }
      for (const rivalId of RIVAL_IDS) {
        if (rivalEffects[rivalId] < 0) {
          rivalEffects[rivalId] = rivalEffects[rivalId] * 2;
        }
      }
    }

    // 4. Minister of Duct Tape: Reduces every negative core meter penalty by 2
    if (this.hasMinister('ductTape')) {
      for (const meter of CORE_METERS) {
        if (effects[meter] < 0) {
          effects[meter] = Math.min(0, effects[meter] + 2);
        }
      }
    }

    // Include Minister of Vibes automatic +2 Chaos per turn in total turn delta
    const passiveChaos = this.hasMinister('vibes') ? 2 : 0;

    return {
      effects,
      rivalEffects,
      passiveChaos,
      totalEffects: {
        ...effects,
        chaos: effects.chaos + passiveChaos
      }
    };
  }

  /**
   * Returns choice preview data for the HUD.
   * With Minister of Conspiracy, exposes exact signed numbers; otherwise vague dot tiers.
   */
  previewChoice(side) {
    if (!this.currentEvent) return null;
    const choice = side === 'left' ? this.currentEvent.leftChoice : this.currentEvent.rightChoice;
    if (!choice) return null;

    const { totalEffects } = this.computeAdjustedEffects(choice);
    const exact = this.showsExactPreview;
    const meters = {};

    for (const meter of CORE_METERS) {
      const delta = totalEffects[meter];
      const absDelta = Math.abs(delta);
      let magnitude = 'none';
      if (absDelta >= 9) magnitude = 'large';
      else if (absDelta >= 1) magnitude = 'small';

      meters[meter] = {
        magnitude,
        direction: delta > 0 ? 'up' : delta < 0 ? 'down' : 'neutral',
        exactDelta: exact ? delta : null
      };
    }

    return {
      side,
      label: choice.label,
      exact,
      meters
    };
  }

  /**
   * Checks whether an event's conditions match current run state.
   */
  matchesConditions(event, ignoreMaxTurn = false) {
    const cond = event.conditions;
    if (!cond) return true;

    if (this.turn < cond.minTurn) return false;
    if (!ignoreMaxTurn && this.turn > cond.maxTurn) return false;

    if (cond.requiredMinister && !this.hasMinister(cond.requiredMinister)) {
      return false;
    }

    if (cond.flagTag && !this.flags.has(cond.flagTag)) {
      return false;
    }

    if (cond.requiredRivalMood) {
      const { rival, min, max } = cond.requiredRivalMood;
      const mood = this.rivals[rival];
      if (typeof min === 'number' && mood < min) return false;
      if (typeof max === 'number' && mood > max) return false;
    }

    return true;
  }

  /**
   * Draws the next non-repeating event using smart prioritization:
   * 1. Due story-chain follow-ups (guaranteed within 2-4 turns of unlockEventId)
   * 2. Weighted unseen events matching turn bracket, hired ministers, flags & rival tension
   */
  drawNextEvent() {
    if (this.status !== 'playing') return null;

    // 1. Prioritize unlocked story-chain follow-ups once due (2-4 turns after trigger)
    const dueIndex = this.pendingChainQueue.findIndex(
      (item) =>
        !this.seenEventIds.has(item.eventId) &&
        this.turn >= item.dueTurn &&
        this.eventById.has(item.eventId)
    );

    if (dueIndex !== -1) {
      const [queued] = this.pendingChainQueue.splice(dueIndex, 1);
      const chainEvent = this.eventById.get(queued.eventId);
      this.seenEventIds.add(chainEvent.id);
      this.lastCategory = chainEvent.category;
      this.currentEvent = chainEvent;
      this.storyChainsPlayed += 1;
      return chainEvent;
    }

    // 2. Gather eligible unseen non-locked events
    let candidates = this.events.filter((ev) => {
      if (this.seenEventIds.has(ev.id)) return false;
      if (this.chainTargetIds.has(ev.id)) return false;
      return this.matchesConditions(ev, false);
    });

    // Fallback for deep Endless Mode if turn-bracketed cards are exhausted
    if (candidates.length === 0) {
      candidates = this.events.filter((ev) => {
        if (this.seenEventIds.has(ev.id)) return false;
        if (this.chainTargetIds.has(ev.id)) return false;
        return this.matchesConditions(ev, true);
      });
    }

    // Final fallback: any unseen event (still never repeating an eventId!)
    if (candidates.length === 0) {
      candidates = this.events.filter((ev) => !this.seenEventIds.has(ev.id));
    }

    if (candidates.length === 0) {
      this.currentEvent = null;
      return null;
    }

    // 3. Weighted selection favoring active ministers, turn bracket, story starters & variety
    const weighted = candidates.map((ev) => {
      let weight = 10;

      if (ev.conditions.requiredMinister && this.hasMinister(ev.conditions.requiredMinister)) {
        weight += 28;
      }

      const startsChain = Boolean(ev.leftChoice.unlockEventId || ev.rightChoice.unlockEventId);
      if (startsChain) {
        weight += 14;
      }

      if (ev.conditions.flagTag && this.flags.has(ev.conditions.flagTag)) {
        weight += 16;
      }

      if (ev.conditions.requiredRivalMood) {
        weight += 15;
      }

      const turnGap = this.turn - ev.conditions.minTurn;
      if (turnGap >= 0 && turnGap <= 5) {
        weight += 8;
      }

      if (ev.conditions.maxTurn <= 30) {
        weight += 6;
      }

      if (ev.category === this.lastCategory) {
        weight = Math.max(2, Math.round(weight * 0.35));
      }

      return { event: ev, weight };
    });

    const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
    let roll = this.rng() * totalWeight;
    let selected = weighted[weighted.length - 1].event;

    for (const item of weighted) {
      roll -= item.weight;
      if (roll <= 0) {
        selected = item.event;
        break;
      }
    }

    this.seenEventIds.add(selected.id);
    this.lastCategory = selected.category;
    this.currentEvent = selected;
    return selected;
  }

  /**
   * Picks which hired Cabinet Minister delivers the commentary bubble for the current card/choice.
   */
  pickCommentaryMinister(event) {
    if (this.ministers.length === 0) return null;

    if (event?.conditions?.requiredMinister && this.hasMinister(event.conditions.requiredMinister)) {
      return MINISTER_MAP[event.conditions.requiredMinister];
    }

    for (const id of this.ministers) {
      const m = MINISTER_MAP[id];
      if (m && event && m.affinities.includes(event.category)) {
        return m;
      }
    }

    return MINISTER_MAP[this.ministers[this.turn % this.ministers.length]] || null;
  }

  /**
   * Resolves the player's choice ('left' | 'right'), applies minister math, updates rivals,
   * queues story-chain unlocks, checks retaliations, and evaluates 0/100 endings or Turn 40 victory.
   */
  applyChoice(side) {
    if (this.status !== 'playing' || !this.currentEvent) {
      return null;
    }

    const event = this.currentEvent;
    const choice = side === 'left' ? event.leftChoice : event.rightChoice;
    if (!choice) {
      throw new Error(`Invalid choice side "${side}"`);
    }

    const { effects, rivalEffects, passiveChaos, totalEffects } = this.computeAdjustedEffects(choice);

    const beforeMeters = { ...this.meters };
    for (const meter of CORE_METERS) {
      this.meters[meter] = clamp(this.meters[meter] + totalEffects[meter], 0, 100);
    }

    for (const rivalId of RIVAL_IDS) {
      this.rivals[rivalId] = clamp(this.rivals[rivalId] + rivalEffects[rivalId], 0, 100);
      if (this.rivalCooldowns[rivalId] > 0) {
        this.rivalCooldowns[rivalId] -= 1;
      }
    }

    if (choice.setFlag) {
      this.flags.add(choice.setFlag);
    }

    // Queue unlocked story-chain follow-up to appear 2-4 turns later
    let queuedFollowUp = null;
    if (
      choice.unlockEventId &&
      this.eventById.has(choice.unlockEventId) &&
      !this.seenEventIds.has(choice.unlockEventId) &&
      !this.pendingChainQueue.some((q) => q.eventId === choice.unlockEventId)
    ) {
      const delay = 2 + Math.floor(this.rng() * 3); // 2, 3, or 4 turns
      queuedFollowUp = {
        eventId: choice.unlockEventId,
        dueTurn: this.turn + delay,
        minDrawTurn: this.turn + 2,
        maxDrawTurn: this.turn + 4
      };
      this.pendingChainQueue.push(queuedFollowUp);
    }

    // Evaluate rival retaliation or alliance banners
    const rivalBanner = this.evaluateRivalReactions();
    if (rivalBanner) {
      for (const meter of CORE_METERS) {
        this.meters[meter] = clamp(this.meters[meter] + (rivalBanner.effects[meter] || 0), 0, 100);
      }
    }

    const commentaryMinister = this.pickCommentaryMinister(event);
    const completedTurn = this.turn;
    this.turnsCompleted += 1;

    // Check 0 / 100 game-over thresholds first
    const gameOverEnding = this.checkMeterEndings();
    if (gameOverEnding) {
      this.status = 'gameover';
      this.ending = gameOverEnding;
    } else if (!this.endlessMode && completedTurn >= this.maxTurns) {
      this.status = 'victory';
      this.ending = ENDINGS.victory_40;
    } else {
      this.turn += 1;
    }

    const resolution = {
      turn: completedTurn,
      eventId: event.id,
      side,
      choiceLabel: choice.label,
      beforeMeters,
      afterMeters: { ...this.meters },
      appliedEffects: totalEffects,
      baseEffects: effects,
      passiveChaos,
      rivalEffects,
      rivals: { ...this.rivals },
      rivalBanner,
      queuedFollowUp,
      minister: commentaryMinister,
      ministerQuip: choice.ministerQuip,
      status: this.status,
      ending: this.ending
    };

    this.history.push(resolution);
    this.currentEvent = null;
    return resolution;
  }

  /**
   * Checks whether any rival crossed retaliation (low mood) or alliance (high mood) thresholds.
   */
  evaluateRivalReactions() {
    const threshold = this.getRetaliationThreshold();

    // Check retaliations first (most dramatic)
    for (const rivalId of RIVAL_IDS) {
      if (this.rivals[rivalId] <= threshold && this.rivalCooldowns[rivalId] === 0) {
        const rival = RIVALS[rivalId];
        const pick = rival.retaliations[Math.floor(this.rng() * rival.retaliations.length)];
        this.rivalCooldowns[rivalId] = 5;
        this.rivals[rivalId] = clamp(this.rivals[rivalId] + 15, 0, 100);
        this.retaliationsTriggered += 1;
        return {
          type: 'retaliation',
          rivalId,
          rivalName: rival.name,
          avatarType: rival.avatarType,
          accent: rival.accent,
          headline: pick.headline,
          message: pick.message,
          effects: { ...pick.effects }
        };
      }
    }

    // Check high-mood alliance gifts
    for (const rivalId of RIVAL_IDS) {
      if (this.rivals[rivalId] >= 80 && this.rivalCooldowns[rivalId] === 0) {
        const rival = RIVALS[rivalId];
        const pick = rival.alliances[Math.floor(this.rng() * rival.alliances.length)];
        this.rivalCooldowns[rivalId] = 6;
        this.rivals[rivalId] = clamp(this.rivals[rivalId] - 12, 0, 100);
        return {
          type: 'alliance',
          rivalId,
          rivalName: rival.name,
          avatarType: rival.avatarType,
          accent: rival.accent,
          headline: pick.headline,
          message: pick.message,
          effects: { ...pick.effects }
        };
      }
    }

    return null;
  }

  /**
   * Checks if any core meter hit 0 or 100 and returns the corresponding ending object.
   */
  checkMeterEndings() {
    for (const meter of CORE_METERS) {
      if (this.meters[meter] <= 0) {
        return ENDINGS[`${meter}_0`];
      }
      if (this.meters[meter] >= 100) {
        return ENDINGS[`${meter}_100`];
      }
    }
    return null;
  }

  /**
   * Transitions from Turn 40 Victory screen into Endless Dictator Mode.
   */
  enterEndlessMode() {
    if (this.status !== 'victory') return false;
    this.endlessMode = true;
    this.status = 'playing';
    this.ending = null;
    this.turn += 1;
    return true;
  }

  getSnapshot() {
    return {
      nationName: this.nationName,
      motto: this.motto,
      flag: { ...this.flag },
      ministers: [...this.ministers],
      meters: { ...this.meters },
      rivals: { ...this.rivals },
      turn: this.turn,
      maxTurns: this.maxTurns,
      endlessMode: this.endlessMode,
      status: this.status,
      ending: this.ending,
      glitchedMeter: this.glitchedMeter,
      showsExactPreview: this.showsExactPreview,
      seenCount: this.seenEventIds.size,
      totalEvents: this.events.length
    };
  }
}
