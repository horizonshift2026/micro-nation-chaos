import { GameState, CORE_METERS } from './core/GameState.js';
import { StorageManager } from './core/StorageManager.js';
import { MINISTERS, MINISTER_MAP } from './data/ministers.js';
import { RIVAL_IDS } from './data/rivals.js';
import {
  CLASSIC_NATION_NAMES,
  NAME_PREFIXES,
  NAME_ROOTS,
  NATIONAL_MOTTOS,
  FLAG_LAYOUTS,
  FLAG_COLORS,
  FLAG_EMBLEMS,
  ACHIEVEMENTS
} from './data/presets.js';
import { renderFlagSVG } from './ui/FlagRenderer.js';
import { renderAvatarSVG } from './ui/AvatarRenderer.js';
import { CardSwipeController } from './ui/CardSwipeController.js';
import { renderNewspaperHTML } from './ui/NewspaperRenderer.js';
import { SoundEngine } from './ui/SoundEngine.js';
import {
  initAndroidChrome,
  hideSplashScreen,
  exitApp,
  hapticTap,
  hapticSwipeTick,
  hapticCommit,
  hapticWarning,
  hapticSuccess
} from './platform/androidBridge.js';

const CATEGORY_LABELS = {
  domestic: 'DOMESTIC CHAOS',
  diplomacy: 'PETTY DIPLOMACY',
  economy: 'UNHINGED ECONOMY',
  chaosAndScience: 'ROGUE SCIENCE',
  storyChainsAndMinisters: 'CABINET & STORY CHAIN',
  militaryAndKaiju: 'MILITARY & KAIJU'
};

const METER_ICONS = {
  treasury: '💰',
  citizens: '📣',
  clout: '🌍',
  chaos: '🔥'
};

class MicroNationApp {
  constructor() {
    this.storage = new StorageManager();
    this.sound = new SoundEngine(this.storage.getSummary().muted);
    this.events = [];
    this.game = null;
    this.swipeController = null;
    this.toastTimer = null;
    this.activeScreen = 'title';
    this.lastBackPressAt = 0;

    const saved = this.storage.getSummary().lastConfig;
    this.draftConfig = {
      nationName: saved.nationName,
      motto: saved.motto,
      flag: { ...saved.flag },
      ministers: [...saved.ministers].slice(0, 2)
    };

    this.screens = {
      title: document.getElementById('screen-title'),
      setup: document.getElementById('screen-setup'),
      cabinet: document.getElementById('screen-cabinet'),
      game: document.getElementById('screen-game'),
      ending: document.getElementById('screen-ending')
    };

    this.init();
  }

  async init() {
    await initAndroidChrome({
      onBackButton: () => this.handleAndroidBack(),
      onAppStateChange: (isActive) => {
        if (isActive) {
          this.sound.resume();
        } else {
          this.sound.suspend();
        }
      }
    });
    await this.loadEvents();
    this.buildSetupControls();
    this.buildCabinetList();
    this.bindGlobalEvents();
    this.initSwipeController();
    this.updateMuteButtons();
    this.refreshTitleScreen();
    this.showScreen('title');
    await hideSplashScreen();
  }

  async loadEvents() {
    const response = await fetch('./data/events.json');
    if (!response.ok) {
      throw new Error(`Failed to load data/events.json (${response.status})`);
    }
    this.events = await response.json();
  }

  showScreen(name) {
    this.activeScreen = name;
    this.lastBackPressAt = 0;
    Object.entries(this.screens).forEach(([key, el]) => {
      el.classList.toggle('is-active', key === name);
    });
    if (name === 'title') {
      this.refreshTitleScreen();
    }
  }

  handleAndroidBack() {
    const compModal = document.getElementById('compendium-modal');
    if (compModal && !compModal.hidden) {
      compModal.hidden = true;
      hapticTap();
      return;
    }

    const rivalModal = document.getElementById('rival-modal');
    if (rivalModal && !rivalModal.hidden) {
      document.getElementById('btn-dismiss-rival')?.click();
      return;
    }

    if (this.activeScreen === 'cabinet') {
      this.sound.playClick();
      hapticTap();
      this.showScreen('setup');
      return;
    }

    if (this.activeScreen === 'setup' || this.activeScreen === 'ending') {
      this.sound.playClick();
      hapticTap();
      this.showScreen('title');
      return;
    }

    const now = Date.now();
    if (this.activeScreen === 'game') {
      if (now - this.lastBackPressAt < 2200) {
        this.sound.playClick();
        hapticTap();
        this.showScreen('title');
      } else {
        this.lastBackPressAt = now;
        hapticTap();
        this.showToast('Press Back again to return to Title Screen');
      }
      return;
    }

    if (this.activeScreen === 'title') {
      if (now - this.lastBackPressAt < 2200) {
        exitApp();
      } else {
        this.lastBackPressAt = now;
        hapticTap();
        this.showToast('Press Back again to exit Micro-Nation Chaos');
      }
    }
  }

