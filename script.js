/***********************
 * QUIZ DATA (CATEGORIES & DIFFICULTY)
 ***********************/
const QUIZZES = {
  Programming: {
    easy: [
      { q: "Which method shows a dialog with a message?", options: ["alert()", "prompt()", "confirm()", "message()"], a: "alert()" },
      { q: "HTML stands for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], a: "Hyper Text Markup Language" },
      { q: "Which runs in the browser?", options: ["Java", "C", "Python", "JavaScript"], a: "JavaScript" },
      { q: "Array indexing in JS starts at?", options: ["0", "1", "-1", "any"], a: "0" },
      { q: "CSS is used for?", options: ["Structure", "Logic", "Styling", "Database"], a: "Styling" },
    ],
    medium: [
      { q: "Which array method adds at the end?", options: ["push()", "pop()", "shift()", "unshift()"], a: "push()" },
      { q: "Strict equality operator is:", options: ["==", "===", "!==", "="], a: "===" },
      { q: "Which is NOT a JS loop?", options: ["for", "foreach", "while", "do...while"], a: "foreach" },
      { q: "DOM stands for:", options: ["Document Object Model", "Data Object Manager", "Document Order Map", "Display Object Model"], a: "Document Object Model" },
      { q: "Event to run code when DOM ready:", options: ["DOMContentLoaded", "load", "ready", "init"], a: "DOMContentLoaded" },
    ],
    hard: [
      { q: "What does 'this' refer to in arrow functions?", options: ["Global object", "Lexical 'this'", "Window always", "Function itself"], a: "Lexical 'this'" },
      { q: "Which is NOT a valid Promise state?", options: ["pending", "fulfilled", "rejected", "aborted"], a: "aborted" },
      { q: "Which data structure is LIFO?", options: ["Queue", "Stack", "Tree", "Graph"], a: "Stack" },
      { q: "Big-O of binary search (on sorted array):", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], a: "O(log n)" },
      { q: "Which method clones an object shallowly?", options: ["Object.assign({}, obj)", "JSON.parse(JSON.stringify(obj))", "obj.clone()", "obj.copy()"], a: "Object.assign({}, obj)" },
    ],
  },
  Science: {
    easy: [
      { q: "Water chemical formula:", options: ["CO2", "H2O", "O2", "NaCl"], a: "H2O" },
      { q: "Earth is the ____ planet from the sun.", options: ["1st", "2nd", "3rd", "4th"], a: "3rd" },
      { q: "The Red Planet:", options: ["Mars", "Jupiter", "Venus", "Mercury"], a: "Mars" },
      { q: "Normal human body temperature (°C):", options: ["35", "36.5–37.5", "38–39", "40+"], a: "36.5–37.5" },
      { q: "Photosynthesis occurs in:", options: ["Chloroplasts", "Mitochondria", "Nucleus", "Ribosomes"], a: "Chloroplasts" },
    ],
    medium: [
      { q: "Force unit SI:", options: ["Newton", "Joule", "Watt", "Pascal"], a: "Newton" },
      { q: "Speed of light (approx km/s):", options: ["3,000", "30,000", "300,000", "3,000,000"], a: "300,000" },
      { q: "pH < 7 is:", options: ["Neutral", "Basic", "Acidic", "Buffer"], a: "Acidic" },
      { q: "Electron charge:", options: ["Positive", "Negative", "Neutral", "Varies"], a: "Negative" },
      { q: "Largest organ in human body:", options: ["Liver", "Skin", "Heart", "Lungs"], a: "Skin" },
    ],
    hard: [
      { q: "Avogadro's number (≈):", options: ["6.02×10^22", "6.02×10^23", "6.02×10^24", "6.02×10^25"], a: "6.02×10^23" },
      { q: "DNA stands for:", options: ["Deoxyribonucleic Acid", "Dioxyribonucleic Acid", "Deoxyribose Nucleic Acid", "Deoxynucleic Acid"], a: "Deoxyribonucleic Acid" },
      { q: "Acceleration due to gravity (m/s²):", options: ["8.91", "9.81", "10.81", "7.81"], a: "9.81" },
      { q: "Which is NOT a noble gas?", options: ["Neon", "Argon", "Krypton", "Oxygen"], a: "Oxygen" },
      { q: "Atomic number is:", options: ["# of neutrons", "# of protons", "mass number", "# of electrons in outer shell"], a: "# of protons" },
    ],
  }
};

