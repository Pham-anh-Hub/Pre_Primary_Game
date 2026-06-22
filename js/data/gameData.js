// ===== data/gameData.js – All game data in one module =====
export const CHARACTERS = [
  { id: 'boy', name: 'Bé Minh', emoji: '👦', description: 'Cậu bé thông minh' },
  { id: 'girl', name: 'Bé Lan', emoji: '👧', description: 'Cô bé dũng cảm' },
  { id: 'cat', name: 'Mèo Con', emoji: '🐱', description: 'Mèo con tinh nghịch' },
  { id: 'rabbit', name: 'Thỏ Bông', emoji: '🐰', description: 'Thỏ bông dễ thương' },
];

export const WORLDS = [
  {
    id: 'preschool_a',
    name: 'Khu Vườn Cổ Tích',
    emoji: '🌈',
    age: '4 tuổi',
    description: 'Làm quen với số và chữ cái',
    color: '#A8D8EA',
    colorDark: '#6BB7D0',
    unlockStars: 0,
    games: ['count_objects', 'choose_number', 'choose_letter', 'match_image_word'],
  },
  {
    id: 'preschool_b',
    name: 'Xứ Sở Phép Thuật',
    emoji: '🏰',
    age: '5–6 tuổi',
    description: 'Ghép chữ, ghép vần, cộng trừ đơn giản',
    color: '#FFD3B6',
    colorDark: '#F5A87A',
    unlockStars: 20,
    games: ['add_images', 'subtract_images', 'fill_missing_letter', 'build_word'],
  },
  {
    id: 'grade_1',
    name: 'Ngôi Trường Thần Kỳ',
    emoji: '🎓',
    age: 'Lớp 1',
    description: 'Cộng trừ nâng cao, đọc từ và câu ngắn',
    color: '#D5AAFF',
    colorDark: '#B57FE0',
    unlockStars: 50,
    games: ['compare_numbers', 'fill_missing_number', 'sort_numbers', 'match_image_word_adv', 'read_sentence'],
  },
];

export const GAMES_META = {
  // ── Math Games ──
  count_objects: {
    id: 'count_objects',
    name: 'Đếm Số Lượng',
    emoji: '🍎',
    subject: 'math',
    description: 'Đếm đồ vật và chọn số đúng',
    type: 'count',
  },
  choose_number: {
    id: 'choose_number',
    name: 'Chọn Số Đúng',
    emoji: '🎈',
    subject: 'math',
    description: 'Chọn bong bóng có số đúng',
    type: 'choose',
  },
  add_images: {
    id: 'add_images',
    name: 'Cộng Hình Ảnh',
    emoji: '➕',
    subject: 'math',
    description: 'Quan sát hình và tìm tổng đúng',
    type: 'add',
  },
  subtract_images: {
    id: 'subtract_images',
    name: 'Trừ Hình Ảnh',
    emoji: '➖',
    subject: 'math',
    description: 'Quan sát bớt vật và chọn đáp án',
    type: 'subtract',
  },
  compare_numbers: {
    id: 'compare_numbers',
    name: 'So Sánh Số',
    emoji: '⚖️',
    subject: 'math',
    description: 'Chọn dấu <, > hoặc = giữa hai số',
    type: 'compare',
  },
  fill_missing_number: {
    id: 'fill_missing_number',
    name: 'Điền Số Còn Thiếu',
    emoji: '🔢',
    subject: 'math',
    description: 'Tìm số bị thiếu trong dãy',
    type: 'fill_number',
  },
  sort_numbers: {
    id: 'sort_numbers',
    name: 'Sắp Xếp Số',
    emoji: '📊',
    subject: 'math',
    description: 'Sắp xếp số theo thứ tự',
    type: 'sort',
  },
  // ── Vietnamese Games ──
  choose_letter: {
    id: 'choose_letter',
    name: 'Chọn Chữ Đúng',
    emoji: '🔤',
    subject: 'vietnamese',
    description: 'Chọn chữ cái đúng',
    type: 'choose_letter',
  },
  fill_missing_letter: {
    id: 'fill_missing_letter',
    name: 'Chữ Bị Thiếu',
    emoji: '✏️',
    subject: 'vietnamese',
    description: 'Điền chữ còn thiếu trong từ',
    type: 'fill_letter',
  },
  build_word: {
    id: 'build_word',
    name: 'Ghép Chữ Thành Từ',
    emoji: '🧩',
    subject: 'vietnamese',
    description: 'Sắp xếp chữ cái tạo thành từ',
    type: 'build',
  },
  match_image_word: {
    id: 'match_image_word',
    name: 'Ghép Hình Với Từ',
    emoji: '🖼️',
    subject: 'vietnamese',
    description: 'Chọn từ đúng với hình ảnh',
    type: 'match',
  },
  match_image_word_adv: {
    id: 'match_image_word_adv',
    name: 'Đọc Từ Chọn Hình',
    emoji: '📖',
    subject: 'vietnamese',
    description: 'Đọc từ rồi chọn hình phù hợp',
    type: 'match_adv',
  },
  read_sentence: {
    id: 'read_sentence',
    name: 'Đọc Câu Ngắn',
    emoji: '📝',
    subject: 'vietnamese',
    description: 'Đọc câu và chọn hình đúng',
    type: 'read',
  },
};