  showToast(message) {
    const toast = document.getElementById('toast-banner');
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // =========================================================================
  // TITLE SCREEN & COMPENDIUM
  // =========================================================================
  refreshTitleScreen() {
    const summary = this.storage.getSummary();
    const total = this.events.length || 141;
    const discovered = summary.discoveredCount;
    const pct = Math.min(100, Math.round((discovered / total) * 100));

    document.getElementById('title-flag-showcase').innerHTML = renderFlagSVG(this.draftConfig.flag);
    document.getElementById('title-discovery-badge').textContent = `Events Discovered: ${discovered} / ${total}`;
    document.getElementById('title-discovery-pct').textContent = `${pct}%`;
    document.getElementById('title-discovery-fill').style.width = `${pct}%`;

    document.getElementById('stat-runs').textContent = String(summary.runsPlayed);
    document.getElementById('stat-survived').textContent = String(summary.runsSurvived);
    document.getElementById('stat-best-turn').textContent = String(
      Math.max(summary.bestTurn, summary.endlessBestTurn)
    );
    document.getElementById('stat-trophies').textContent =
      `${summary.unlockedAchievements.length}/${ACHIEVEMENTS.length}`;
  }

  openCompendium() {
    const summary = this.storage.getSummary();
    const discoveredSet = new Set(summary.discoveredEventIds);

    const catCounts = {};
    for (const ev of this.events) {
      if (!catCounts[ev.category]) catCounts[ev.category] = { seen: 0, total: 0 };
      catCounts[ev.category].total += 1;
      if (discoveredSet.has(ev.id)) catCounts[ev.category].seen += 1;
    }

    const catRows = Object.entries(catCounts)
      .map(
        ([cat, stats]) => `
        <div class="comp-cat-row">
          <span>${CATEGORY_LABELS[cat] || cat}</span>
          <span>${stats.seen} / ${stats.total}</span>
        </div>
      `
      )
      .join('');

    const achRows = ACHIEVEMENTS.map((a) => {
      const unlocked = summary.unlockedAchievements.includes(a.id);
      return `
        <div class="comp-ach-item ${unlocked ? 'is-unlocked' : ''}">
          <strong>${unlocked ? '🏆' : '🔒'} ${a.title}</strong>
          <span>${a.desc}</span>
        </div>
      `;
    }).join('');

    document.getElementById('compendium-body').innerHTML = `
      <div><strong>Deck Discovery (${summary.discoveredCount} / ${this.events.length})</strong></div>
      ${catRows}
      <div style="margin-top:6px;"><strong>Cabinet Trophies</strong></div>
      ${achRows}
    `;
    document.getElementById('compendium-modal').hidden = false;
  }

  // =========================================================================
  // SETUP SCREEN: NATION IDENTITY & SVG FLAG BUILDER
  // =========================================================================
  buildSetupControls() {
    const nameInput = document.getElementById('input-nation-name');
    nameInput.value = this.draftConfig.nationName;
    nameInput.addEventListener('input', () => {
      this.draftConfig.nationName = nameInput.value.trim() || 'Unnamed Micro-Nation';
      this.updateFlagPreview();
    });

    const mottoSelect = document.getElementById('select-motto');
    mottoSelect.innerHTML = NATIONAL_MOTTOS.map(
      (m) => `<option value="${m}">${m}</option>`
    ).join('');
    mottoSelect.value = NATIONAL_MOTTOS.includes(this.draftConfig.motto)
      ? this.draftConfig.motto
      : NATIONAL_MOTTOS[0];
    mottoSelect.addEventListener('change', () => {
      this.draftConfig.motto = mottoSelect.value;
      this.sound.playClick();
      this.updateFlagPreview();
    });

    // Layouts
    const layoutWrap = document.getElementById('flag-layout-options');
    layoutWrap.innerHTML = FLAG_LAYOUTS.map(
      (l) => `<button type="button" class="option-pill" data-layout="${l.id}">${l.label}</button>`
    ).join('');
    layoutWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-layout]');
      if (!btn) return;
      this.draftConfig.flag.layout = btn.dataset.layout;
      this.sound.playClick();
      this.syncFlagControlSelections();
    });

    // Primary & secondary swatches
    const buildSwatches = (containerId, key) => {
      const wrap = document.getElementById(containerId);
      wrap.innerHTML = FLAG_COLORS.map(
        (c) =>
          `<button type="button" class="color-swatch" data-hex="${c.hex}" title="${c.name}" aria-label="${c.name}" style="background:${c.hex}"></button>`
      ).join('');
      wrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-hex]');
        if (!btn) return;
        this.draftConfig.flag[key] = btn.dataset.hex;
        this.sound.playClick();
        this.syncFlagControlSelections();
      });
    };
    buildSwatches('flag-primary-swatches', 'primary');
    buildSwatches('flag-secondary-swatches', 'secondary');

    // Emblems
    const emblemWrap = document.getElementById('flag-emblem-options');
    emblemWrap.innerHTML = FLAG_EMBLEMS.map(
      (em) => `<button type="button" class="emblem-btn" data-emblem="${em.id}">${em.label}</button>`
    ).join('');
    emblemWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-emblem]');
      if (!btn) return;
      this.draftConfig.flag.emblem = btn.dataset.emblem;
      this.sound.playClick();
      this.syncFlagControlSelections();
    });

    document.getElementById('btn-random-name').addEventListener('click', () => {
      this.sound.playClick();
      const useClassic = Math.random() < 0.55;
      const randomName = useClassic
        ? CLASSIC_NATION_NAMES[Math.floor(Math.random() * CLASSIC_NATION_NAMES.length)]
        : `${NAME_PREFIXES[Math.floor(Math.random() * NAME_PREFIXES.length)]} ${
            NAME_ROOTS[Math.floor(Math.random() * NAME_ROOTS.length)]
          }`;
      this.draftConfig.nationName = randomName;
      nameInput.value = randomName;
      this.updateFlagPreview();
    });

    this.syncFlagControlSelections();
  }

  syncFlagControlSelections() {
    document.querySelectorAll('#flag-layout-options [data-layout]').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.layout === this.draftConfig.flag.layout);
    });
    document.querySelectorAll('#flag-primary-swatches [data-hex]').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.hex === this.draftConfig.flag.primary);
    });
    document.querySelectorAll('#flag-secondary-swatches [data-hex]').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.hex === this.draftConfig.flag.secondary);
    });
    document.querySelectorAll('#flag-emblem-options [data-emblem]').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.emblem === this.draftConfig.flag.emblem);
    });
    this.updateFlagPreview();
  }

  updateFlagPreview() {
    document.getElementById('setup-flag-preview').innerHTML = renderFlagSVG(this.draftConfig.flag);
    document.getElementById('preview-nation-name').textContent = this.draftConfig.nationName;
    document.getElementById('preview-nation-motto').textContent = `"${this.draftConfig.motto}"`;
  }

  // =========================================================================
  // CABINET MINISTER HIRING (2 OF 5)
  // =========================================================================
  buildCabinetList() {
    const container = document.getElementById('minister-list');
    container.innerHTML = MINISTERS.map(
      (m) => `
      <button type="button" class="minister-card" data-minister="${m.id}">
        <div class="minister-card-avatar">${renderAvatarSVG(m.avatarType)}</div>
        <div class="minister-card-info">
          <div class="minister-card-top">
            <span class="minister-card-title">${m.title}</span>
            <span class="minister-arch">${m.archetype}</span>
          </div>
          <div class="minister-card-name">${m.name}</div>
          <div class="minister-perk">✓ ${m.buff}</div>
          <div class="minister-flaw">⚠ ${m.drawback}</div>
        </div>
      </button>
    `
    ).join('');

    container.addEventListener('click', (e) => {
      const card = e.target.closest('[data-minister]');
      if (!card) return;
      const id = card.dataset.minister;
      const idx = this.draftConfig.ministers.indexOf(id);
      if (idx !== -1) {
        this.draftConfig.ministers.splice(idx, 1);
      } else if (this.draftConfig.ministers.length < 2) {
        this.draftConfig.ministers.push(id);
      } else {
        // Swap oldest selection for snappy UX
        this.draftConfig.ministers.shift();
        this.draftConfig.ministers.push(id);
      }
      this.sound.playClick();
      this.syncCabinetSelection();
    });

    this.syncCabinetSelection();
  }

  syncCabinetSelection() {
    document.querySelectorAll('#minister-list [data-minister]').forEach((el) => {
      el.classList.toggle('is-selected', this.draftConfig.ministers.includes(el.dataset.minister));
    });
    const count = this.draftConfig.ministers.length;
    document.getElementById('cabinet-count-pill').textContent = `${count} / 2`;
    document.getElementById('btn-launch-run').disabled = count !== 2;
  }

  // =========================================================================
  // GAMEPLAY LOOP
  // =========================================================================
  startNewRun() {
    this.storage.recordRunStart(this.draftConfig);
    this.game = new GameState(this.events, this.draftConfig);
    document.getElementById('hud-flag-thumb').innerHTML = renderFlagSVG(this.game.flag);
    document.getElementById('hud-nation-name').textContent = this.game.nationName;

    // Show opening minister welcome quip
    const firstMin = MINISTER_MAP[this.game.ministers[0]];
    if (firstMin) {
      this.setMinisterBubble(
        firstMin,
        firstMin.ambientQuips[Math.floor(Math.random() * firstMin.ambientQuips.length)]
      );
    }

    this.showScreen('game');
    this.renderHUD();
    this.advanceToNextCard();
  }

  initSwipeController() {
    const cardEl = document.getElementById('event-card');
    this.swipeController = new CardSwipeController(cardEl, {
      onPreview: (side) => {
        if (side) hapticSwipeTick();
        this.renderChoicePreview(side);
      },
      onCommit: (side) => this.handleChoiceCommitted(side)
    });
  }

  advanceToNextCard() {
    const event = this.game.drawNextEvent();
    if (!event) {
      this.showToast('You discovered every single event in this run!');
      return;
    }

    // Record live event discovery in localStorage
    const { newlyUnlocked } = this.storage.recordDiscoveredEvent(event.id, this.events.length);
    if (newlyUnlocked.length > 0) {
      const ach = ACHIEVEMENTS.find((a) => a.id === newlyUnlocked[0]);
      if (ach) {
        hapticSuccess();
        this.showToast(`🏆 Trophy Unlocked: ${ach.title}`);
      }
    }

    if (event.avatarType === 'kaiju') {
      this.sound.playKaiju();
      hapticWarning();
    }

    this.renderHUD();
    this.renderEventCard(event);
    this.swipeController.resetPosition();
    this.swipeController.setLocked(false);
  }

  renderEventCard(event) {
    const badge = document.getElementById('card-category');
    badge.textContent = CATEGORY_LABELS[event.category] || event.category;
    badge.className = `category-badge cat-${event.category}`;

    document.getElementById('card-id-tag').textContent = `#${event.id}`;
    document.getElementById('card-avatar').innerHTML = renderAvatarSVG(event.avatarType);
    document.getElementById('card-speaker').textContent = event.speaker;
    document.getElementById('card-text').textContent = event.text;

    document.getElementById('label-choice-left').textContent = event.leftChoice.label;
    document.getElementById('label-choice-right').textContent = event.rightChoice.label;
    document.getElementById('stamp-left').textContent = event.leftChoice.label;
    document.getElementById('stamp-right').textContent = event.rightChoice.label;

    // Minister ambient commentary if this card is exclusive to a hired minister
    if (event.conditions.requiredMinister && MINISTER_MAP[event.conditions.requiredMinister]) {
      const m = MINISTER_MAP[event.conditions.requiredMinister];
      this.setMinisterBubble(m, `Cabinet Special! ${m.ambientQuips[0]}`);
    }
  }

  renderHUD() {
    const snap = this.game.getSnapshot();
    const discovered = this.storage.getDiscoveredCount();

    document.getElementById('hud-turn-pill').textContent = snap.endlessMode
      ? `Turn ${snap.turn} ∞`
      : `Turn ${snap.turn} / ${snap.maxTurns}`;
    document.getElementById('hud-discovery-pill').textContent = `📖 ${discovered}/${snap.totalEvents}`;

    for (const meter of CORE_METERS) {
      const value = snap.meters[meter];
      const itemEl = document.querySelector(`.meter-item[data-meter="${meter}"]`);
      const barEl = document.getElementById(`bar-${meter}`);
      const valEl = document.getElementById(`val-${meter}`);

      const isGlitched = snap.glitchedMeter === meter;
      itemEl.classList.toggle('is-glitched', isGlitched);
      itemEl.classList.toggle('is-danger', !isGlitched && (value <= 15 || value >= 85));

      barEl.style.height = `${value}%`;
      valEl.textContent = isGlitched ? '???' : String(value);
    }

    const threshold = this.game.getRetaliationThreshold();
    for (const rivalId of RIVAL_IDS) {
      const mood = snap.rivals[rivalId];
      const chip = document.querySelector(`.rival-chip[data-rival="${rivalId}"]`);
      const bar = document.getElementById(`rival-bar-${rivalId}`);
      bar.style.width = `${mood}%`;
      chip.classList.toggle('is-hostile', mood <= threshold + 8);
      chip.classList.toggle('is-friendly', mood >= 72);
    }
  }

  renderChoicePreview(side) {
    for (const meter of CORE_METERS) {
      document.getElementById(`preview-${meter}`).innerHTML = '';
    }
    if (!side || !this.game || !this.game.currentEvent) return;

    const preview = this.game.previewChoice(side);
    if (!preview) return;

    for (const meter of CORE_METERS) {
      const info = preview.meters[meter];
      const slot = document.getElementById(`preview-${meter}`);
      if (info.magnitude === 'none') continue;

      if (preview.exact && info.exactDelta !== null) {
        const sign = info.exactDelta > 0 ? '+' : '';
        slot.innerHTML = `<span class="preview-exact ${info.direction}">${sign}${info.exactDelta}</span>`;
      } else {
        slot.innerHTML = `<span class="preview-dot ${info.magnitude}" aria-label="Affected"></span>`;
      }
    }
  }

  setMinisterBubble(minister, text) {
    if (!minister) return;
    document.getElementById('minister-bubble-avatar').innerHTML = renderAvatarSVG(minister.avatarType);
    document.getElementById('minister-bubble-name').textContent = `${minister.title} — ${minister.name}`;
    document.getElementById('minister-bubble-text').textContent = `"${text}"`;
  }

  handleChoiceCommitted(side) {
    this.sound.playSwipe(side);
    hapticCommit();
    const resolution = this.game.applyChoice(side);
    if (!resolution) return;

    const newlyUnlocked = this.storage.recordTurnProgress(this.game, resolution);
    this.renderHUD();
    this.renderChoicePreview(null);

    if (resolution.minister && resolution.ministerQuip) {
      this.setMinisterBubble(resolution.minister, resolution.ministerQuip);
      this.sound.playQuip();
    }

    if (resolution.queuedFollowUp) {
      this.showToast('📜 That decision will have consequences in a few turns...');
    }

    const continueFlow = () => {
      if (resolution.status === 'gameover' || resolution.status === 'victory') {
        this.showEndingScreen(newlyUnlocked);
      } else {
        this.advanceToNextCard();
      }
    };

    if (resolution.rivalBanner) {
      this.showRivalBannerModal(resolution.rivalBanner, continueFlow);
    } else {
      continueFlow();
    }
  }

  showRivalBannerModal(banner, onDismiss) {
    this.sound.playRetaliation();
    if (banner.type === 'alliance') {
      hapticSuccess();
    } else {
      hapticWarning();
    }
    const modal = document.getElementById('rival-modal');
    const card = document.getElementById('rival-modal-card');
    card.classList.toggle('is-alliance', banner.type === 'alliance');

    document.getElementById('rival-modal-type').textContent =
      banner.type === 'alliance'
        ? `DIPLOMATIC GIFT FROM ${banner.rivalName.toUpperCase()}`
        : `RETALIATION FROM ${banner.rivalName.toUpperCase()}!`;
    document.getElementById('rival-modal-avatar').innerHTML = renderAvatarSVG(banner.avatarType);
    document.getElementById('rival-modal-flag').innerHTML = renderFlagSVG(this.game.flag);
    document.getElementById('rival-modal-headline').textContent = banner.headline;
    document.getElementById('rival-modal-message').textContent = banner.message;

    const pills = CORE_METERS.filter((m) => banner.effects[m] !== 0)
      .map((m) => {
        const v = banner.effects[m];
        return `<span class="cable-effect-pill">${METER_ICONS[m]} ${v > 0 ? `+${v}` : v}</span>`;
      })
      .join('');
    document.getElementById('rival-modal-effects').innerHTML = pills;

    const dismissBtn = document.getElementById('btn-dismiss-rival');
    dismissBtn.onclick = () => {
      modal.hidden = true;
      this.sound.playClick();
      onDismiss();
    };

    modal.hidden = false;
  }

  showEndingScreen(newlyUnlocked = []) {
    const snap = this.game.getSnapshot();
    if (snap.status === 'victory') {
      this.sound.playVictory();
      hapticSuccess();
    } else {
      this.sound.playGameOver();
      hapticWarning();
    }

    const container = document.getElementById('ending-container');
    container.innerHTML = renderNewspaperHTML(snap, newlyUnlocked);

    const endlessBtn = document.getElementById('btn-endless-mode');
    if (endlessBtn) {
      endlessBtn.addEventListener('click', () => {
        this.sound.playClick();
        this.game.enterEndlessMode();
        this.showScreen('game');
        this.renderHUD();
        this.advanceToNextCard();
        this.showToast('👑 Endless Dictator Mode Activated!');
      });
    }

    document.getElementById('btn-play-again').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('setup');
    });

    document.getElementById('btn-back-title').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('title');
    });

    this.showScreen('ending');
  }

  // =========================================================================
  // GLOBAL EVENT BINDINGS
  // =========================================================================
  updateMuteButtons() {
    const muted = this.sound.muted;
    document.getElementById('btn-title-mute').textContent = muted ? '🔇 Muted' : '🔊 Sound On';
    document.getElementById('btn-game-mute').textContent = muted ? '🔇' : '🔊';
  }

  toggleMute() {
    const next = !this.sound.muted;
    this.sound.setMuted(next);
    this.storage.setMuted(next);
    this.updateMuteButtons();
    if (!next) this.sound.playClick();
  }

  bindGlobalEvents() {
    document.getElementById('btn-start-setup').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('setup');
    });

    document.getElementById('btn-open-compendium').addEventListener('click', () => {
      this.sound.playClick();
      this.openCompendium();
    });

    document.getElementById('btn-close-compendium').addEventListener('click', () => {
      this.sound.playClick();
      document.getElementById('compendium-modal').hidden = true;
    });

    document.getElementById('btn-setup-back').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('title');
    });

    document.getElementById('btn-to-cabinet').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('cabinet');
    });

    document.getElementById('btn-cabinet-back').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('setup');
    });

    document.getElementById('btn-launch-run').addEventListener('click', () => {
      this.sound.playClick();
      this.startNewRun();
    });

    document.getElementById('btn-title-mute').addEventListener('click', () => this.toggleMute());
    document.getElementById('btn-game-mute').addEventListener('click', () => this.toggleMute());
    document.getElementById('btn-game-home').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('title');
    });

    // Left / Right choice tap buttons (with hover preview)
    const leftBtn = document.getElementById('btn-choice-left');
    const rightBtn = document.getElementById('btn-choice-right');

    leftBtn.addEventListener('mouseenter', () => this.renderChoicePreview('left'));
    leftBtn.addEventListener('mouseleave', () => this.renderChoicePreview(null));
    leftBtn.addEventListener('focus', () => this.renderChoicePreview('left'));
    leftBtn.addEventListener('blur', () => this.renderChoicePreview(null));
    leftBtn.addEventListener('click', () => this.swipeController.triggerSwipe('left'));

    rightBtn.addEventListener('mouseenter', () => this.renderChoicePreview('right'));
    rightBtn.addEventListener('mouseleave', () => this.renderChoicePreview(null));
    rightBtn.addEventListener('focus', () => this.renderChoicePreview('right'));
    rightBtn.addEventListener('blur', () => this.renderChoicePreview(null));
    rightBtn.addEventListener('click', () => this.swipeController.triggerSwipe('right'));

    // Keyboard arrow shortcuts during gameplay
    window.addEventListener('keydown', (e) => {
      if (!this.screens.game.classList.contains('is-active')) return;
      if (!document.getElementById('rival-modal').hidden) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.swipeController.triggerSwipe('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.swipeController.triggerSwipe('right');
      }
    });
  }
}

new MicroNationApp();
