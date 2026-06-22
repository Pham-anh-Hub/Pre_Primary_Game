// ===== CharacterSelectScene.js – Choose your character =====
import { CHARACTERS } from '../data/gameData.js';
import StorageManager from '../core/StorageManager.js';

export default class CharacterSelectScene {
  constructor(engine) {
    this.engine = engine;
    this.selected = null;
  }

  enter() {
    const progress = this.engine.getProgress();
    if (progress.character) {
      this.selected = progress.character;
    }
  }

  render() {
    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.style.background = 'linear-gradient(180deg, #FFF3E0 0%, #FFE0B2 50%, #FFCC80 100%)';

    const container = document.createElement('div');
    container.className = 'container flex flex-col items-center';

    // Title
    const title = document.createElement('h1');
    title.className = 'section-title animate-slideInUp';
    title.textContent = '🎭 Chọn Nhân Vật';
    container.appendChild(title);

    const subtitle = document.createElement('p');
    subtitle.className = 'section-subtitle animate-fadeIn';
    subtitle.textContent = 'Ai sẽ đồng hành cùng con nhỉ?';
    container.appendChild(subtitle);

    // Character grid
    const grid = document.createElement('div');
    grid.className = 'flex flex-wrap justify-center gap-lg stagger-children';
    grid.style.marginBottom = 'var(--space-xl)';

    CHARACTERS.forEach(char => {
      const card = document.createElement('div');
      card.className = 'card card-clickable character-card animate-scaleIn';
      if (this.selected === char.id) card.classList.add('selected');

      const avatar = document.createElement('div');
      avatar.className = 'avatar';
      avatar.textContent = char.emoji;

      const name = document.createElement('div');
      name.className = 'name';
      name.textContent = char.name;

      const desc = document.createElement('div');
      desc.style.fontSize = 'var(--fs-tiny)';
      desc.style.color = 'var(--text-medium)';
      desc.textContent = char.description;

      card.appendChild(avatar);
      card.appendChild(name);
      card.appendChild(desc);

      card.addEventListener('click', () => {
        this.engine.audio.playClick();
        this.selected = char.id;
        grid.querySelectorAll('.character-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });

      grid.appendChild(card);
    });

    container.appendChild(grid);

    // Continue button
    const continueBtn = document.createElement('button');
    continueBtn.className = 'btn btn-primary btn-lg animate-fadeIn';
    continueBtn.innerHTML = '<span class="emoji">✨</span> Chọn xong, đi thôi!';
    continueBtn.id = 'btn-confirm-character';
    continueBtn.addEventListener('click', () => {
      if (!this.selected) {
        this.engine.showToast('Con chọn một nhân vật nhé! 😊', 'encouragement');
        return;
      }
      StorageManager.updateProgress({ character: this.selected });
      this.engine.audio.playSuccess();
      this.engine.navigate('worldSelect');
    });
    container.appendChild(continueBtn);

    // Back button
    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-ghost btn-sm';
    backBtn.style.marginTop = 'var(--space-md)';
    backBtn.innerHTML = '← Quay lại';
    backBtn.addEventListener('click', () => this.engine.navigate('welcome'));
    container.appendChild(backBtn);

    scene.appendChild(container);
    return scene;
  }

  exit() {}
}
