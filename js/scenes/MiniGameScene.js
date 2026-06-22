// ===== MiniGameScene.js – Generic mini-game container =====
import { GAMES_META, QUESTIONS, getQuestionsForWorld, shuffle, CHARACTERS, generateQuestionsForGame } from '../data/gameData.js';
import StorageManager from '../core/StorageManager.js';

const QUESTIONS_PER_ROUND = 5;
const ENCOURAGEMENTS = [
  'Con thử lại nhé! 💪',
  'Gần đúng rồi! Cố lên! 🌟',
  'Không sao, thử lại nào! 😊',
  'Con giỏi lắm, thử thêm lần nữa! 🎈',
];

export default class MiniGameScene {
  constructor(engine, params = {}) {
    this.engine = engine;
    this.worldId = params.worldId || 'preschool_a';
    this.gameId = params.gameId || 'count_objects';
    this.gameMeta = GAMES_META[this.gameId];
    this.questions = [];
    this.currentIndex = 0;
    this.correctCount = 0;
    this.totalCount = 0;
    this.answered = false;
    this.container = null;
    this.questionArea = null;
  }

  enter() {
    // Sinh câu hỏi động ngẫu nhiên cho gameId và worldId hiện tại
    this.questions = generateQuestionsForGame(this.worldId, this.gameId, QUESTIONS_PER_ROUND);
    this.currentIndex = 0;
    this.correctCount = 0;
    this.totalCount = this.questions.length;
  }

  render() {
    const progress = this.engine.getProgress();
    const character = CHARACTERS.find(c => c.id === progress.character) || CHARACTERS[0];

    const scene = document.createElement('div');
    scene.className = 'scene scene-with-bar';
    scene.style.background = 'linear-gradient(180deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%)';
    scene.style.paddingTop = '80px';

    // Top bar
    const topBar = document.createElement('div');
    topBar.className = 'top-bar';

    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-ghost btn-sm';
    backBtn.innerHTML = '✕ Thoát';
    backBtn.addEventListener('click', () => this.engine.goBack());

    const stats = document.createElement('div');
    stats.className = 'stats';
    stats.innerHTML = `
      <span>${this.gameMeta.emoji} ${this.gameMeta.name}</span>
      <span>⭐ ${progress.stars}</span>
    `;

    topBar.appendChild(backBtn);
    topBar.appendChild(stats);
    scene.appendChild(topBar);

    // Progress bar
    const progWrap = document.createElement('div');
    progWrap.style.cssText = 'width: 100%; max-width: 500px; margin: 0 auto var(--space-lg);';
    const progBar = document.createElement('div');
    progBar.className = 'progress-bar';
    const progFill = document.createElement('div');
    progFill.className = 'progress-fill';
    progFill.id = 'game-progress-fill';
    progFill.style.width = '0%';
    progBar.appendChild(progFill);
    progWrap.appendChild(progBar);

    const progLabel = document.createElement('div');
    progLabel.style.cssText = 'text-align: center; margin-top: 6px; font-size: var(--fs-small); color: var(--text-medium);';
    progLabel.id = 'game-progress-label';
    progLabel.textContent = `Câu 1 / ${this.totalCount}`;
    progWrap.appendChild(progLabel);

    scene.appendChild(progWrap);

    // Question container
    this.container = document.createElement('div');
    this.container.className = 'container flex flex-col items-center';
    this.container.style.flex = '1';
    scene.appendChild(this.container);

    // Render first question
    this._renderQuestion();

    return scene;
  }

