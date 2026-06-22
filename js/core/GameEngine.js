// ===== GameEngine.js – Scene management & main controller =====
import EventBus from './EventBus.js';
import StorageManager from './StorageManager.js';
import AudioManager from './AudioManager.js';

export default class GameEngine {
  constructor(rootElement) {
    this.root = rootElement;
    this.eventBus = new EventBus();
    this.audio = new AudioManager();
    this.currentScene = null;
    this.sceneStack = [];
    this._routes = {};
  }

  registerRoute(name, SceneClass) {
    this._routes[name] = SceneClass;
  }

  navigate(sceneName, params = {}) {
    this.audio.playClick();
    this._switchScene(sceneName, params);
  }

  _switchScene(sceneName, params = {}) {
    const SceneClass = this._routes[sceneName];
    if (!SceneClass) {
      console.error(`GameEngine: Unknown scene "${sceneName}"`);
      return;
    }

    // Destroy current scene
    if (this.currentScene) {
      if (this.currentScene.exit) this.currentScene.exit();
    }

    // Clear root
    this.root.innerHTML = '';

    // Create new scene
    const scene = new SceneClass(this, params);
    this.currentScene = scene;

    if (scene.enter) scene.enter();

    const el = scene.render();
    if (el) {
      this.root.appendChild(el);
    }

    if (scene.afterRender) {
      requestAnimationFrame(() => scene.afterRender());
    }
  }

  goBack() {
    if (this.sceneStack.length > 0) {
      const { name, params } = this.sceneStack.pop();
      this._switchScene(name, params);
    } else {
      this._switchScene('welcome');
    }
  }

  pushAndNavigate(currentSceneName, currentParams, nextSceneName, nextParams) {
    this.sceneStack.push({ name: currentSceneName, params: currentParams });
    this.navigate(nextSceneName, nextParams);
  }

  getProgress() {
    return StorageManager.loadProgress();
  }

  saveProgress(data) {
    StorageManager.saveProgress(data);
  }

  // Show particles effect
  showParticles(emojis = ['⭐', '🌟', '✨', '🎉'], count = 15) {
    const container = document.createElement('div');
    container.className = 'particles-container';
    document.body.appendChild(container);

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = '-30px';
      particle.style.animationDuration = (2 + Math.random() * 2) + 's';
      particle.style.animationDelay = Math.random() * 0.8 + 's';
      particle.style.fontSize = (1 + Math.random() * 1.5) + 'rem';
      container.appendChild(particle);
    }

    setTimeout(() => container.remove(), 4500);
  }

  // Show toast message
  showToast(message, type = 'success', duration = 2500) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), duration + 500);
  }
}