// ── Question Banks ──

export const QUESTIONS = {
  // ====== PRESCHOOL A – MATH ======
  preschool_a_math: [
    { type: 'count', objects: '🍎', count: 3, options: [1, 2, 3, 4], answer: 3 },
    { type: 'count', objects: '🌟', count: 5, options: [3, 4, 5, 6], answer: 5 },
    { type: 'count', objects: '🐟', count: 2, options: [1, 2, 3, 4], answer: 2 },
    { type: 'count', objects: '🦋', count: 4, options: [2, 3, 4, 5], answer: 4 },
    { type: 'count', objects: '🌻', count: 1, options: [0, 1, 2, 3], answer: 1 },
    { type: 'count', objects: '🍌', count: 6, options: [4, 5, 6, 7], answer: 6 },
    { type: 'count', objects: '🐶', count: 7, options: [5, 6, 7, 8], answer: 7 },
    { type: 'count', objects: '🎈', count: 8, options: [6, 7, 8, 9], answer: 8 },
    { type: 'count', objects: '🍓', count: 9, options: [7, 8, 9, 10], answer: 9 },
    { type: 'count', objects: '⭐', count: 10, options: [8, 9, 10, 11], answer: 10 },
    { type: 'choose', question: 'Số nào là số 3?', options: [1, 3, 5, 7], answer: 3 },
    { type: 'choose', question: 'Số nào là số 7?', options: [5, 6, 7, 8], answer: 7 },
    { type: 'choose', question: 'Số nào lớn hơn: 2 hay 5?', options: [2, 5], answer: 5 },
    { type: 'choose', question: 'Số nào nhỏ hơn: 8 hay 4?', options: [8, 4], answer: 4 },
    { type: 'choose', question: 'Số nào là số 0?', options: [0, 1, 2, 3], answer: 0 },
  ],

  // ====== PRESCHOOL A – VIETNAMESE ======
  preschool_a_vn: [
    { type: 'choose_letter', question: 'Đây là chữ gì?', display: 'A', options: ['A', 'B', 'C', 'D'], answer: 'A' },
    { type: 'choose_letter', question: 'Đây là chữ gì?', display: 'B', options: ['A', 'B', 'C', 'D'], answer: 'B' },
    { type: 'choose_letter', question: 'Đây là chữ gì?', display: 'C', options: ['B', 'C', 'D', 'E'], answer: 'C' },
    { type: 'choose_letter', question: 'Đây là chữ gì?', display: 'Đ', options: ['C', 'D', 'Đ', 'E'], answer: 'Đ' },
    { type: 'choose_letter', question: 'Chữ hoa của "a" là gì?', display: 'a → ?', options: ['A', 'B', 'Ă', 'Â'], answer: 'A' },
    { type: 'choose_letter', question: 'Chữ hoa của "b" là gì?', display: 'b → ?', options: ['B', 'D', 'P', 'Đ'], answer: 'B' },
    { type: 'choose_letter', question: 'Đây là chữ gì?', display: 'E', options: ['D', 'E', 'Ê', 'G'], answer: 'E' },
    { type: 'choose_letter', question: 'Đây là chữ gì?', display: 'G', options: ['C', 'G', 'Q', 'O'], answer: 'G' },
    { type: 'match', question: 'Con gì đây?', image: '🐱', options: ['mèo', 'chó', 'gà', 'vịt'], answer: 'mèo' },
    { type: 'match', question: 'Con gì đây?', image: '🐶', options: ['mèo', 'chó', 'bò', 'cá'], answer: 'chó' },
    { type: 'match', question: 'Quả gì đây?', image: '🍎', options: ['táo', 'cam', 'chuối', 'dưa'], answer: 'táo' },
    { type: 'match', question: 'Quả gì đây?', image: '🍌', options: ['cam', 'chuối', 'nho', 'xoài'], answer: 'chuối' },
    { type: 'match', question: 'Con gì đây?', image: '🐟', options: ['cá', 'tôm', 'cua', 'ốc'], answer: 'cá' },
    { type: 'match', question: 'Cái gì đây?', image: '🌻', options: ['hoa', 'lá', 'cây', 'cỏ'], answer: 'hoa' },
    { type: 'match', question: 'Con gì đây?', image: '🐔', options: ['vịt', 'gà', 'chim', 'ngỗng'], answer: 'gà' },
  ],

  // ====== PRESCHOOL B – MATH ======
  preschool_b_math: [
    { type: 'add', question: '2 + 3 = ?', visual: '🍎🍎 + 🍎🍎🍎', options: [4, 5, 6, 7], answer: 5 },
    { type: 'add', question: '4 + 1 = ?', visual: '🌟🌟🌟🌟 + 🌟', options: [3, 4, 5, 6], answer: 5 },
    { type: 'add', question: '3 + 3 = ?', visual: '🐟🐟🐟 + 🐟🐟🐟', options: [5, 6, 7, 8], answer: 6 },
    { type: 'add', question: '5 + 2 = ?', visual: '🦋🦋🦋🦋🦋 + 🦋🦋', options: [6, 7, 8, 9], answer: 7 },
    { type: 'add', question: '1 + 1 = ?', visual: '🍌 + 🍌', options: [1, 2, 3, 4], answer: 2 },
    { type: 'add', question: '6 + 3 = ?', visual: '🎈🎈🎈🎈🎈🎈 + 🎈🎈🎈', options: [7, 8, 9, 10], answer: 9 },
    { type: 'add', question: '4 + 4 = ?', visual: '⭐⭐⭐⭐ + ⭐⭐⭐⭐', options: [6, 7, 8, 9], answer: 8 },
    { type: 'add', question: '7 + 3 = ?', visual: '🍓🍓🍓🍓🍓🍓🍓 + 🍓🍓🍓', options: [8, 9, 10, 11], answer: 10 },
    { type: 'subtract', question: '5 - 2 = ?', visual: '🍎🍎🍎🍎🍎 bớt 🍎🍎', options: [2, 3, 4, 5], answer: 3 },
    { type: 'subtract', question: '4 - 1 = ?', visual: '🌟🌟🌟🌟 bớt 🌟', options: [1, 2, 3, 4], answer: 3 },
    { type: 'subtract', question: '7 - 3 = ?', visual: '🐟🐟🐟🐟🐟🐟🐟 bớt 🐟🐟🐟', options: [3, 4, 5, 6], answer: 4 },
    { type: 'subtract', question: '6 - 4 = ?', visual: '🦋🦋🦋🦋🦋🦋 bớt 🦋🦋🦋🦋', options: [1, 2, 3, 4], answer: 2 },
    { type: 'subtract', question: '8 - 5 = ?', visual: '🎈🎈🎈🎈🎈🎈🎈🎈 bớt 🎈🎈🎈🎈🎈', options: [2, 3, 4, 5], answer: 3 },
    { type: 'subtract', question: '10 - 4 = ?', visual: '⭐⭐⭐⭐⭐⭐⭐⭐⭐⭐ bớt ⭐⭐⭐⭐', options: [4, 5, 6, 7], answer: 6 },
    { type: 'count', objects: '🌺', count: 15, options: [13, 14, 15, 16], answer: 15 },
  ],

  // ====== PRESCHOOL B – VIETNAMESE ======
  preschool_b_vn: [
    { type: 'fill_letter', word: 'mè_', display: 'mè?', hint: '🐱', options: ['o', 'a', 'ơ', 'e'], answer: 'o' },
    { type: 'fill_letter', word: 'ch_', display: 'ch?', hint: '🐶', options: ['ó', 'ú', 'á', 'ế'], answer: 'ó' },
    { type: 'fill_letter', word: '_á', display: '?á', hint: '🐟', options: ['c', 'b', 'd', 'g'], answer: 'c' },
    { type: 'fill_letter', word: 'g_', display: 'g?', hint: '🐔', options: ['a', 'à', 'ả', 'á'], answer: 'à' },
    { type: 'fill_letter', word: 'bú_', display: 'bú?', hint: '✏️', options: ['t', 'n', 'p', 'c'], answer: 'p' },
    { type: 'fill_letter', word: 'ho_', display: 'ho?', hint: '🌻', options: ['a', 'e', 'i', 'o'], answer: 'a' },
    { type: 'fill_letter', word: '_àm', display: '?àm', hint: '🏠', options: ['l', 'n', 'h', 'm'], answer: 'l' },
    { type: 'build', word: 'mèo', letters: ['m', 'è', 'o'], hint: '🐱' },
    { type: 'build', word: 'cá', letters: ['c', 'á'], hint: '🐟' },
    { type: 'build', word: 'gà', letters: ['g', 'à'], hint: '🐔' },
    { type: 'build', word: 'bò', letters: ['b', 'ò'], hint: '🐄' },
    { type: 'build', word: 'hoa', letters: ['h', 'o', 'a'], hint: '🌸' },
    { type: 'match', question: 'Đây là gì?', image: '🏠', options: ['nhà', 'trường', 'chợ', 'sân'], answer: 'nhà' },
    { type: 'match', question: 'Đây là gì?', image: '☀️', options: ['mặt trời', 'mặt trăng', 'ngôi sao', 'mây'], answer: 'mặt trời' },
    { type: 'match', question: 'Đây là gì?', image: '🌙', options: ['mặt trời', 'mặt trăng', 'ngôi sao', 'mây'], answer: 'mặt trăng' },
  ],

  // ====== GRADE 1 – MATH ======
  grade1_math: [
    { type: 'add', question: '12 + 5 = ?', options: [15, 16, 17, 18], answer: 17 },
    { type: 'add', question: '23 + 14 = ?', options: [35, 36, 37, 38], answer: 37 },
    { type: 'add', question: '45 + 32 = ?', options: [75, 76, 77, 78], answer: 77 },
    { type: 'add', question: '50 + 50 = ?', options: [90, 95, 100, 110], answer: 100 },
    { type: 'add', question: '38 + 41 = ?', options: [77, 78, 79, 80], answer: 79 },
    { type: 'subtract', question: '15 - 8 = ?', options: [5, 6, 7, 8], answer: 7 },
    { type: 'subtract', question: '20 - 13 = ?', options: [5, 6, 7, 8], answer: 7 },
    { type: 'subtract', question: '50 - 25 = ?', options: [20, 25, 30, 35], answer: 25 },
    { type: 'subtract', question: '100 - 37 = ?', options: [57, 63, 67, 73], answer: 63 },
    { type: 'compare', question: '15 ▢ 23', options: ['<', '>', '='], answer: '<' },
    { type: 'compare', question: '42 ▢ 42', options: ['<', '>', '='], answer: '=' },
    { type: 'compare', question: '67 ▢ 54', options: ['<', '>', '='], answer: '>' },
    { type: 'compare', question: '89 ▢ 98', options: ['<', '>', '='], answer: '<' },
    { type: 'fill_number', sequence: [2, 4, null, 8, 10], options: [5, 6, 7, 3], answer: 6 },
    { type: 'fill_number', sequence: [10, 20, null, 40, 50], options: [25, 30, 35, 15], answer: 30 },
    { type: 'fill_number', sequence: [5, 10, 15, null, 25], options: [18, 19, 20, 22], answer: 20 },
    { type: 'sort', numbers: [5, 2, 8, 1], direction: 'asc', answer: [1, 2, 5, 8] },
    { type: 'sort', numbers: [15, 32, 7, 21], direction: 'asc', answer: [7, 15, 21, 32] },
    { type: 'sort', numbers: [9, 3, 7, 5], direction: 'desc', answer: [9, 7, 5, 3] },
    { type: 'sort', numbers: [40, 10, 30, 20], direction: 'asc', answer: [10, 20, 30, 40] },
  ],

  // ====== GRADE 1 – VIETNAMESE ======
  grade1_vn: [
    { type: 'match', question: 'Đây là gì?', image: '🏫', options: ['nhà', 'trường', 'chợ', 'công viên'], answer: 'trường' },
    { type: 'match', question: 'Đây là gì?', image: '📚', options: ['bút', 'sách', 'vở', 'bảng'], answer: 'sách' },
    { type: 'match', question: 'Đây là gì?', image: '✈️', options: ['ô tô', 'xe đạp', 'máy bay', 'tàu hỏa'], answer: 'máy bay' },
    { type: 'match_adv', question: 'Từ "con mèo" là hình nào?', word: 'con mèo', options: ['🐱', '🐶', '🐟', '🐔'], answer: '🐱' },
    { type: 'match_adv', question: 'Từ "bông hoa" là hình nào?', word: 'bông hoa', options: ['🌻', '🌲', '🍎', '☀️'], answer: '🌻' },
    { type: 'match_adv', question: 'Từ "ngôi sao" là hình nào?', word: 'ngôi sao', options: ['🌙', '⭐', '☀️', '🌈'], answer: '⭐' },
    { type: 'fill_letter', word: 'trườ_g', display: 'trườ?g', hint: '🏫', options: ['n', 'm', 'l', 'ng'], answer: 'n' },
    { type: 'fill_letter', word: 'hoa_', display: 'hoa?', hint: '🌻', placeholder: '', options: ['ng', 'n', 'm', ''], answer: '' },
    { type: 'read', sentence: 'Con mèo ngồi trên bàn.', question: 'Con gì ngồi trên bàn?', options: ['con chó', 'con mèo', 'con gà', 'con cá'], answer: 'con mèo' },
    { type: 'read', sentence: 'Bé đi học.', question: 'Bé đi đâu?', options: ['đi chơi', 'đi ngủ', 'đi học', 'đi chợ'], answer: 'đi học' },
    { type: 'read', sentence: 'Hoa hồng rất đẹp.', question: 'Hoa gì rất đẹp?', options: ['hoa mai', 'hoa sen', 'hoa hồng', 'hoa cúc'], answer: 'hoa hồng' },
    { type: 'read', sentence: 'Trời mưa, bé cầm ô.', question: 'Bé cầm gì?', options: ['cặp', 'ô', 'bút', 'sách'], answer: 'ô' },
    { type: 'build', word: 'trường', letters: ['t', 'r', 'ư', 'ờ', 'n', 'g'], hint: '🏫' },
    { type: 'build', word: 'sách', letters: ['s', 'á', 'c', 'h'], hint: '📚' },
    { type: 'build', word: 'bạn', letters: ['b', 'ạ', 'n'], hint: '🧒' },
  ],
};

