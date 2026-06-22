// ===== ParentDashboardScene.js – Parent overview with charts =====
import { CHARACTERS, WORLDS, ACHIEVEMENTS } from '../data/gameData.js';
import StorageManager from '../core/StorageManager.js';

export default class ParentDashboardScene {
  constructor(engine) {
    this.engine = engine;
  }

  enter() {}

  render() {
    const progress = this.engine.getProgress();
    const character = CHARACTERS.find(c => c.id === progress.character) || CHARACTERS[0];

    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.style.background = 'linear-gradient(180deg, #F3E5F5 0%, #E1BEE7 50%, #CE93D8 100%)';
    scene.style.paddingTop = '20px';

    const container = document.createElement('div');
    container.className = 'container flex flex-col items-center';

    // Header
    const header = document.createElement('div');
    header.className = 'text-center animate-slideInUp';
    header.style.marginBottom = 'var(--space-xl)';
    header.innerHTML = `
      <div style="font-size: 2.5rem; margin-bottom: 8px;">📊</div>
      <h1 class="section-title" style="margin-bottom: 4px;">Bảng Theo Dõi Phụ Huynh</h1>
      <p style="color: var(--text-medium); font-size: var(--fs-body);">Theo dõi tiến bộ học tập của bé</p>
    `;
    container.appendChild(header);

    // Player info card
    const infoCard = document.createElement('div');
    infoCard.className = 'card animate-scaleIn';
    infoCard.style.cssText = 'max-width: 500px; width: 100%; margin-bottom: var(--space-lg);';
    infoCard.innerHTML = `
      <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
        <div style="font-size: 3rem;">${character.emoji}</div>
        <div>
          <div style="font-size: var(--fs-subtitle); font-weight: 800;">${character.name}</div>
          <div class="level-badge">Level ${progress.level}</div>
        </div>
      </div>
    `;
    container.appendChild(infoCard);

    // Stats grid
    const statsGrid = document.createElement('div');
    statsGrid.className = 'grid grid-2 stagger-children';
    statsGrid.style.cssText = 'max-width: 500px; width: 100%; margin-bottom: var(--space-lg);';

    const statItems = [
      { label: 'Tổng sao', value: `${progress.stars} ⭐`, color: 'var(--color-accent-dark)' },
      { label: 'Kinh nghiệm', value: `${progress.xp} XP`, color: 'var(--color-primary)' },
      { label: 'Toán đúng', value: progress.mathTotal > 0 ? `${Math.round(progress.mathCorrect / progress.mathTotal * 100)}%` : 'Chưa chơi', color: 'var(--color-success)' },
      { label: 'Tiếng Việt đúng', value: progress.vnTotal > 0 ? `${Math.round(progress.vnCorrect / progress.vnTotal * 100)}%` : 'Chưa chơi', color: '#9C27B0' },
    ];

    statItems.forEach(item => {
      const card = document.createElement('div');
      card.className = 'stat-card animate-scaleIn';
      card.innerHTML = `
        <div class="stat-value" style="color: ${item.color};">${item.value}</div>
        <div class="stat-label">${item.label}</div>
      `;
      statsGrid.appendChild(card);
    });

    container.appendChild(statsGrid);

    // Accuracy chart
    const chartCard = document.createElement('div');
    chartCard.className = 'chart-container animate-slideInUp';
    chartCard.style.cssText = 'max-width: 500px; width: 100%; margin-bottom: var(--space-lg);';

    const chartTitle = document.createElement('div');
    chartTitle.style.cssText = 'font-size: var(--fs-body); font-weight: 700; margin-bottom: var(--space-md);';
    chartTitle.textContent = '📈 Tỷ lệ đúng theo môn học';
    chartCard.appendChild(chartTitle);

    const canvas = document.createElement('canvas');
    canvas.width = 460;
    canvas.height = 200;
    canvas.id = 'accuracy-chart';
    chartCard.appendChild(canvas);

    container.appendChild(chartCard);

    // XP progress to next level
    const xpCard = document.createElement('div');
    xpCard.className = 'card animate-slideInUp';
    xpCard.style.cssText = 'max-width: 500px; width: 100%; margin-bottom: var(--space-lg);';

    const xpToNext = (progress.level * 100) - progress.xp;
    const xpPercent = ((progress.xp % 100) / 100 * 100);

    xpCard.innerHTML = `
      <div style="font-size: var(--fs-body); font-weight: 700; margin-bottom: 8px;">🎯 Tiến trình Level</div>
      <div style="font-size: var(--fs-small); color: var(--text-medium); margin-bottom: 8px;">
        Còn ${Math.max(0, xpToNext)} XP để lên Level ${progress.level + 1}
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${xpPercent}%; background: linear-gradient(90deg, #9C27B0, #CE93D8);"></div>
      </div>
    `;
    container.appendChild(xpCard);

    // Unlocked worlds
    const worldCard = document.createElement('div');
    worldCard.className = 'card animate-slideInUp';
    worldCard.style.cssText = 'max-width: 500px; width: 100%; margin-bottom: var(--space-lg);';

    let worldsHTML = '<div style="font-size: var(--fs-body); font-weight: 700; margin-bottom: 12px;">🗺️ Thế giới đã mở</div>';
    WORLDS.forEach(w => {
      const unlocked = progress.unlockedWorlds.includes(w.id);
      worldsHTML += `
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; opacity: ${unlocked ? 1 : 0.4};">
          <span>${w.emoji}</span>
          <span style="font-weight: 600;">${w.name}</span>
          <span style="margin-left: auto; font-size: var(--fs-tiny);">${unlocked ? '✅ Đã mở' : `🔒 ${w.unlockStars}⭐`}</span>
        </div>
      `;
    });
    worldCard.innerHTML = worldsHTML;
    container.appendChild(worldCard);

    // Achievements
    const achCard = document.createElement('div');
    achCard.className = 'card animate-slideInUp';
    achCard.style.cssText = 'max-width: 500px; width: 100%; margin-bottom: var(--space-lg);';

    let achHTML = '<div style="font-size: var(--fs-body); font-weight: 700; margin-bottom: 12px;">🏅 Thành tích</div>';
    ACHIEVEMENTS.forEach(a => {
      const earned = progress.achievements.includes(a.id);
      achHTML += `
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px; opacity: ${earned ? 1 : 0.35};">
          <span style="font-size: 1.3rem;">${a.emoji}</span>
          <span style="font-weight: 600;">${a.name}</span>
          <span style="margin-left: auto; font-size: var(--fs-tiny); color: var(--text-medium);">${earned ? '✅' : '🔒'}</span>
        </div>
      `;
    });
    achCard.innerHTML = achHTML;
    container.appendChild(achCard);

    // Reset button
    const resetBtn = document.createElement('button');
    resetBtn.className = 'btn btn-ghost btn-sm';
    resetBtn.style.marginBottom = 'var(--space-md)';
    resetBtn.innerHTML = '🗑️ Xoá tiến trình';
    resetBtn.addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn xoá toàn bộ tiến trình? Hành động này không thể hoàn tác.')) {
        StorageManager.resetProgress();
        this.engine.showToast('Đã xoá tiến trình', 'info');
        this.engine.navigate('welcome');
      }
    });
    container.appendChild(resetBtn);

    // Back button
    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-primary';
    backBtn.innerHTML = '🏠 Về trang chủ';
    backBtn.addEventListener('click', () => this.engine.navigate('welcome'));
    container.appendChild(backBtn);

    scene.appendChild(container);
    return scene;
  }

  afterRender() {
    // Draw chart
    const canvas = document.getElementById('accuracy-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const progress = this.engine.getProgress();

    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = 200 * dpr;
    ctx.scale(dpr, dpr);

    const w = canvas.offsetWidth;
    const h = 200;
    const padding = 40;
    const barWidth = 80;
    const gap = 60;

    const mathPct = progress.mathTotal > 0 ? Math.round(progress.mathCorrect / progress.mathTotal * 100) : 0;
    const vnPct = progress.vnTotal > 0 ? Math.round(progress.vnCorrect / progress.vnTotal * 100) : 0;

    const bars = [
      { label: 'Toán', value: mathPct, color: '#4CAF50', lightColor: '#A5D6A7' },
      { label: 'Tiếng Việt', value: vnPct, color: '#9C27B0', lightColor: '#CE93D8' },
    ];

    const startX = (w - (bars.length * barWidth + (bars.length - 1) * gap)) / 2;
    const maxBarHeight = h - padding * 2;

    // Draw bars
    bars.forEach((bar, i) => {
      const x = startX + i * (barWidth + gap);
      const barH = (bar.value / 100) * maxBarHeight;
      const y = h - padding - barH;

      // Background bar
      ctx.fillStyle = '#E0E0E0';
      ctx.beginPath();
      ctx.roundRect(x, padding, barWidth, maxBarHeight, 8);
      ctx.fill();

      // Gradient bar
      const grad = ctx.createLinearGradient(0, y, 0, h - padding);
      grad.addColorStop(0, bar.color);
      grad.addColorStop(1, bar.lightColor);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barH, 8);
      ctx.fill();

      // Value label
      ctx.fillStyle = '#333';
      ctx.font = 'bold 16px "Baloo 2", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${bar.value}%`, x + barWidth / 2, y - 8);

      // Label
      ctx.fillStyle = '#666';
      ctx.font = '14px "Baloo 2", sans-serif';
      ctx.fillText(bar.label, x + barWidth / 2, h - 10);
    });
  }

  exit() {}
}