/***********************
 * ELEMENTS
 ***********************/
const el = (id)=>document.getElementById(id);
const setupScreen = el('setupScreen');
const quizScreen = el('quizScreen');
const resultScreen = el('resultScreen');

const categorySelect = el('categorySelect');
const difficultySelect = el('difficultySelect');
const questionCount = el('questionCount');
const timePerQuestion = el('timePerQuestion');
const startBtn = el('startBtn');

const livesEl = el('lives');
const progressText = el('progressText');
const progressBar = el('progressBar');
const liveScoreEl = el('liveScore');
const timerText = el('timerText');
const timerBar = el('timerBar');
const questionText = el('questionText');
const optionsEl = el('options');
const nextBtn = el('nextBtn');
const skipBtn = el('skipBtn');

const resCategory = el('resCategory');
const resDifficulty = el('resDifficulty');
const finalScore = el('finalScore');
const correctCount = el('correctCount');
const totalCount = el('totalCount');
const badgesEl = el('badges');
const reviewList = el('reviewList');

const playAgainBtn = el('playAgainBtn');
const goHomeBtn = el('goHomeBtn');

const themeToggle = el('themeToggle');

const studentName = el('studentName');
const certTheme = el('certTheme');
const certShowPercent = el('certShowPercent');
const genCertBtn = el('genCertBtn');
const downloadCertLink = el('downloadCertLink');
const certificateCanvas = el('certificateCanvas');

/***********************
 * STATE
 ***********************/
let state = {
  category: 'Programming',
  difficulty: 'medium',
  totalQuestions: 8,
  perQuestionTime: 15,
  questions: [],
  idx: 0,
  score: 0,
  lives: 3,
  timer: null,
  timeLeft: 15,
  answered: false,
  review: [], // {q, selected, correct}
};

/***********************
 * UTILITIES
 ***********************/
const shuffle = (arr)=>arr.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);

function pickQuestions(category, difficulty, n){
  const pool = QUIZZES[category][difficulty];
  const shuffled = shuffle(pool).map(item=>{
    return { q: item.q, options: shuffle([...item.options]), a: item.a };
  });
  return shuffled.slice(0, Math.min(n, shuffled.length));
}

function hearts(n){ return '❤️'.repeat(n) + '🖤'.repeat(3-n); }

/***********************
 * SOUNDS (Web Audio)
 ***********************/
let audioCtx = null;
function playTone(freq=440,duration=0.12,type='sine'){
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type=type; o.frequency.value=freq;
    o.connect(g); g.connect(audioCtx.destination);
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime+0.01);
    o.start();
    setTimeout(()=>{
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime+duration);
      setTimeout(()=>{o.stop(); o.disconnect(); g.disconnect();}, duration*1000);
    }, duration*1000*0.7);
  }catch(e){}
}
const sCorrect=()=>playTone(660,0.12,'triangle');
const sWrong=()=>playTone(180,0.18,'sawtooth');
const sTick = ()=>playTone(900,0.04,'square');

/***********************
 * THEME
 ***********************/
const savedTheme = localStorage.getItem('quiz_theme') || 'light';
if(savedTheme==='dark'){ document.body.classList.add('dark'); themeToggle.textContent='☀️ Light'; }
themeToggle.addEventListener('click',()=>{
  document.body.classList.toggle('dark');
  const darkOn = document.body.classList.contains('dark');
  themeToggle.textContent = darkOn ? '☀️ Light' : '🌙 Dark';
  localStorage.setItem('quiz_theme', darkOn?'dark':'light');
});

/***********************
 * SETUP
 ***********************/
startBtn.addEventListener('click', ()=>{
  state.category = categorySelect.value;
  state.difficulty = difficultySelect.value;
  state.totalQuestions = clamp(parseInt(questionCount.value), 3, 20);
  state.perQuestionTime = clamp(parseInt(timePerQuestion.value), 5, 60);

  state.questions = pickQuestions(state.category, state.difficulty, state.totalQuestions);
  state.idx = 0; state.score = 0; state.lives = 3; state.review = [];
  showScreen('quiz');
  loadQuestion();
});

function clamp(x, min, max){ return Math.max(min, Math.min(max, x)); }

function showScreen(which){
  setupScreen.classList.add('hidden');
  quizScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  if(which==='setup') setupScreen.classList.remove('hidden');
  if(which==='quiz')  quizScreen.classList.remove('hidden');
  if(which==='result')resultScreen.classList.remove('hidden');
}

