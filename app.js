/**
 * 世界建築地圖尋寶 - 遊戲邏輯
 * World Landmark Map Hunt - Game Logic
 */

// ========================================
// STATE
// ========================================
const GameState = {
  currentQuestionIndex: 0,
  score: 0,
  correctCount: 0,
  targets: [], // Shuffled list of buildings
  wrongAttempts: 0, // Wrong attempts for the current target
  results: [], // Track true/false for each target if answered correctly on first try
};

// ========================================
// INIT
// ========================================
function init() {
  createParticles();
}

function createParticles() {
  const container = document.getElementById('bgParticles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = (2 + Math.random() * 4) + 'px';
    p.style.height = p.style.width;
    container.appendChild(p);
  }
}

// ========================================
// SCREEN MANAGEMENT
// ========================================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  target.classList.add('active');
  target.style.animation = 'none';
  target.offsetHeight; // force reflow
  target.style.animation = '';
}

// ========================================
// GAME START
// ========================================
function startGame() {
  GameState.currentQuestionIndex = 0;
  GameState.score = 0;
  GameState.correctCount = 0;
  GameState.results = [];
  
  // Shuffle all buildings for the hunt
  GameState.targets = [...BUILDINGS].sort(() => Math.random() - 0.5);

  renderMapMarkers();
  showScreen('huntScreen');
  startTarget();
}

function resetGame() {
  showScreen('welcomeScreen');
}

// ========================================
// MAP MARKERS
// ========================================
function renderMapMarkers() {
  const layer = document.getElementById('mapMarkersLayer');
  layer.innerHTML = '';

  BUILDINGS.forEach(b => {
    const marker = document.createElement('div');
    marker.className = 'map-marker';
    marker.id = `marker-${b.id}`;
    marker.style.left = `${b.mapX}%`;
    marker.style.top = `${b.mapY}%`;
    
    marker.addEventListener('click', () => handleMarkerClick(b, marker));
    layer.appendChild(marker);
  });
}

// ========================================
// TARGET HANDLING
// ========================================
function startTarget() {
  GameState.wrongAttempts = 0;
  
  // Reset marker states
  document.querySelectorAll('.map-marker').forEach(m => {
    m.classList.remove('wrong-guess', 'correct-guess', 'disabled');
  });

  // Keep previously found markers disabled
  for (let i = 0; i < GameState.currentQuestionIndex; i++) {
    const pastTarget = GameState.targets[i];
    const pastMarker = document.getElementById(`marker-${pastTarget.id}`);
    if (pastMarker) pastMarker.classList.add('disabled');
  }

  renderQuizTopBar();
  renderClueCard();
}

function renderClueCard() {
  const target = GameState.targets[GameState.currentQuestionIndex];
  document.getElementById('clueTextZh').textContent = target.huntClueZh;
  document.getElementById('clueTextEn').textContent = target.huntClueEn;
  
  // Auto-play voice for clue
  setTimeout(playClueVoice, 500);
}

function renderQuizTopBar() {
  const total = GameState.targets.length;
  document.getElementById('quizScoreDisplay').textContent = `${GameState.score} 分`;

  const dots = document.getElementById('progressDots');
  dots.innerHTML = '';

  const counter = document.createElement('div');
  counter.className = 'progress-counter';
  counter.textContent = `${GameState.currentQuestionIndex + 1} / ${total}`;
  dots.appendChild(counter);

  const bar = document.createElement('div');
  bar.className = 'progress-bar-track';
  const fill = document.createElement('div');
  fill.className = 'progress-bar-fill';
  fill.style.width = `${((GameState.currentQuestionIndex) / total) * 100}%`;
  bar.appendChild(fill);
  dots.appendChild(bar);
}

// ========================================
// MARKER CLICK INTERACTION
// ========================================
function handleMarkerClick(building, marker) {
  if (marker.classList.contains('disabled')) return;
  
  const target = GameState.targets[GameState.currentQuestionIndex];
  
  if (building.id === target.id) {
    // CORRECT
    marker.classList.add('correct-guess');
    showFeedback(true);
    
    // Calculate points (flat 3 points since no penalty for wrong attempts)
    GameState.score += 3;
    if (GameState.wrongAttempts === 0) {
      GameState.correctCount++;
      GameState.results.push(true);
    } else {
      GameState.results.push(false);
    }
    
    updateScoreDisplay();
    
    // Disable all markers temporarily
    document.querySelectorAll('.map-marker').forEach(m => m.style.pointerEvents = 'none');
    
    setTimeout(() => {
      showInfoModal(building);
    }, 800);
    
  } else {
    // WRONG
    marker.classList.remove('wrong-guess');
    void marker.offsetWidth; // trigger reflow to restart animation
    marker.classList.add('wrong-guess');
    
    GameState.wrongAttempts++;
    showFeedback(false);
  }
}

function updateScoreDisplay() {
  document.getElementById('quizScoreDisplay').textContent = `${GameState.score} 分`;
}

// ========================================
// INFO MODAL
// ========================================
function showInfoModal(building) {
  document.getElementById('infoImage').src = building.image;
  document.getElementById('infoNameZh').textContent = building.nameZh;
  document.getElementById('infoNameEn').textContent = building.nameEn;
  document.getElementById('infoCountryZh').textContent = building.countryZh;
  document.getElementById('infoCountryEn').textContent = building.countryEn;
  
  const modal = document.getElementById('infoModal');
  modal.classList.add('show');
  
  // Auto play name voice
  setTimeout(playNameVoice, 400);
}