export const ACHIEVEMENTS = [
  { id: 'first_star', name: 'Ngôi Sao Đầu Tiên', emoji: '🌟', desc: 'Nhận ngôi sao đầu tiên', condition: (p) => p.stars >= 1 },
  { id: 'ten_stars', name: 'Siêu Đếm Số', emoji: '🔢', desc: 'Đạt 10 ngôi sao', condition: (p) => p.stars >= 10 },
  { id: 'world_b', name: 'Nhà Phiêu Lưu', emoji: '🏰', desc: 'Mở khóa Xứ Sở Phép Thuật', condition: (p) => p.unlockedWorlds.includes('preschool_b') },
  { id: 'fifty_stars', name: 'Vua Chữ Cái', emoji: '👑', desc: 'Đạt 50 ngôi sao', condition: (p) => p.stars >= 50 },
  { id: 'world_g1', name: 'Nhà Thông Thái', emoji: '🎓', desc: 'Mở khóa Ngôi Trường Thần Kỳ', condition: (p) => p.unlockedWorlds.includes('grade_1') },
  { id: 'hundred_stars', name: 'Chinh Phục 100 Sao', emoji: '💎', desc: 'Đạt 100 ngôi sao', condition: (p) => p.stars >= 100 },
];

// Helper to get questions for a world (kept for compatibility if needed)
export function getQuestionsForWorld(worldId) {
  const map = {
    preschool_a: { math: QUESTIONS.preschool_a_math, vn: QUESTIONS.preschool_a_vn },
    preschool_b: { math: QUESTIONS.preschool_b_math, vn: QUESTIONS.preschool_b_vn },
    grade_1: { math: QUESTIONS.grade1_math, vn: QUESTIONS.grade1_vn },
  };
  return map[worldId] || { math: [], vn: [] };
}

