// ===== app.js – Main entry point =====
import GameEngine from './core/GameEngine.js';
import WelcomeScene from './scenes/WelcomeScene.js';
import CharacterSelectScene from './scenes/CharacterSelectScene.js';
import WorldSelectScene from './scenes/WorldSelectScene.js';
import GameListScene from './scenes/GameListScene.js';
import MiniGameScene from './scenes/MiniGameScene.js';
import RewardScene from './scenes/RewardScene.js';
import ParentDashboardScene from './scenes/ParentDashboardScene.js';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('app');
  if (!root) {
    console.error('GameEngine: Root element #app not found!');
    return;
  }

  // Khởi tạo GameEngine
  const engine = new GameEngine(root);

  // Đăng ký các route cho game
  engine.registerRoute('welcome', WelcomeScene);
  engine.registerRoute('characterSelect', CharacterSelectScene);
  engine.registerRoute('worldSelect', WorldSelectScene);
  engine.registerRoute('gameList', GameListScene);
  engine.registerRoute('miniGame', MiniGameScene);
  engine.registerRoute('reward', RewardScene);
  engine.registerRoute('dashboard', ParentDashboardScene);

  // Bắt đầu điều hướng đến màn hình chào mừng
  engine.navigate('welcome');
});
