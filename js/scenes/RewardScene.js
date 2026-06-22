// ===== RewardScene.js – Show results, stars, and XP after a mini-game =====
import { CHARACTERS, ACHIEVEMENTS } from '../data/gameData.js';
import StorageManager from '../core/StorageManager.js';

export default class RewardScene {
  constructor(engine, params = {}) {
    this.engine = engine;
    this.correct = params.correct || 0;
    this.total = params.total || 0;
    this.starsEarned = params.starsEarned || 0;
    this.xpEarned = params.xpEarned || 0;
    this.gameName = params.gameName || '';
    this.worldId = params.worldId || 'preschool_a';
  }

  enter() {
    // Play success sound
    if (this.starsEarned >= 2) {
      this.engine.audio.playSuccess();
    } else if (this.starsEarned >= 1) {
      this.engine.audio.playCorrect();
    }
    // Show particles
    if (this.starsEarned > 0) {
      this.engine.showParticles(['⭐', '🌟', '✨', '🎊', '🎉'], 20);
    }
  }

  render() {
    const progress = this.engine.getProgress();
    const character = CHARACTERS.find(c => c.id === progress.character) || CHARACTERS[0];

    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.style.background = this.starsEarned >= 2
      ? 'linear-gradient(180deg, #FFF9C4 0%, #FFF176 50%, #FFD54F 100%)'
      : 'linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 100%)';

    const container = document.createElement('div');
    container.className = 'container flex flex-col items-center text-center';

    // Big emoji
    const bigEmoji = document.createElement('div');
    bigEmoji.style.fontSize = '5rem';
    bigEmoji.className = 'animate-bounceIn';
    bigEmoji.textContent = this.starsEarned >= 3 ? '🏆' : this.starsEarned >= 2 ? '🎉' : this.starsEarned >= 1 ? '👍' : '💪';
    container.appendChild(bigEmoji);

    // Title
    const title = document.createElement('h1');
    title.className = 'section-title animate-slideInUp';
    title.style.marginTop = 'var(--space-md)';
    title.textContent = this.starsEarned >= 3 ? 'Xuất sắc!' : this.starsEarned >= 2 ? 'Tuyệt vời!' : this.starsEarned >= 1 ? 'Tốt lắm!' : 'Cố gắng thêm nhé!';
    container.appendChild(title);

    // Game name
    const gameName = document.createElement('p');
    gameName.style.cssText = 'color: var(--text-medium); font-size: var(--fs-body); margin-bottom: var(--space-lg);';
    gameName.textContent = this.gameName;
    container.appendChild(gameName);

    // Stars display
    const starsDisplay = document.createElement('div');
    starsDisplay.className = 'stars-display animate-fadeIn';
    starsDisplay.style.marginBottom = 'var(--space-lg)';
    for (let i = 0; i < 3; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      if (i < this.starsEarned) {
        star.textContent = '⭐';
        star.classList.add('earned');
        star.style.animationDelay = (i * 0.3) + 's';
      } else {
        star.textContent = '☆';
        star.classList.add('empty');
        star.style.fontSize = '2rem';
      }
      starsDisplay.appendChild(star);
    }
    container.appendChild(starsDisplay);

    // Stats card
    const statsCard = document.createElement('div');
    statsCard.className = 'card animate-scaleIn';
    statsCard.style.cssText = 'max-width: 350px; width: 100%; margin-bottom: var(--space-lg);';
    statsCard.innerHTML = `
      <div style="display: flex; justify-content: space-around; gap: var(--space-md);">
        <div class="text-center">
          <div style="font-size: 2rem; font-weight: 800; color: var(--color-success);">${this.correct}/${this.total}</div>
          <div style="font-size: var(--fs-small); color: var(--text-medium);">Đúng</div>
        </div>
        <div class="text-center">
          <div style="font-size: 2rem; font-weight: 800; color: var(--color-accent-dark);">+${this.starsEarned}⭐</div>
          <div style="font-size: var(--fs-small); color: var(--text-medium);">Sao</div>
        </div>
        <div class="text-center">
          <div style="font-size: 2rem; font-weight: 800; color: var(--color-primary);">+${this.xpEarned}</div>
          <div style="font-size: var(--fs-small); color: var(--text-medium);">XP</div>
        </div>
      </div>
    `;
    container.appendChild(statsCard);

    // Level info
    const levelInfo = document.createElement('div');
    levelInfo.className = 'level-badge animate-fadeIn';
    levelInfo.style.marginBottom = 'var(--space-xl)';
    levelInfo.textContent = `${character.emoji} Level ${progress.level} • ${progress.stars} ⭐ tổng`;
    container.appendChild(levelInfo);

    // Check achievements
    const newAchievements = ACHIEVEMENTS.filter(a => {
      return a.condition(progress) && !progress.achievements.includes(a.id);
    });
    if (newAchievements.length > 0) {
      newAchievements.forEach(ach => {
        progress.achievements.push(ach.id);
      });
      StorageManager.saveProgress(progress);

      const achCard = document.createElement('div');
      achCard.className = 'card animate-bounceIn';
      achCard.style.cssText = 'max-width: 350px; width: 100%; margin-bottom: var(--space-lg); background: linear-gradient(135deg, #FFF9C4, #FFE082);';
      achCard.innerHTML = `
        <div style="font-size: 1.2rem; font-weight: 700; margin-bottom: 8px;">🏅 Thành tích mới!</div>
        ${newAchievements.map(a => `<div style="margin: 4px 0;">${a.emoji} <strong>${a.name}</strong> – ${a.desc}</div>`).join('')}
      `;
      container.appendChild(achCard);

      this.engine.audio.playLevelUp();
    }

    // Buttons
    const btnGroup = document.createElement('div');
    btnGroup.className = 'flex gap-md';
    btnGroup.style.flexWrap = 'wrap';
    btnGroup.style.justifyContent = 'center';

    const retryBtn = document.createElement('button');
    retryBtn.className = 'btn btn-secondary';
    retryBtn.innerHTML = '🔄 Chơi lại';
    retryBtn.addEventListener('click', () => {
      this.engine.navigate('miniGame', { worldId: this.worldId, gameId: this.engine.currentScene?.gameId || 'count_objects' });
    });

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-primary';
    nextBtn.innerHTML = '📚 Chọn game khác';
    nextBtn.addEventListener('click', () => {
      this.engine.navigate('gameList', { worldId: this.worldId });
    });

    const homeBtn = document.createElement('button');
    homeBtn.className = 'btn btn-ghost';
    homeBtn.innerHTML = '🏠 Về trang chủ';
    homeBtn.addEventListener('click', () => this.engine.navigate('welcome'));

    btnGroup.appendChild(retryBtn);
    btnGroup.appendChild(nextBtn);
    btnGroup.appendChild(homeBtn);
    container.appendChild(btnGroup);

    scene.appendChild(container);
    return scene;
  }

  exit() {}
}