// Helper to get games for a world
export function getGamesForWorld(worldId) {
  const world = WORLDS.find(w => w.id === worldId);
  if (!world) return [];
  return world.games.map(gid => GAMES_META[gid]).filter(Boolean);
}

// Shuffle utility
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Helper to generate options close to correct answer
function getNearOptions(correctValue, count = 4, min = 0, max = 100) {
  const options = new Set([correctValue]);
  let attempts = 0;
  while (options.size < count && attempts < 100) {
    attempts++;
    const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2
    const val = correctValue + (offset === 0 ? (Math.random() > 0.5 ? 1 : -1) : offset);
    if (val >= min && val <= max) {
      options.add(val);
    }
  }
  while (options.size < count) {
    const val = Math.floor(Math.random() * (max - min + 1)) + min;
    options.add(val);
  }
  return shuffle(Array.from(options));
}

// Rich vocabulary bank for dynamic generation
export const VOCABULARY = [
  { word: 'mèo', emoji: '🐱', fillWord: 'mè_', fillDisplay: 'mè?', fillAnswer: 'o' },
  { word: 'chó', emoji: '🐶', fillWord: 'ch_', fillDisplay: 'ch?', fillAnswer: 'ó' },
  { word: 'cá', emoji: '🐟', fillWord: '_á', fillDisplay: '?á', fillAnswer: 'c' },
  { word: 'gà', emoji: '🐔', fillWord: 'g_', fillDisplay: 'g?', fillAnswer: 'à' },
  { word: 'bút', emoji: '✏️', fillWord: 'bú_', fillDisplay: 'bú?', fillAnswer: 't' },
  { word: 'hoa', emoji: '🌻', fillWord: 'ho_', fillDisplay: 'ho?', fillAnswer: 'a' },
  { word: 'nhà', emoji: '🏠', fillWord: 'nh_', fillDisplay: 'nh?', fillAnswer: 'à' },
  { word: 'sách', emoji: '📚', fillWord: 'sá_h', fillDisplay: 'sá?h', fillAnswer: 'c' },
  { word: 'bóng', emoji: '🎈', fillWord: 'bó_g', fillDisplay: 'bó?g', fillAnswer: 'n' },
  { word: 'xe', emoji: '🚗', fillWord: 'x_', fillDisplay: 'x?', fillAnswer: 'e' },
  { word: 'vịt', emoji: '🦆', fillWord: 'vị_', fillDisplay: 'vị?', fillAnswer: 't' },
  { word: 'heo', emoji: '🐷', fillWord: 'h_o', fillDisplay: 'h?o', fillAnswer: 'e' },
  { word: 'tôm', emoji: '🦐', fillWord: 't_m', fillDisplay: 't?m', fillAnswer: 'ô' },
  { word: 'mưa', emoji: '🌧️', fillWord: 'm_a', fillDisplay: 'm?a', fillAnswer: 'ư' },
  { word: 'nắng', emoji: '☀️', fillWord: 'nắ_g', fillDisplay: 'nắ?g', fillAnswer: 'n' },
  { word: 'trăng', emoji: '🌙', fillWord: 'tră_g', fillDisplay: 'tră?g', fillAnswer: 'n' },
  { word: 'cặp', emoji: '🎒', fillWord: 'c_p', fillDisplay: 'c?p', fillAnswer: 'ặ' },
  { word: 'nho', emoji: '🍇', fillWord: 'nh_', fillDisplay: 'nh?', fillAnswer: 'o' },
  { word: 'quả', emoji: '🍊', fillWord: 'qu_', fillDisplay: 'qu?', fillAnswer: 'ả' },
  { word: 'bò', emoji: '🐄', fillWord: 'b_', fillDisplay: 'b?', fillAnswer: 'ò' },
  { word: 'táo', emoji: '🍎', fillWord: 't_o', fillDisplay: 't?o', fillAnswer: 'á' },
  { word: 'kem', emoji: '🍦', fillWord: 'k_m', fillDisplay: 'k?m', fillAnswer: 'e' },
  { word: 'kẹo', emoji: '🍬', fillWord: 'k_o', fillDisplay: 'k?o', fillAnswer: 'ẹ' }
];

