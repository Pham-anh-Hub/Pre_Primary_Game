// ===== WorldSelectScene.js – Choose learning world =====
import { WORLDS, CHARACTERS } from '../data/gameData.js';
import StorageManager from '../core/StorageManager.js';

export default class WorldSelectScene {
  constructor(engine) {
    this.engine = engine;
  }

  enter() {}

  render() {
    const progress = this.engine.getProgress();
    const character = CHARACTERS.find(c => c.id === progress.character) || CHARACTERS[0];

    const scene = document.createElement('div');
    scene.className = 'scene scene-with-bar';
    scene.style.background = 'linear-gradient(180deg, #E8F5E9 0%, #C8E6C9 50%, #A5D6A7 100%)';
    scene.style.paddingTop = '80px';

    // Top bar
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-ghost btn-sm';
    backBtn.innerHTML = '← Về';
    backBtn.addEventListener('click', () => this.engine.navigate('welcome'));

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

    const title = document.createElement('h1');
    title.className = 'section-title animate-slideInUp';
    title.textContent = '🗺️ Chọn Thế Giới Học Tập';
    container.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'section-subtitle animate-fadeIn';
    subtitle.textContent = 'Mỗi thế giới có những thử thách thú vị riêng!';
    container.appendChild(subtitle);

    // World cards
    const worldGrid = document.createElement('div');
    worldGrid.className = 'flex flex-col gap-lg stagger-children';
    worldGrid.style.maxWidth = '500px';
    worldGrid.style.width = '100%';

    WORLDS.forEach(world => {
      const isUnlocked = progress.unlockedWorlds.includes(world.id);

      const card = document.createElement('div');
      card.className = `card card-clickable world-card animate-slideInUp ${isUnlocked ? '' : 'locked'}`;
      card.style.background = isUnlocked
        ? `linear-gradient(135deg, ${world.color}88, ${world.colorDark}44)`
        : '';

      if (!isUnlocked) {
        const lock = document.createElement('div');
        lock.className = 'lock-badge';
        lock.textContent = '🔒';
        card.appendChild(lock);

        const unlockNote = document.createElement('div');
        unlockNote.style.fontSize = 'var(--fs-tiny)';
        unlockNote.style.color = 'var(--text-medium)';
        unlockNote.style.marginTop = 'var(--space-xs)';
        unlockNote.textContent = `Cần ${world.unlockStars}⭐ để mở khóa`;
        card._unlockNote = unlockNote;
      }

      const icon = document.createElement('div');
      icon.className = 'world-icon';
      icon.textContent = world.emoji;

      const wTitle = document.createElement('div');
      wTitle.className = 'world-title';
      wTitle.textContent = world.name;

      const age = document.createElement('div');
      age.style.fontSize = 'var(--fs-small)';
      age.style.color = world.colorDark;
      age.style.fontWeight = '700';
      age.textContent = world.age;

      const desc = document.createElement('div');
      desc.className = 'world-desc';
      desc.textContent = world.description;

      card.appendChild(icon);
      card.appendChild(wTitle);
      card.appendChild(age);
      card.appendChild(desc);
      if (card._unlockNote) card.appendChild(card._unlockNote);

      if (isUnlocked) {
        card.addEventListener('click', () => {
          StorageManager.updateProgress({ currentWorld: world.id });
          this.engine.audio.playClick();
          this.engine.navigate('gameList', { worldId: world.id });
        });
      }

      worldGrid.appendChild(card);
    });

    container.appendChild(worldGrid);
    scene.appendChild(container);
    return scene;
  }

  exit() {}
}
