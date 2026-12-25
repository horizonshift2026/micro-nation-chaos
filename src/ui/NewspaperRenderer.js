import { renderFlagSVG } from './FlagRenderer.js';
import { MINISTER_MAP } from '../data/ministers.js';
import { ACHIEVEMENTS } from '../data/presets.js';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderNewspaperHTML(snapshot, newlyUnlockedIds = []) {
  const ending = snapshot.ending;
  if (!ending) return '';

  const isVictory = Boolean(ending.isVictory);
  const masthead = isVictory ? 'THE SOVEREIGN GAZETTE' : 'THE DAILY CATASTROPHE';
  const editionTag = isVictory ? 'SPECIAL GOLDEN EDITION' : 'EXTRA! EXTRA! COLLAPSE EDITION';

  const ministerNotes = snapshot.ministers
    .map((id) => MINISTER_MAP[id])
    .filter(Boolean)
    .map((m) => `<li><strong>${escapeHtml(m.title)}:</strong> ${escapeHtml(m.name)} fled with the office stapler.</li>`)
    .join('');

  const achBadges = newlyUnlockedIds
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean)
    .map((a) => `<span class="paper-ach-badge">🏆 ${escapeHtml(a.title)}</span>`)
    .join('');

  return `
    <article class="newspaper-sheet ${isVictory ? 'is-victory' : 'is-gameover'}">
      <div class="paper-top-strip">
        <span>${editionTag}</span>
        <span>TURN ${snapshot.turn} / ${snapshot.endlessMode ? 'ENDLESS' : snapshot.maxTurns}</span>
      </div>
      <h2 class="paper-masthead">${masthead}</h2>
      <div class="paper-meta-row">
        <span>${escapeHtml(snapshot.nationName)}</span>
        <span>"${escapeHtml(snapshot.motto)}"</span>
      </div>

      <div class="paper-hero">
        <div class="paper-flag-frame">
          ${renderFlagSVG(snapshot.flag, 'paper-flag-svg')}
          <span class="paper-tag">${escapeHtml(ending.tag)}</span>
        </div>
        <div class="paper-headline-block">
          <h3 class="paper-headline">${escapeHtml(ending.headline)}</h3>
          <p class="paper-subhead">${escapeHtml(ending.subhead)}</p>
        </div>
      </div>

      <p class="paper-story">${escapeHtml(ending.story)}</p>

      <div class="paper-stats-grid">
        <div class="paper-stat"><span>💰 Treasury</span><strong>${snapshot.meters.treasury}</strong></div>
        <div class="paper-stat"><span>📣 Citizens</span><strong>${snapshot.meters.citizens}</strong></div>
        <div class="paper-stat"><span>🌍 Clout</span><strong>${snapshot.meters.clout}</strong></div>
        <div class="paper-stat"><span>🔥 Chaos</span><strong>${snapshot.meters.chaos}</strong></div>
      </div>

      ${ministerNotes ? `<ul class="paper-cabinet-list">${ministerNotes}</ul>` : ''}
      ${achBadges ? `<div class="paper-ach-row">${achBadges}</div>` : ''}

      <div class="paper-actions">
        ${isVictory ? `<button type="button" class="btn btn-accent" id="btn-endless-mode">👑 Enter Endless Dictator Mode</button>` : ''}
        <button type="button" class="btn btn-primary" id="btn-play-again">🗞️ Found a New Nation</button>
        <button type="button" class="btn btn-ghost" id="btn-back-title">Back to Title</button>
      </div>
    </article>
  `;
}
