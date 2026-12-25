import { DEFAULT_FLAG } from '../data/presets.js';

const STORAGE_KEY = 'micro_nation_chaos_save_v1';

function defaultSaveData() {
  return {
    discoveredEventIds: [],
    runsPlayed: 0,
    runsSurvived: 0,
    bestTurn: 0,
    endlessBestTurn: 0,
    unlockedAchievements: [],
    lastConfig: {
      nationName: 'The Democratic Republic of Snackistan',
      motto: 'In Vibes We Trust',
      flag: { ...DEFAULT_FLAG },
      ministers: ['vibes', 'conspiracy']
    },
    muted: false
  };
}

export class StorageManager {
  constructor(storage = typeof window !== 'undefined' ? window.localStorage : null) {
    this.storage = storage;
    this.data = this.load();
  }

  load() {
    if (!this.storage) return defaultSaveData();
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return defaultSaveData();
      const parsed = JSON.parse(raw);
      return {
        ...defaultSaveData(),
        ...parsed,
        discoveredEventIds: Array.isArray(parsed.discoveredEventIds)
          ? [...new Set(parsed.discoveredEventIds)]
          : [],
        unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
          ? [...new Set(parsed.unlockedAchievements)]
          : [],
        lastConfig: {
          ...defaultSaveData().lastConfig,
          ...(parsed.lastConfig || {}),
          flag: {
            ...DEFAULT_FLAG,
            ...(parsed.lastConfig?.flag || {})
          }
        }
      };
    } catch {
      return defaultSaveData();
    }
  }

  save() {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }

  recordDiscoveredEvent(eventId, totalEvents = 141) {
    if (!eventId) return { newlyDiscovered: false, newlyUnlocked: [] };
    let newlyDiscovered = false;
    if (!this.data.discoveredEventIds.includes(eventId)) {
      this.data.discoveredEventIds.push(eventId);
      newlyDiscovered = true;
    }

    const newlyUnlocked = [];
    const count = this.data.discoveredEventIds.length;
    if (count >= 25) this.tryUnlock('discovered_25', newlyUnlocked);
    if (count >= 75) this.tryUnlock('discovered_75', newlyUnlocked);
    if (count >= totalEvents) this.tryUnlock('discovered_all', newlyUnlocked);

    if (newlyDiscovered || newlyUnlocked.length > 0) {
      this.save();
    }
    return { newlyDiscovered, newlyUnlocked };
  }

  recordRunStart(config) {
    this.data.runsPlayed += 1;
    if (config) {
      this.data.lastConfig = {
        nationName: config.nationName,
        motto: config.motto,
        flag: { ...config.flag },
        ministers: [...config.ministers]
      };
    }
    this.save();
  }

  recordTurnProgress(gameState, resolution) {
    const newlyUnlocked = [];
    if (resolution?.turn > this.data.bestTurn) {
      this.data.bestTurn = resolution.turn;
    }
    if (gameState.endlessMode && resolution?.turn > this.data.endlessBestTurn) {
      this.data.endlessBestTurn = resolution.turn;
    }
    if (resolution?.rivalBanner?.type === 'retaliation') {
      this.tryUnlock('rival_wrath', newlyUnlocked);
    }
    if (gameState.storyChainsPlayed > 0) {
      this.tryUnlock('story_chain', newlyUnlocked);
    }
    if (gameState.endlessMode && resolution?.turn >= 50) {
      this.tryUnlock('endless_tyrant', newlyUnlocked);
    }
    if (resolution?.status === 'victory') {
      this.data.runsSurvived += 1;
      this.tryUnlock('golden_age', newlyUnlocked);
    } else if (resolution?.status === 'gameover') {
      this.tryUnlock('first_collapse', newlyUnlocked);
    }
    this.save();
    return newlyUnlocked;
  }

  tryUnlock(achievementId, bucket) {
    if (!this.data.unlockedAchievements.includes(achievementId)) {
      this.data.unlockedAchievements.push(achievementId);
      bucket.push(achievementId);
    }
  }

  setMuted(muted) {
    this.data.muted = Boolean(muted);
    this.save();
  }

  getDiscoveredCount() {
    return this.data.discoveredEventIds.length;
  }

  getSummary() {
    return {
      discoveredCount: this.data.discoveredEventIds.length,
      discoveredEventIds: [...this.data.discoveredEventIds],
      runsPlayed: this.data.runsPlayed,
      runsSurvived: this.data.runsSurvived,
      bestTurn: this.data.bestTurn,
      endlessBestTurn: this.data.endlessBestTurn,
      unlockedAchievements: [...this.data.unlockedAchievements],
      lastConfig: this.data.lastConfig,
      muted: this.data.muted
    };
  }
}
