// ===== GameListScene.js – List of mini-games in a world =====
import { WORLDS, GAMES_META, getGamesForWorld, CHARACTERS } from '../data/gameData.js';

export default class GameListScene {
  constructor(engine, params = {}) {
    this.engine = engine;
    this.worldId = params.worldId || 'preschool_a';
  }

  enter() {}

  render() {
    const progress = this.engine.getProgress();
    const character = CHARACTERS.find(c => c.id === progress.character) || CHARACTERS[0];
    const world = WORLDS.find(w => w.id === this.worldId);
    const games = getGamesForWorld(this.worldId);

    const scene = document.createElement('div');
    scene.className = 'scene scene-with-bar';
    scene.style.background = `linear-gradient(180deg, ${world.color}44 0%, ${world.color}88 100%)`;
    scene.style.paddingTop = '80px';

    // Top bar
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-ghost btn-sm';
    backBtn.innerHTML = '← Về';
    backBtn.addEventListener('click', () => this.engine.navigate('worldSelect'));

    const stats = document.createElement('div');
    stats.className = 'stats';
    stats.innerHTML = `
      <span>${character.emoji} ${character.name}</span>
      <span>⭐ ${progress.stars}</span>
      <span class="level-badge">Lv.${progress.level}</span>
    `;

    topBar.appendChild(backBtn);
    topBar.appendChild(stats);
    scene.appendChild(topBar);

    // Content
    const container = document.createElement('div');
    container.className = 'container flex flex-col items-center';

    // World title
    const header = document.createElement('div');
    header.className = 'text-center animate-slideInUp';
    header.style.marginBottom = 'var(--space-xl)';
    header.innerHTML = `
      <div style="font-size: 3rem; margin-bottom: 8px;">${world.emoji}</div>
      <h1 class="section-title" style="margin-bottom: 4px;">${world.name}</h1>
      <p style="color: var(--text-medium); font-size: var(--fs-body);">${world.description}</p>
    `;
    container.appendChild(header);

    // Subject sections
    const mathGames = games.filter(g => g.subject === 'math');
    const vnGames = games.filter(g => g.subject === 'vietnamese');

    if (mathGames.length > 0) {
      const mathSection = this._createSection('📐 Toán Học', mathGames, progress);
      container.appendChild(mathSection);
    }

    if (vnGames.length > 0) {
      const vnSection = this._createSection('📖 Tiếng Việt', vnGames, progress);
      container.appendChild(vnSection);
    }

    scene.appendChild(container);
    return scene;
  }

  _createSection(title, games, progress) {
    const section = document.createElement('div');
    section.style.width = '100%';
    section.style.maxWidth = '500px';
    section.style.marginBottom = 'var(--space-xl)';

    const sTitle = document.createElement('h2');
    sTitle.style.fontSize = 'var(--fs-subtitle)';
    sTitle.style.fontWeight = '700';
    sTitle.style.marginBottom = 'var(--space-md)';
    sTitle.textContent = title;
    sTitle.className = 'animate-slideInLeft';
    section.appendChild(sTitle);

    const list = document.createElement('div');
    list.className = 'flex flex-col gap-md stagger-children';

    games.forEach(game => {
      const card = document.createElement('div');
      card.className = 'card card-clickable game-card animate-slideInUp';

      const gameResult = progress.gameResults[game.id];
      const bestStars = gameResult ? gameResult.correct : 0;

      card.innerHTML = `
        <div class="game-icon">${game.emoji}</div>
        <div class="game-info">
          <div class="game-title">${game.name}</div>
          <div class="game-desc">${game.description}</div>
        </div>
        <div class="game-stars">${bestStars > 0 ? '⭐'.repeat(Math.min(bestStars, 3)) : '○○○'}</div>
      `;

      card.addEventListener('click', () => {
        this.engine.audio.playClick();
        this.engine.pushAndNavigate('gameList', { worldId: this.worldId }, 'miniGame', {
          worldId: this.worldId,
          gameId: game.id,
        });
      });

      list.appendChild(card);
    });

    section.appendChild(list);
    return section;
  }

  exit() {}
}