  _renderQuestion() {
    if (this.currentIndex >= this.questions.length) {
      this._showResult();
      return;
    }

    this.answered = false;
    const q = this.questions[this.currentIndex];
    this.container.innerHTML = '';

    // Update progress bar
    const fill = document.getElementById('game-progress-fill');
    const label = document.getElementById('game-progress-label');
    if (fill) fill.style.width = ((this.currentIndex / this.totalCount) * 100) + '%';
    if (label) label.textContent = `Câu ${this.currentIndex + 1} / ${this.totalCount}`;

    // Build question UI based on type
    switch (q.type) {
      case 'count':
        this._renderCountQuestion(q);
        break;
      case 'choose':
        this._renderChooseQuestion(q);
        break;
      case 'add':
      case 'subtract':
        this._renderMathQuestion(q);
        break;
      case 'compare':
        this._renderCompareQuestion(q);
        break;
      case 'fill_number':
        this._renderFillNumberQuestion(q);
        break;
      case 'sort':
        this._renderSortQuestion(q);
        break;
      case 'choose_letter':
        this._renderChooseLetterQuestion(q);
        break;
      case 'fill_letter':
        this._renderFillLetterQuestion(q);
        break;
      case 'match':
      case 'match_adv':
        this._renderMatchQuestion(q);
        break;
      case 'build':
        this._renderBuildQuestion(q);
        break;
      case 'read':
        this._renderReadQuestion(q);
        break;
      default:
        this._renderChooseQuestion(q);
    }
  }

  // ── Count Objects ──
  _renderCountQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = 'Đếm xem có bao nhiêu?';

    const visual = document.createElement('div');
    visual.className = 'question-visual';
    visual.textContent = q.objects.repeat(q.count);
    visual.style.wordBreak = 'break-all';
    visual.style.maxWidth = '400px';
    visual.style.margin = '0 auto';
    visual.style.lineHeight = '1.8';

    area.appendChild(prompt);
    area.appendChild(visual);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Choose question ──
  _renderChooseQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = q.question;

    area.appendChild(prompt);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Math (Add/Subtract) ──
  _renderMathQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = q.question;

    area.appendChild(prompt);

    if (q.visual) {
      const visual = document.createElement('div');
      visual.className = 'question-visual';
      visual.textContent = q.visual;
      visual.style.wordBreak = 'break-all';
      visual.style.maxWidth = '400px';
      visual.style.margin = '0 auto var(--space-md)';
      area.appendChild(visual);
    }