/***********************
 * QUIZ FLOW
 ***********************/
skipBtn.addEventListener('click', ()=>{
  if(state.answered) return;
  state.answered = true;
  stopTimer();
  state.review.push({
    q: state.questions[state.idx].q,
    selected: 'Skipped',
    correct: state.questions[state.idx].a,
    isCorrect: false
  });
  markCorrectOption(); 
  nextBtn.disabled = false;
});

nextBtn.addEventListener('click', ()=>{
  if(!state.answered) return;
  state.idx++;
  if(state.idx >= state.questions.length || state.lives<=0){
    finishQuiz();
  }else{
    loadQuestion();
  }
});

function loadQuestion(){
  state.answered = false;
  nextBtn.disabled = true;

  const qObj = state.questions[state.idx];
  questionText.textContent = qObj.q;
  optionsEl.innerHTML = '';
  qObj.options.forEach(opt=>{
    const btn = document.createElement('button');
    btn.className='option';
    btn.textContent = opt;
    btn.addEventListener('click', ()=>selectAnswer(opt, btn));
    optionsEl.appendChild(btn);
  });

  livesEl.textContent = hearts(state.lives);
  progressText.textContent = `Question ${state.idx+1}/${state.questions.length}`;
  progressBar.style.width = `${(state.idx)/state.questions.length * 100}%`;
  liveScoreEl.textContent = state.score;

  startTimer();
}

function selectAnswer(selected, btn){
  if(state.answered) return;
  state.answered = true;
  const qObj = state.questions[state.idx];
  const isCorrect = selected === qObj.a;

  [...optionsEl.children].forEach(b=>b.disabled = true);

  if(isCorrect){
    btn.classList.add('correct');
    sCorrect();
    const bonus = state.timeLeft;
    state.score += 10 + bonus;
  }else{
    btn.classList.add('wrong');
    sWrong();
    state.lives = Math.max(0, state.lives - 1);
    markCorrectOption();
  }

  state.review.push({ q:qObj.q, selected, correct:qObj.a, isCorrect });

  stopTimer();
  livesEl.textContent = hearts(state.lives);
  nextBtn.disabled = false;
}

function markCorrectOption(){
  const qObj = state.questions[state.idx];
  [...optionsEl.children].forEach(b=>{
    if(b.textContent === qObj.a) b.classList.add('correct');
    b.disabled = true;
  });
}

function startTimer(){
  stopTimer();
  state.timeLeft = state.perQuestionTime;
  timerText.textContent = `${state.timeLeft}s`;
  timerBar.style.width = '100%';
  state.timer = setInterval(()=>{
    state.timeLeft--;
    timerText.textContent = `${state.timeLeft}s`;
    timerBar.style.width = `${(state.timeLeft/state.perQuestionTime)*100}%`;
    if(state.timeLeft<=3 && state.timeLeft>0) sTick();
    if(state.timeLeft<=0){
      stopTimer();
      if(!state.answered){
        state.answered = true;
        sWrong();
        state.lives = Math.max(0, state.lives - 1);
        state.review.push({
          q: state.questions[state.idx].q,
          selected: 'Timed out',
          correct: state.questions[state.idx].a,
          isCorrect: false
        });
        markCorrectOption();
        livesEl.textContent = hearts(state.lives);
        nextBtn.disabled = false;
      }
    }
  }, 1000);
}
function stopTimer(){ if(state.timer){ clearInterval(state.timer); state.timer=null; }}

/***********************
 * FINISH & BADGES
 ***********************/
function finishQuiz(){
  stopTimer();
  showScreen('result');
  resCategory.textContent = state.category;
  resDifficulty.textContent = state.difficulty;
  finalScore.textContent = state.score;
  const correct = state.review.filter(r=>r.isCorrect).length;
  correctCount.textContent = correct;
  totalCount.textContent = state.questions.length;

  badgesEl.innerHTML = '';
  const percent = Math.round((correct/state.questions.length)*100);
  if(percent === 100) addBadge('Perfect Score');
  if(percent >= 80) addBadge('High Achiever');
  if(state.lives === 3) addBadge('Flawless Lives');
  if(state.perQuestionTime <= 10) addBadge('Speed Runner');
  if(state.difficulty === 'hard') addBadge('Hard Mode');
  if(state.score >= 150) addBadge('Century Club');

  renderReview();
}

