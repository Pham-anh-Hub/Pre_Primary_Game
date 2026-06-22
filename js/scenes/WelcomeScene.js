// ===== WelcomeScene.js – Animated welcome/splash screen =====
export default class WelcomeScene {
  constructor(engine) {
    this.engine = engine;
  }

  enter() {}

  render() {
    const scene = document.createElement('div');
    scene.className = 'scene';
    scene.style.background = 'linear-gradient(180deg, #87CEEB 0%, #E0F7FA 40%, #FFF9C4 100%)';
    scene.style.position = 'relative';
    scene.style.overflow = 'hidden';

    // Floating decorations
    const decos = ['☁️', '🌈', '🦋', '🌸', '⭐', '🎈', '🐦'];
    decos.forEach((emoji, i) => {
      const d = document.createElement('div');
      d.className = 'floating-deco';
      d.textContent = emoji;
      d.style.opacity = '0.3';
      d.style.left = (10 + i * 13) + '%';
      d.style.top = (10 + (i % 3) * 25) + '%';
      d.style.animationDelay = (i * 0.8) + 's';
      d.style.fontSize = (2 + Math.random() * 2) + 'rem';
      scene.appendChild(d);
    });

    // Main content
    const content = document.createElement('div');
    content.className = 'flex flex-col items-center text-center';
    content.style.zIndex = '2';
    content.style.position = 'relative';

    // Title with animated letters
    const titleWrap = document.createElement('div');
    titleWrap.style.marginBottom = '12px';
    const titleText = 'Hành Trình Vào Lớp 1';
    const titleEl = document.createElement('h1');
    titleEl.style.fontSize = 'var(--fs-hero)';
    titleEl.style.fontWeight = '800';
    titleEl.style.lineHeight = '1.3';
    titleText.split('').forEach((char, i) => {
      const span = document.createElement('span');
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = char;
      }
      span.style.display = 'inline-block';
      span.style.animation = `titleWave 1.5s ease-in-out infinite`;
      span.style.animationDelay = (i * 0.05) + 's';
      span.style.color = `hsl(${200 + i * 8}, 70%, 45%)`;
      titleEl.appendChild(span);
    });
    titleWrap.appendChild(titleEl);
    content.appendChild(titleWrap);

    // Subtitle
    const sub = document.createElement('p');
    sub.textContent = '🎒 Cùng bé vui học Toán và Tiếng Việt! 📚';
    sub.style.fontSize = 'var(--fs-subtitle)';
    sub.style.color = 'var(--text-medium)';
    sub.style.marginBottom = 'var(--space-xl)';
    sub.style.fontWeight = '600';
    sub.className = 'animate-fadeIn';
    content.appendChild(sub);

    // Mascot area
    const mascot = document.createElement('div');
    mascot.style.fontSize = '6rem';
    mascot.className = 'animate-bounce';
    mascot.style.marginBottom = 'var(--space-xl)';
    mascot.textContent = '🎓';
    content.appendChild(mascot);

    // Start button
    const startBtn = document.createElement('button');
    startBtn.className = 'btn btn-primary btn-lg animate-scaleIn';
    startBtn.innerHTML = '<span class="emoji">🚀</span> Bắt Đầu Nào!';
    startBtn.id = 'btn-start';
    startBtn.addEventListener('click', () => {
      this.engine.navigate('characterSelect');
    });
    content.appendChild(startBtn);

    // Continue button if has progress
    const progress = this.engine.getProgress();
    if (progress.character) {
      const continueBtn = document.createElement('button');
      continueBtn.className = 'btn btn-accent animate-scaleIn';
      continueBtn.style.marginTop = 'var(--space-md)';
      continueBtn.innerHTML = '<span class="emoji">▶️</span> Tiếp Tục Chơi';
      continueBtn.id = 'btn-continue';
      continueBtn.addEventListener('click', () => {
        this.engine.navigate('worldSelect');
      });
      content.appendChild(continueBtn);
    }

    // Sound toggle
    const soundBtn = document.createElement('button');
    soundBtn.className = 'btn btn-ghost btn-sm';
    soundBtn.style.marginTop = 'var(--space-lg)';
    soundBtn.innerHTML = this.engine.audio.enabled ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
    soundBtn.addEventListener('click', () => {
      const enabled = this.engine.audio.toggle();
      soundBtn.innerHTML = enabled ? '🔊 Âm thanh: Bật' : '🔇 Âm thanh: Tắt';
    });
    content.appendChild(soundBtn);

    // Parent dashboard link
    const dashLink = document.createElement('button');
    dashLink.className = 'btn btn-ghost btn-sm';
    dashLink.style.marginTop = 'var(--space-sm)';
    dashLink.innerHTML = '📊 Phụ huynh';
    dashLink.id = 'btn-dashboard';
    dashLink.addEventListener('click', () => {
      this.engine.navigate('dashboard');
    });
    content.appendChild(dashLink);

    scene.appendChild(content);
    return scene;
  }

  exit() {}
}