    this.container.appendChild(area);
    this._renderOptions(q.options, q.answer, q);
  }

  // ── Compare Numbers ──
  _renderCompareQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = 'Chọn dấu đúng:';

    const visual = document.createElement('div');
    visual.className = 'question-visual';
    visual.innerHTML = `<span style="font-size:var(--fs-hero); font-weight:800;">${q.question}</span>`;

    area.appendChild(prompt);
    area.appendChild(visual);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Fill Missing Number ──
  _renderFillNumberQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = 'Điền số còn thiếu:';

    const visual = document.createElement('div');
    visual.className = 'question-visual';
    visual.style.display = 'flex';
    visual.style.justifyContent = 'center';
    visual.style.gap = '12px';
    visual.style.flexWrap = 'wrap';

    q.sequence.forEach(num => {
      const box = document.createElement('span');
      box.style.cssText = `
        display: inline-flex; align-items: center; justify-content: center;
        width: 60px; height: 60px; border-radius: 12px; font-size: 1.5rem; font-weight: 800;
      `;
      if (num === null) {
        box.style.background = 'var(--color-accent)';
        box.style.color = 'var(--text-dark)';
        box.textContent = '?';
        box.style.animation = 'pulseGlow 1.5s ease-in-out infinite';
      } else {
        box.style.background = 'var(--bg-card)';
        box.style.border = '2px solid rgba(0,0,0,0.1)';
        box.textContent = num;
      }
      visual.appendChild(box);
    });

    area.appendChild(prompt);
    area.appendChild(visual);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Sort Numbers ──
  _renderSortQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = q.direction === 'asc'
      ? 'Sắp xếp từ bé đến lớn:'
      : 'Sắp xếp từ lớn đến bé:';

    const visual = document.createElement('div');
    visual.className = 'question-visual';
    visual.textContent = q.numbers.join('  •  ');

    area.appendChild(prompt);
    area.appendChild(visual);
    this.container.appendChild(area);

    // Render sortable area
    const sortArea = document.createElement('div');
    sortArea.style.cssText = 'display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-bottom: var(--space-lg);';

    const selected = [];
    const shuffled = shuffle(q.numbers);
    const resultArea = document.createElement('div');
    resultArea.style.cssText = `
      display: flex; gap: 8px; justify-content: center; min-height: 60px;
      margin-bottom: var(--space-md); padding: 12px; border-radius: 12px;
      background: rgba(255,255,255,0.5); border: 2px dashed rgba(0,0,0,0.15);
    `;
    resultArea.id = 'sort-result';

    const buttons = shuffled.map(num => {
      const btn = document.createElement('button');
      btn.className = 'answer-option';
      btn.textContent = num;
      btn.style.minWidth = '60px';
      btn.addEventListener('click', () => {
        if (this.answered) return;
        selected.push(num);
        btn.classList.add('disabled');
        btn.style.opacity = '0.3';

        const tag = document.createElement('span');
        tag.style.cssText = `
          display: inline-flex; align-items: center; justify-content: center;
          width: 50px; height: 50px; border-radius: 10px; font-size: 1.2rem; font-weight: 800;
          background: var(--color-primary-light); color: white;
          animation: scaleIn 0.3s ease;
        `;
        tag.textContent = num;
        resultArea.appendChild(tag);

        if (selected.length === q.numbers.length) {
          this.answered = true;
          const isCorrect = JSON.stringify(selected) === JSON.stringify(q.answer);
          this._handleAnswer(isCorrect, q);
        }
      });
      return btn;
    });

    this.container.appendChild(resultArea);
    buttons.forEach(btn => sortArea.appendChild(btn));
    this.container.appendChild(sortArea);
  }

  // ── Choose Letter ──
  _renderChooseLetterQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = q.question;

    const visual = document.createElement('div');
    visual.className = 'question-visual';
    visual.innerHTML = `<span style="font-size: 5rem; font-weight: 800; color: var(--color-primary);">${q.display}</span>`;

    area.appendChild(prompt);
    area.appendChild(visual);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Fill Missing Letter ──
  _renderFillLetterQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = 'Điền chữ còn thiếu:';

    const hintEl = document.createElement('div');
    hintEl.style.fontSize = '3.5rem';
    hintEl.style.marginBottom = 'var(--space-sm)';
    hintEl.textContent = q.hint || '';

    const visual = document.createElement('div');
    visual.className = 'question-visual';
    visual.innerHTML = `<span style="font-size: 3rem; font-weight: 800; letter-spacing: 6px;">${q.display}</span>`;

    area.appendChild(prompt);
    area.appendChild(hintEl);
    area.appendChild(visual);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Match Image with Word ──
  _renderMatchQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = q.question;

    area.appendChild(prompt);

    if (q.image) {
      const visual = document.createElement('div');
      visual.className = 'question-visual';
      visual.textContent = q.image;
      visual.style.fontSize = '5rem';
      area.appendChild(visual);
    }

    if (q.word) {
      const wordEl = document.createElement('div');
      wordEl.style.cssText = 'font-size: var(--fs-title); font-weight: 800; color: var(--color-primary); margin: var(--space-md) 0;';
      wordEl.textContent = q.word;
      area.appendChild(wordEl);
    }

    this.container.appendChild(area);
    this._renderOptions(q.options, q.answer, q);
  }

  // ── Build Word ──
  _renderBuildQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = 'Ghép chữ thành từ:';

    const hint = document.createElement('div');
    hint.style.fontSize = '4rem';
    hint.style.marginBottom = 'var(--space-sm)';
    hint.textContent = q.hint || '';

    area.appendChild(prompt);
    area.appendChild(hint);
    this.container.appendChild(area);

    // Build area
    const resultArea = document.createElement('div');
    resultArea.style.cssText = `
      display: flex; gap: 4px; justify-content: center; min-height: 60px;
      margin-bottom: var(--space-md); padding: 12px; border-radius: 12px;
      background: rgba(255,255,255,0.5); border: 2px dashed rgba(0,0,0,0.15);
      font-size: 2rem; font-weight: 800;
    `;

    const selected = [];
    const shuffledLetters = shuffle(q.letters);

    const letterArea = document.createElement('div');
    letterArea.style.cssText = 'display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;';

    const btns = shuffledLetters.map(letter => {
      const btn = document.createElement('button');
      btn.className = 'answer-option';
      btn.textContent = letter;
      btn.style.minWidth = '55px';
      btn.style.fontSize = '1.5rem';

      btn.addEventListener('click', () => {
        if (this.answered) return;
        selected.push(letter);
        btn.classList.add('disabled');
        btn.style.opacity = '0.3';

        const span = document.createElement('span');
        span.textContent = letter;
        span.style.animation = 'scaleIn 0.2s ease';
        resultArea.appendChild(span);

        if (selected.length === q.letters.length) {
          this.answered = true;
          const builtWord = selected.join('');
          const isCorrect = builtWord === q.word;
          this._handleAnswer(isCorrect, q);
        }
      });
      return btn;
    });

    this.container.appendChild(resultArea);
    btns.forEach(btn => letterArea.appendChild(btn));
    this.container.appendChild(letterArea);
  }

  // ── Read Sentence ──
  _renderReadQuestion(q) {
    const area = document.createElement('div');
    area.className = 'question-area animate-fadeIn';

    const sentenceLabel = document.createElement('div');
    sentenceLabel.style.cssText = 'font-size: var(--fs-small); color: var(--text-medium); margin-bottom: 8px;';
    sentenceLabel.textContent = 'Đọc câu sau:';

    const sentence = document.createElement('div');
    sentence.style.cssText = `
      font-size: var(--fs-title); font-weight: 700; color: var(--color-primary-dark);
      background: rgba(255,255,255,0.7); padding: 16px 24px; border-radius: 12px;
      margin-bottom: var(--space-lg); line-height: 1.6;
    `;
    sentence.textContent = q.sentence;

    const prompt = document.createElement('div');
    prompt.className = 'question-text';
    prompt.textContent = q.question;

    area.appendChild(sentenceLabel);
    area.appendChild(sentence);
    area.appendChild(prompt);
    this.container.appendChild(area);

    this._renderOptions(q.options, q.answer, q);
  }

  // ── Generic Options Renderer ──
  _renderOptions(options, answer, q) {
    const grid = document.createElement('div');
    grid.className = 'answers-grid stagger-children';

    // For 3 options (compare), use 3-col
    if (options.length === 3) {
      grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    }

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-option animate-scaleIn';
      btn.textContent = opt;

      btn.addEventListener('click', () => {
        if (this.answered) return;
        this.answered = true;
        const isCorrect = String(opt) === String(answer);

        if (isCorrect) {
          btn.classList.add('correct');
          this.engine.audio.playCorrect();
        } else {
          btn.classList.add('wrong');
          this.engine.audio.playWrong();
          // Highlight correct answer
          grid.querySelectorAll('.answer-option').forEach(b => {
            if (String(b.textContent) === String(answer)) {
              b.classList.add('correct');
            }
          });
        }

        // Disable all
        grid.querySelectorAll('.answer-option').forEach(b => b.classList.add('disabled'));

        this._handleAnswer(isCorrect, q);
      });

      grid.appendChild(btn);
    });

    this.container.appendChild(grid);
  }

  // ── Handle Answer ──
  _handleAnswer(isCorrect, q) {
    if (isCorrect) {
      this.correctCount++;
      this.engine.showToast('Giỏi lắm! ⭐', 'success');
    } else {
      const msg = ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
      this.engine.showToast(msg, 'encouragement');
    }

    // Move to next question after delay
    setTimeout(() => {
      this.currentIndex++;
      this._renderQuestion();
    }, isCorrect ? 1200 : 1800);
  }

  // ── Show final result ──
  _showResult() {
    // Record result
    const subject = this.gameMeta.subject;
    StorageManager.recordGameResult(this.gameId, subject, this.correctCount, this.totalCount);

    // Award stars
    const starsEarned = this.correctCount >= this.totalCount ? 3
      : this.correctCount >= Math.ceil(this.totalCount * 0.6) ? 2
      : this.correctCount > 0 ? 1 : 0;

    const xpEarned = this.correctCount * 10 + (starsEarned === 3 ? 20 : 0);

    StorageManager.addStars(starsEarned);
    StorageManager.addXP(xpEarned);

    // Navigate to reward scene
    this.engine.navigate('reward', {
      correct: this.correctCount,
      total: this.totalCount,
      starsEarned,
      xpEarned,
      gameName: this.gameMeta.name,
      worldId: this.worldId,
    });
  }

  exit() {}
}