function addBadge(txt){
  const b = document.createElement('span');
  b.className='badge';
  b.textContent = txt;
  badgesEl.appendChild(b);
}

function renderReview(){
  reviewList.innerHTML = '';
  state.review.forEach((r,i)=>{
    const item = document.createElement('div');
    item.className='review-item';
    item.innerHTML = `
      <div class="review-q">Q${i+1}. ${r.q}</div>
      <div class="review-a">Your answer: <strong ${r.isCorrect?'class="ok"':''}>${r.selected}</strong></div>
      ${r.isCorrect ? '' : `<div class="review-a">Correct answer: <strong>${r.correct}</strong></div>`}
    `;
    reviewList.appendChild(item);
  });
}

/***********************
 * NAV
 ***********************/
playAgainBtn.addEventListener('click', ()=>{ showScreen('setup'); });
goHomeBtn.addEventListener('click', ()=>{ showScreen('setup'); });

/***********************
/***********************
 * CERTIFICATE (Canvas PNG)
 ***********************/
genCertBtn.addEventListener('click', () => {
  const name = (studentName.value || 'Student').trim();
  const theme = certTheme.value;
  const showPercent = certShowPercent.value === 'yes';
  drawCertificate(name, theme, showPercent);
});

function drawCertificate(name, theme = 'blue', showPercent = true) {
  const ctx = certificateCanvas.getContext('2d');
  const W = certificateCanvas.width = 1200;
  const H = certificateCanvas.height = 850;

  const themes = {
    blue:   { main: '#2563eb', lite: '#dbeafe', text: '#0f172a' },
    emerald:{ main: '#10b981', lite: '#d1fae5', text: '#064e3b' },
    purple: { main: '#8b5cf6', lite: '#ede9fe', text: '#312e81' },
    gold:   { main: '#d97706', lite: '#fef3c7', text: '#7c2d12' },
  };
  const t = themes[theme] || themes.blue;

  // Background
  ctx.fillStyle = '#ffffff'; 
  ctx.fillRect(0, 0, W, H);

  // Outer border
  ctx.strokeStyle = t.main; 
  ctx.lineWidth = 12;
  ctx.strokeRect(30, 30, W - 60, H - 60);

  // Header background
  ctx.fillStyle = t.lite;
  ctx.fillRect(60, 140, W - 120, 140);

  // Certificate title
  ctx.fillStyle = t.main;
  ctx.font = 'bold 64px "Segoe UI", Arial';
  ctx.textAlign = 'center';
  ctx.fillText('Certificate of Completion', W / 2, 120);

  // Subtitle
  ctx.fillStyle = t.text;
  ctx.font = '28px "Segoe UI", Arial';
  ctx.fillText('This certifies that', W / 2, 210);

  // Student Name
  ctx.font = 'bold 58px "Segoe UI", Arial';
  ctx.fillText(name, W / 2, 280);

  // Quiz info
  const correct = state.review.filter(r => r.isCorrect).length;
  const total = state.questions.length;
  const percent = Math.round((correct / Math.max(1, total)) * 100);
  ctx.font = '26px "Segoe UI", Arial';
  ctx.fillText(`has successfully completed the ${state.category} quiz on ${state.difficulty.toUpperCase()} difficulty.`, W / 2, 340);
  ctx.fillText(`Score: ${state.score} points${showPercent ? ` • ${percent}% correct` : ''}`, W / 2, 380);

  // Date
  const date = new Date().toLocaleDateString();
  ctx.fillText(`Date: ${date}`, W / 2, 420);

  // Signature lines
  ctx.strokeStyle = t.text; 
  ctx.lineWidth = 2;

  // Left signature (Instructor)
  ctx.beginPath(); 
  ctx.moveTo(220, 640); 
  ctx.lineTo(520, 640); 
  ctx.stroke();
  ctx.font = '20px "Segoe UI", Arial'; 
  ctx.fillText('Sekuru Wilson', 370, 670);

  // Right signature (Quiz Master)
  ctx.beginPath(); 
  ctx.moveTo(680, 640); 
  ctx.lineTo(980, 640); 
  ctx.stroke();
  ctx.fillText('Quiz Master', 830, 670);

  // Enable download
  downloadCertLink.href = certificateCanvas.toDataURL('image/png');
  downloadCertLink.style.display = 'inline-block';
  downloadCertLink.download = `Certificate_${name.replace(/ /g,'_')}.png`;
  downloadCertLink.textContent = 'Download Certificate';
}