// Rich reading sentences pool
export const READ_SENTENCES = [
  { sentence: 'Con mèo nằm sưởi nắng.', question: 'Con gì nằm sưởi nắng?', options: ['con chó', 'con mèo', 'con thỏ', 'con chuột'], answer: 'con mèo' },
  { sentence: 'Bé thích ăn quả chuối chín.', question: 'Bé thích ăn quả gì?', options: ['quả táo', 'quả chuối', 'quả nho', 'quả cam'], answer: 'quả chuối' },
  { sentence: 'Trời mưa, bé đi ủng màu đỏ.', question: 'Bé đi gì khi trời mưa?', options: ['đi giày', 'đi ủng', 'đi dép', 'đi guốc'], answer: 'đi ủng' },
  { sentence: 'Bố đưa bé đi học bằng xe máy.', question: 'Bố đưa bé đi học bằng gì?', options: ['xe đạp', 'xe máy', 'ô tô', 'xe buýt'], answer: 'xe máy' },
  { sentence: 'Mẹ mua cho bé ba lô màu xanh.', question: 'Mẹ mua cho bé ba lô màu gì?', options: ['màu xanh', 'màu đỏ', 'màu vàng', 'màu hồng'], answer: 'màu xanh' },
  { sentence: 'Đàn chim bay trên bầu trời cao.', question: 'Con gì bay trên bầu trời?', options: ['đàn chim', 'đàn cá', 'đàn kiến', 'đàn ong'], answer: 'đàn chim' },
  { sentence: 'Bé học bài xong lúc tám giờ tối.', question: 'Bé học bài xong lúc mấy giờ?', options: ['bảy giờ', 'tám giờ', 'chín giờ', 'mười giờ'], answer: 'tám giờ' },
  { sentence: 'Con cá vàng bơi nhanh dưới nước.', question: 'Con cá bơi ở đâu?', options: ['dưới nước', 'trên cạn', 'trên cây', 'trong hang'], answer: 'dưới nước' },
  { sentence: 'Bé quét dọn nhà cửa giúp mẹ.', question: 'Bé làm gì giúp mẹ?', options: ['quét nhà', 'quét sân', 'quét bếp', 'quét cổng'], answer: 'quét nhà' },
  { sentence: 'Cánh đồng lúa chín vàng rực.', question: 'Cái gì chín vàng rực?', options: ['đồng lúa', 'đồng cỏ', 'vườn hoa', 'hồ nước'], answer: 'đồng lúa' },
  { sentence: 'Bé thích uống sữa dâu thơm ngon.', question: 'Bé thích uống sữa gì?', options: ['sữa dâu', 'sữa cam', 'sữa nho', 'sữa chuối'], answer: 'sữa dâu' },
  { sentence: 'Thỏ bông tai dài ăn cỏ non.', question: 'Thỏ bông ăn gì?', options: ['ăn cá', 'ăn cỏ', 'ăn thịt', 'ăn thóc'], answer: 'ăn cỏ' },
  { sentence: 'Trời nắng, bé đội mũ rộng vành.', question: 'Bé đội gì khi trời nắng?', options: ['đội mũ', 'đội khăn', 'đội cặp', 'đội ô'], answer: 'đội mũ' },
  { sentence: 'Gà trống gáy vang vào buổi sáng.', question: 'Gà trống gáy lúc nào?', options: ['buổi sáng', 'buổi trưa', 'buổi chiều', 'buổi tối'], answer: 'buổi sáng' },
  { sentence: 'Bé thích vẽ tranh ông mặt trời.', question: 'Bé thích vẽ tranh cái gì?', options: ['ông mặt trời', 'mặt trăng', 'ngôi nhà', 'con mèo'], answer: 'ông mặt trời' }
];