function nextTarget() {
  const modal = document.getElementById('infoModal');
  modal.classList.remove('show');
  
  // Re-enable pointers
  document.querySelectorAll('.map-marker').forEach(m => m.style.pointerEvents = 'auto');
  
  GameState.currentQuestionIndex++;
  
  // Stop any playing speech
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  
  if (GameState.currentQuestionIndex >= GameState.targets.length) {
    showFinalResult();
  } else {
    startTarget();
  }
}

// ========================================
// FINAL RESULT
// ========================================
function showFinalResult() {
  const totalQuestions = GameState.targets.length;
  const correctCount = GameState.correctCount;
  const totalScore = GameState.score;
  const maxScore = totalQuestions * 3;
  const percentage = Math.round((totalScore / maxScore) * 100);

  let stars;
  if (percentage >= 90) stars = 3;
  else if (percentage >= 60) stars = 2;
  else if (percentage >= 30) stars = 1;
  else stars = 0;

  const starsContainer = document.getElementById('resultStars');
  starsContainer.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const star = document.createElement('span');
    star.className = 'result-star';
    star.textContent = i < stars ? '★' : '☆';
    star.style.color = i < stars ? 'var(--accent)' : 'var(--text-muted)';
    star.style.filter = i < stars ? 'drop-shadow(0 0 8px var(--accent-glow))' : 'none';
    starsContainer.appendChild(star);
  }

  document.getElementById('resultTitle').textContent =
    percentage >= 60 ? '尋寶成功！' : '繼續探索！';

  document.getElementById('resultScore').textContent = totalScore;
  document.getElementById('resultScoreLabel').textContent =
    `得分 Score / ${maxScore} 滿分 | 一次猜對 ${correctCount} / ${totalQuestions} 題`;

  let message;
  if (percentage >= 90) {
    message = '你是地圖尋寶大師！完美表現！ You are a Map Hunt Master! Perfect!';
  } else if (percentage >= 60) {
    message = '表現得很好！再試一次爭取更高分！ Great job! Try again for a higher score!';
  } else if (percentage >= 30) {
    message = '還不錯，繼續加油！ Not bad, keep going!';
  } else {
    message = '再多認識一些建築吧！ Learn more landmarks and try again!';
  }
  document.getElementById('resultMessage').textContent = message;

  const actions = document.getElementById('resultActions');
  actions.innerHTML = '';

  const retryBtn = document.createElement('button');
  retryBtn.className = 'btn-primary';
  retryBtn.textContent = '再玩一次 Play Again';
  retryBtn.addEventListener('click', () => startGame());
  actions.appendChild(retryBtn);

  const homeBtn = document.createElement('button');
  homeBtn.className = 'btn-secondary';
  homeBtn.textContent = '回到首頁 Back to Home';
  homeBtn.addEventListener('click', () => showScreen('welcomeScreen'));
  actions.appendChild(homeBtn);

  showScreen('resultScreen');
}

// ========================================
// FEEDBACK OVERLAY
// ========================================
function showFeedback(isCorrect) {
  const overlay = document.getElementById('feedbackOverlay');
  const icon = document.getElementById('feedbackIcon');

  overlay.className = `feedback-overlay ${isCorrect ? 'correct-feedback' : 'wrong-feedback'} show`;
  icon.textContent = isCorrect ? '✓' : '✗';
  icon.style.color = isCorrect ? 'var(--correct)' : 'var(--wrong)';

  setTimeout(() => {
    overlay.classList.remove('show');
  }, 700);
}

// ========================================
// SPEECH SYNTHESIS (VOICE)
// ========================================
function speakText(text, lang) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel(); // Stop any current speech
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9; // Slightly slower for kids
  window.speechSynthesis.speak(utterance);
}

function playClueVoice() {
  const target = GameState.targets[GameState.currentQuestionIndex];
  if (!target) return;
  
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stop any current speech
  }
  
  // 1. Read English
  const utteranceEn = new SpeechSynthesisUtterance(target.huntClueEn);
  utteranceEn.lang = 'en-US';
  utteranceEn.rate = 0.9;
  window.speechSynthesis.speak(utteranceEn);
  
  // 2. Read Chinese (will automatically queue after English)
  const utteranceZh = new SpeechSynthesisUtterance(target.huntClueZh);
  utteranceZh.lang = 'zh-TW';
  utteranceZh.rate = 0.9;
  window.speechSynthesis.speak(utteranceZh);
}

function playNameVoice() {
  const target = GameState.targets[GameState.currentQuestionIndex];
  if (!target) return;
  
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  
  // 1. Read English
  const utteranceEn = new SpeechSynthesisUtterance(target.nameEn);
  utteranceEn.lang = 'en-US';
  utteranceEn.rate = 0.9;
  window.speechSynthesis.speak(utteranceEn);
  
  // 2. Read Chinese
  const utteranceZh = new SpeechSynthesisUtterance(target.nameZh);
  utteranceZh.lang = 'zh-TW';
  utteranceZh.rate = 0.9;
  window.speechSynthesis.speak(utteranceZh);
}

// ========================================
// BOOT
// ========================================
init();