// Generator for dynamic questions
export function generateQuestionsForGame(worldId, gameId, count = 5) {
  const questions = [];
  const EMOJIS = ['🍎', '🍊', '🍓', '🍇', '🍉', '🍌', '🍍', '🍒', '🍑', '🍋', '🥕', '🎈', '🧸', '🚗', '⭐', '🌟', '🌸', '🦋', '🐟', '🐱', '🐶', '🐔'];
  const ALPHABET = ['A', 'Ă', 'Â', 'B', 'C', 'D', 'Đ', 'E', 'Ê', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'Ô', 'Ơ', 'P', 'Q', 'R', 'S', 'T', 'U', 'Ư', 'V', 'X', 'Y'];
  const ALPHABET_LOWER = ALPHABET.map(l => l.toLowerCase());

  for (let i = 0; i < count; i++) {
    switch (gameId) {
      case 'count_objects': {
        const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
        let targetCount = 3;
        if (worldId === 'preschool_a') {
          targetCount = Math.floor(Math.random() * 9) + 2; // 2 to 10
        } else if (worldId === 'preschool_b') {
          targetCount = Math.floor(Math.random() * 11) + 5; // 5 to 15
        } else {
          targetCount = Math.floor(Math.random() * 11) + 10; // 10 to 20
        }
        const options = getNearOptions(targetCount, 4, 1, 30);
        questions.push({
          type: 'count',
          objects: emoji,
          count: targetCount,
          options,
          answer: targetCount
        });
        break;
      }
      case 'choose_number': {
        let maxVal = 10;
        if (worldId === 'preschool_b') maxVal = 50;
        if (worldId === 'grade_1') maxVal = 100;
        
        const templates = ['find_num', 'compare_gt', 'compare_lt', 'prev_num', 'next_num'];
        const template = templates[Math.floor(Math.random() * templates.length)];
        
        if (template === 'find_num') {
          const num = Math.floor(Math.random() * (maxVal + 1));
          const options = getNearOptions(num, 4, 0, maxVal);
          questions.push({
            type: 'choose',
            question: `Số nào là số ${num}?`,
            options,
            answer: num
          });
        } else if (template === 'compare_gt') {
          const a = Math.floor(Math.random() * (maxVal - 1)) + 1;
          let b = Math.floor(Math.random() * (maxVal - 1)) + 1;
          while (b === a) b = Math.floor(Math.random() * (maxVal - 1)) + 1;
          const ans = Math.max(a, b);
          questions.push({
            type: 'choose',
            question: `Số nào lớn hơn: ${a} hay ${b}?`,
            options: shuffle([a, b]),
            answer: ans
          });
        } else if (template === 'compare_lt') {
          const a = Math.floor(Math.random() * (maxVal - 1)) + 1;
          let b = Math.floor(Math.random() * (maxVal - 1)) + 1;
          while (b === a) b = Math.floor(Math.random() * (maxVal - 1)) + 1;
          const ans = Math.min(a, b);
          questions.push({
            type: 'choose',
            question: `Số nào nhỏ hơn: ${a} hay ${b}?`,
            options: shuffle([a, b]),
            answer: ans
          });
        } else if (template === 'prev_num') {
          const num = Math.floor(Math.random() * (maxVal - 2)) + 2; // >= 2
          const ans = num - 1;
          const options = getNearOptions(ans, 4, 0, maxVal);
          questions.push({
            type: 'choose',
            question: `Số nào đứng liền trước số ${num}?`,
            options,
            answer: ans
          });
        } else { // next_num
          const num = Math.floor(Math.random() * (maxVal - 1)) + 1;
          const ans = num + 1;
          const options = getNearOptions(ans, 4, 0, maxVal);
          questions.push({
            type: 'choose',
            question: `Số nào đứng liền sau số ${num}?`,
            options,
            answer: ans
          });
        }
        break;
      }
      case 'add_images': {
        let a = 1, b = 1;
        if (worldId === 'preschool_b') {
          a = Math.floor(Math.random() * 5) + 1; // 1-5
          b = Math.floor(Math.random() * (10 - a)) + 1; // sum <= 10
        } else { // grade_1
          a = Math.floor(Math.random() * 45) + 5; // 5-50
          b = Math.floor(Math.random() * 45) + 5;
        }
        const ans = a + b;
        const options = getNearOptions(ans, 4, 2, 100);
        
        let visual = null;
        if (ans <= 10) {
          const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
          visual = `${emoji.repeat(a)} + ${emoji.repeat(b)}`;
        }
        
        questions.push({
          type: 'add',
          question: `${a} + ${b} = ?`,
          visual,
          options,
          answer: ans
        });
        break;
      }
      case 'subtract_images': {
        let a = 5, b = 2;
        if (worldId === 'preschool_b') {
          a = Math.floor(Math.random() * 7) + 4; // 4-10
          b = Math.floor(Math.random() * (a - 1)) + 1; // b < a
        } else { // grade_1
          a = Math.floor(Math.random() * 80) + 20; // 20-100
          b = Math.floor(Math.random() * (a - 10)) + 5;
        }
        const ans = a - b;
        const options = getNearOptions(ans, 4, 0, 100);
        
        let visual = null;
        if (a <= 10) {
          const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
          visual = `${emoji.repeat(a)} bớt ${emoji.repeat(b)}`;
        }
        
        questions.push({
          type: 'subtract',
          question: `${a} - ${b} = ?`,
          visual,
          options,
          answer: ans
        });
        break;
      }
      case 'compare_numbers': {
        let maxVal = 100;
        if (worldId === 'preschool_a') maxVal = 10;
        if (worldId === 'preschool_b') maxVal = 50;
        const a = Math.floor(Math.random() * maxVal) + 1;
        const r = Math.random();
        let b = a;
        if (r < 0.4) {
          b = Math.floor(Math.random() * maxVal) + 1;
          while (b === a) b = Math.floor(Math.random() * maxVal) + 1;
        }
        const ans = a < b ? '<' : a > b ? '>' : '=';
        questions.push({
          type: 'compare',
          question: `${a} ▢ ${b}`,
          options: ['<', '>', '='],
          answer: ans
        });
        break;
      }
      case 'fill_missing_number': {
        let start = 1;
        let diff = 1;
        if (worldId === 'preschool_a') {
          start = Math.floor(Math.random() * 5) + 1;
          diff = 1;
        } else if (worldId === 'preschool_b') {
          start = Math.floor(Math.random() * 15) + 1;
          diff = Math.random() > 0.5 ? 2 : 1;
        } else { // grade_1
          start = Math.floor(Math.random() * 40) + 1;
          const diffs = [1, 2, 5, 10];
          diff = diffs[Math.floor(Math.random() * diffs.length)];
        }
        
        const seq = [start, start + diff, start + 2 * diff, start + 3 * diff, start + 4 * diff];
        const emptyIdx = Math.floor(Math.random() * 5);
        const ans = seq[emptyIdx];
        seq[emptyIdx] = null;
        
        const options = getNearOptions(ans, 4, 0, start + 10 * diff);
        questions.push({
          type: 'fill_number',
          sequence: seq,
          options,
          answer: ans
        });
        break;
      }
      case 'sort_numbers': {
        let maxVal = 100;
        if (worldId === 'preschool_a') maxVal = 10;
        if (worldId === 'preschool_b') maxVal = 50;
        
        const nums = new Set();
        while (nums.size < 4) {
          nums.add(Math.floor(Math.random() * maxVal) + 1);
        }
        const arr = Array.from(nums);
        const direction = Math.random() > 0.5 ? 'asc' : 'desc';
        const sorted = [...arr].sort((x, y) => direction === 'asc' ? x - y : y - x);
        
        questions.push({
          type: 'sort',
          numbers: arr,
          direction,
          answer: sorted
        });
        break;
      }
      case 'choose_letter': {
        const template = Math.random() > 0.5 ? 'name' : 'case';
        if (template === 'name') {
          const correctIdx = Math.floor(Math.random() * ALPHABET.length);
          const correct = ALPHABET[correctIdx];
          const optsSet = new Set([correct]);
          while (optsSet.size < 4) {
            optsSet.add(ALPHABET[Math.floor(Math.random() * ALPHABET.length)]);
          }
          questions.push({
            type: 'choose_letter',
            question: 'Đây là chữ gì?',
            display: correct,
            options: shuffle(Array.from(optsSet)),
            answer: correct
          });
        } else {
          const isUpperToLower = Math.random() > 0.5;
          const idx = Math.floor(Math.random() * ALPHABET.length);
          const upper = ALPHABET[idx];
          const lower = ALPHABET_LOWER[idx];
          
          if (isUpperToLower) {
            const optsSet = new Set([lower]);
            while (optsSet.size < 4) {
              optsSet.add(ALPHABET_LOWER[Math.floor(Math.random() * ALPHABET.length)]);
            }
            questions.push({
              type: 'choose_letter',
              question: `Chữ thường của "${upper}" là gì?`,
              display: `${upper} → ?`,
              options: shuffle(Array.from(optsSet)),
              answer: lower
            });
          } else {
            const optsSet = new Set([upper]);
            while (optsSet.size < 4) {
              optsSet.add(ALPHABET[Math.floor(Math.random() * ALPHABET.length)]);
            }
            questions.push({
              type: 'choose_letter',
              question: `Chữ hoa của "${lower}" là gì?`,
              display: `${lower} → ?`,
              options: shuffle(Array.from(optsSet)),
              answer: upper
            });
          }
        }
        break;
      }
      case 'fill_missing_letter': {
        const shuffledVocab = shuffle(VOCABULARY);
        const item = shuffledVocab[i % shuffledVocab.length];
        
        const optsSet = new Set([item.fillAnswer]);
        while (optsSet.size < 4) {
          const rLetter = ALPHABET_LOWER[Math.floor(Math.random() * ALPHABET_LOWER.length)];
          optsSet.add(rLetter);
        }
        
        questions.push({
          type: 'fill_letter',
          word: item.fillWord,
          display: item.fillDisplay,
          hint: item.emoji,
          options: shuffle(Array.from(optsSet)),
          answer: item.fillAnswer
        });
        break;
      }
      case 'build_word': {
        const shuffledVocab = shuffle(VOCABULARY);
        const item = shuffledVocab[i % shuffledVocab.length];
        const letters = item.word.split('');
        
        questions.push({
          type: 'build',
          word: item.word,
          letters: letters,
          hint: item.emoji
        });
        break;
      }
      case 'match_image_word': {
        const shuffledVocab = shuffle(VOCABULARY);
        const item = shuffledVocab[i % shuffledVocab.length];
        
        const optsSet = new Set([item.word]);
        while (optsSet.size < 4) {
          optsSet.add(VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)].word);
        }
        
        questions.push({
          type: 'match',
          question: 'Đây là gì?',
          image: item.emoji,
          options: shuffle(Array.from(optsSet)),
          answer: item.word
        });
        break;
      }
      case 'match_image_word_adv': {
        const shuffledVocab = shuffle(VOCABULARY);
        const item = shuffledVocab[i % shuffledVocab.length];
        
        const optsSet = new Set([item.emoji]);
        while (optsSet.size < 4) {
          optsSet.add(VOCABULARY[Math.floor(Math.random() * VOCABULARY.length)].emoji);
        }
        
        questions.push({
          type: 'match_adv',
          question: `Từ "${item.word}" là hình nào?`,
          word: item.word,
          options: shuffle(Array.from(optsSet)),
          answer: item.emoji
        });
        break;
      }
      case 'read_sentence': {
        const shuffledSentences = shuffle(READ_SENTENCES);
        const item = shuffledSentences[i % shuffledSentences.length];
        questions.push({
          type: 'read',
          sentence: item.sentence,
          question: item.question,
          options: shuffle(item.options),
          answer: item.answer
        });
        break;
      }
      default: {
        const staticPool = QUESTIONS[`${worldId}_math`] || QUESTIONS[`${worldId}_vn`] || [];
        const filtered = staticPool.filter(q => q.type === gameId);
        if (filtered.length > 0) {
          questions.push(shuffle(filtered)[0]);
        } else {
          questions.push({
            type: 'choose',
            question: 'Số nào là số 3?',
            options: [1, 2, 3, 4],
            answer: 3
          });
        }
      }
    }
  }
  return questions;
}
