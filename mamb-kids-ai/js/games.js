// ===== games.js =====

const triviaData = [
  { art: '🎨', question: '¿Quién pintó la Mona Lisa?', options: ['Van Gogh', 'Leonardo da Vinci', 'Picasso', 'Dalí'], answer: 1 },
  { art: '⭐', question: '¿Cómo se llama la famosa pintura de estrellas de Van Gogh?', options: ['La Noche Estrellada', 'El Cielo Azul', 'Las Estrellas', 'Noche de Luna'], answer: 0 },
  { art: '⏰', question: '¿Quién pintó los relojes derretidos?', options: ['Monet', 'Picasso', 'Salvador Dalí', 'Miró'], answer: 2 },
  { art: '💃', question: '¿De qué país era el pintor Diego Rivera?', options: ['España', 'Colombia', 'México', 'Argentina'], answer: 2 },
  { art: '🌻', question: '¿Qué flor pintó Van Gogh en su famosa serie?', options: ['Rosas', 'Girasoles', 'Tulipanes', 'Margaritas'], answer: 1 },
  { art: '🎭', question: '¿Qué famoso carnaval se celebra en Barranquilla?', options: ['Carnaval de Venecia', 'Carnaval de Barranquilla', 'Carnaval de Río', 'Carnaval de Bogotá'], answer: 1 },
  { art: '🖌️', question: '¿Qué son los colores primarios?', options: ['Verde, naranja, morado', 'Rojo, azul y amarillo', 'Negro, blanco y gris', 'Rosa, celeste y crema'], answer: 1 },
];

let triviaIndex = 0, triviaScore = 0;
let memoriaCards = [], memoriaFlipped = [], memoriaMatched = 0, memoriaLock = false;
let mixR = 255, mixG = 255, mixB = 255;
let ahorcadoWord = '', ahorcadoGuessed = [], ahorcadoLives = 6;
let puzzlePieces = [], puzzleSelected = null;

function playGame(type) {
  const container = document.getElementById('game-container');
  container.classList.remove('hidden');
  container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (type === 'adivina' || type === 'trivia') startTrivia(container);
  if (type === 'memoria') startMemoria(container);
  if (type === 'colores') startColorMixer(container);
  if (type === 'ahorcado') startAhorcado(container);
  if (type === 'puzzle') startPuzzle(container);
}

// ===== TRIVIA =====
function startTrivia(container) {
  triviaIndex = 0; triviaScore = 0;
  renderTrivia(container);
}
function renderTrivia(container) {
  if (triviaIndex >= triviaData.length) {
    container.innerHTML = `
      <div class="game-question">¡Terminaste! 🎉</div>
      <div class="game-art">🏆</div>
      <div class="game-score">Puntaje: ${triviaScore}/${triviaData.length}</div>
      <button class="action-btn pink" style="margin:16px auto;display:block" onclick="startTrivia(document.getElementById('game-container'))">¡Jugar de nuevo!</button>
    `;
    updateStars(triviaScore * 2);
    checkMedal('Experto en Arte');
    return;
  }
  const q = triviaData[triviaIndex];
  container.innerHTML = `
    <div class="game-question">${q.question}</div>
    <div class="game-art">${q.art}</div>
    <div class="game-options">${q.options.map((o,i) => `<button class="game-opt" onclick="answerTrivia(${i})">${o}</button>`).join('')}</div>
    <div class="game-score">Pregunta ${triviaIndex+1}/${triviaData.length} · Puntos: ${triviaScore}</div>
  `;
}
function answerTrivia(idx) {
  const q = triviaData[triviaIndex];
  document.querySelectorAll('.game-opt').forEach((b,i) => {
    if (i === q.answer) b.classList.add('correct');
    else if (i === idx) b.classList.add('wrong');
    b.disabled = true;
  });
  if (idx === q.answer) { triviaScore++; mascotaSay('¡Correcto! 🌟'); }
  else mascotaSay('¡Casi! Era: ' + q.options[q.answer]);
  setTimeout(() => { triviaIndex++; renderTrivia(document.getElementById('game-container')); }, 1400);
}

// ===== MEMORIA con imagen memoria1.png =====
// Las cartas usan memoria1.png como reverso y emojis como frente
const memoriaEmojis = ['🎨','🖌️','🏛️','🌟','🎭','🖼️','🌈','🎬'];

function startMemoria(container) {
  memoriaMatched = 0; memoriaFlipped = []; memoriaLock = false;
  memoriaCards = [...memoriaEmojis, ...memoriaEmojis].sort(() => Math.random() - 0.5);
  container.innerHTML = `
    <div class="game-question">¡Encuentra los pares artísticos! 🧠</div>
    <div class="game-score" id="mem-score">Pares: 0/${memoriaEmojis.length}</div>
    <div class="memoria-grid" id="memoria-grid">
      ${memoriaCards.map((e,i) => `
        <div class="mem-card" id="mcard-${i}" data-idx="${i}" onclick="flipCard(${i})">
          <img src="assets/images/memoria1.png" alt="carta" class="card-back" onerror="this.style.display='none';this.parentElement.style.background='#7B5EA7'" />
          <span class="card-front" style="display:none">${e}</span>
        </div>`).join('')}
    </div>
    <div style="text-align:center;margin-top:10px">
      <button class="action-btn orange" style="font-size:.85rem;padding:10px 20px" onclick="startMemoria(document.getElementById('game-container'))">🔄 Reiniciar</button>
    </div>
  `;
}

function flipCard(idx) {
  if (memoriaLock) return;
  const card = document.getElementById(`mcard-${idx}`);
  if (!card || card.classList.contains('flipped') || card.classList.contains('matched')) return;
  card.classList.add('flipped');
  card.querySelector('.card-back').style.display = 'none';
  card.querySelector('.card-front').style.display = 'flex';
  card.querySelector('.card-front').style.alignItems = 'center';
  card.querySelector('.card-front').style.justifyContent = 'center';
  card.querySelector('.card-front').style.fontSize = '1.8rem';
  card.style.background = 'white';
  memoriaFlipped.push(idx);
  if (memoriaFlipped.length === 2) {
    memoriaLock = true;
    const [a, b] = memoriaFlipped;
    if (memoriaCards[a] === memoriaCards[b]) {
      document.getElementById(`mcard-${a}`).classList.add('matched');
      document.getElementById(`mcard-${b}`).classList.add('matched');
      memoriaMatched++;
      document.getElementById('mem-score').textContent = `Pares: ${memoriaMatched}/${memoriaEmojis.length}`;
      memoriaFlipped = []; memoriaLock = false;
      updateStars(2);
      if (memoriaMatched === memoriaEmojis.length) {
        setTimeout(() => { mascotaSay('¡Encontraste todos los pares! 🏆'); updateStars(10); checkMedal('Memoria Artística'); }, 300);
      }
    } else {
      setTimeout(() => {
        [a,b].forEach(i => {
          const c = document.getElementById(`mcard-${i}`);
          c.classList.remove('flipped');
          c.querySelector('.card-back').style.display = 'block';
          c.querySelector('.card-front').style.display = 'none';
          c.style.background = '#7B5EA7';
        });
        memoriaFlipped = []; memoriaLock = false;
      }, 900);
    }
  }
}

// ===== COLOR MIXER =====
const colorMixes = [
  { name: 'Rojo', hex: '#FF4444', r:255,g:0,b:0 },
  { name: 'Azul', hex: '#4444FF', r:0,g:0,b:255 },
  { name: 'Amarillo', hex: '#FFEE00', r:255,g:238,b:0 },
  { name: 'Blanco', hex: '#FFFFFF', r:255,g:255,b:255 },
  { name: 'Negro', hex: '#222222', r:34,g:34,b:34 },
  { name: 'Verde', hex: '#22CC44', r:34,g:204,b:68 },
];

function startColorMixer(container) {
  mixR=255; mixG=255; mixB=255;
  container.innerHTML = `
    <div class="game-question">🌈 ¡Mezcla Colores!</div>
    <div class="color-mixer">
      <p style="color:#888;font-size:.9rem;margin-bottom:0">Toca los colores para mezclarlos</p>
      <div class="color-display" id="color-display" style="background:#ffffff"></div>
      <div id="color-name" style="font-weight:800;color:var(--purple);margin-bottom:10px;font-size:1.1rem">⬜ Blanco</div>
      <div class="color-btns">
        ${colorMixes.map((c,i)=>`<button class="color-mix-btn" style="background:${c.hex}" onclick="mixColor(${i})" title="${c.name}"></button>`).join('')}
      </div>
      <button class="action-btn pink" style="margin-top:8px" onclick="resetMix()">🗑️ Limpiar</button>
    </div>
  `;
}
function mixColor(idx) {
  const c = colorMixes[idx];
  mixR = Math.round((mixR+c.r)/2);
  mixG = Math.round((mixG+c.g)/2);
  mixB = Math.round((mixB+c.b)/2);
  const hex = rgbToHex(mixR,mixG,mixB);
  document.getElementById('color-display').style.background = hex;
  document.getElementById('color-name').textContent = describeColor(mixR,mixG,mixB);
  updateStars(1);
}
function resetMix() { mixR=255;mixG=255;mixB=255; document.getElementById('color-display').style.background='#fff'; document.getElementById('color-name').textContent='⬜ Blanco'; }
function rgbToHex(r,g,b) { return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join(''); }
function describeColor(r,g,b) {
  if (r>180&&g<80&&b<80) return '🔴 Rojo';
  if (r<80&&g<80&&b>180) return '🔵 Azul';
  if (r>200&&g>180&&b<80) return '🟡 Amarillo';
  if (r>150&&g<80&&b>150) return '🟣 Morado';
  if (r<80&&g>150&&b<80) return '🟢 Verde';
  if (r>200&&g>100&&b<50) return '🟠 Naranja';
  if (r>200&&g>200&&b>200) return '⬜ Blanco/Claro';
  if (r<80&&g<80&&b<80) return '⬛ Oscuro';
  return '🎨 Color mezclado';
}

// ===== AHORCADO ARTÍSTICO =====
const ahorcadoWords = [
  { word: 'PICASSO', hint: 'Famoso pintor español del cubismo 🎨' },
  { word: 'PINCEL', hint: 'Herramienta para pintar 🖌️' },
  { word: 'MUSEO', hint: 'Lugar donde se exhibe arte 🏛️' },
  { word: 'LIENZO', hint: 'Tela donde se pinta 🖼️' },
  { word: 'ACUARELA', hint: 'Pintura con agua y colores 💧' },
  { word: 'ESCULTURA', hint: 'Arte en tres dimensiones 🗿' },
  { word: 'CARNAVAL', hint: 'Fiesta típica de Barranquilla 🎭' },
  { word: 'ABSTRACTO', hint: 'Estilo de arte moderno sin formas reales ✨' },
];

function startAhorcado(container) {
  const chosen = ahorcadoWords[Math.floor(Math.random()*ahorcadoWords.length)];
  ahorcadoWord = chosen.word;
  ahorcadoGuessed = [];
  ahorcadoLives = 6;
  renderAhorcado(container, chosen.hint);
}

function renderAhorcado(container, hint) {
  const heartsLeft = '❤️'.repeat(ahorcadoLives) + '🖤'.repeat(6-ahorcadoLives);
  const wordDisplay = ahorcadoWord.split('').map(l => ahorcadoGuessed.includes(l) ? l : '_').join(' ');
  const won = ahorcadoWord.split('').every(l => ahorcadoGuessed.includes(l));
  const lost = ahorcadoLives <= 0;
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  container.innerHTML = `
    <div class="game-question">🔡 Adivina el Artista / Término</div>
    <div class="ahorcado-hint">${hint || ''}</div>
    <div class="ahorcado-lives">${heartsLeft}</div>
    <div class="ahorcado-word">${wordDisplay.split(' ').map(l=>`<div class="ahorcado-letter">${l==='_'?'':l}</div>`).join('')}</div>
    ${won ? `<div style="text-align:center;font-size:1.3rem;color:var(--green);font-weight:800">🎉 ¡Ganaste! Era: <strong>${ahorcadoWord}</strong></div><button class="action-btn pink" style="margin:12px auto;display:block" onclick="startAhorcado(document.getElementById('game-container'))">¡Otro!</button>` : ''}
    ${lost ? `<div style="text-align:center;font-size:1.1rem;color:var(--red);font-weight:800">😢 Era: <strong>${ahorcadoWord}</strong></div><button class="action-btn pink" style="margin:12px auto;display:block" onclick="startAhorcado(document.getElementById('game-container'))">¡Intentar de nuevo!</button>` : ''}
    ${!won && !lost ? `<div class="ahorcado-keyboard">${alphabet.split('').map(l=>`<button class="key-btn" onclick="guessLetter('${l}',this)" ${ahorcadoGuessed.includes(l)?'disabled':''} style="${ahorcadoGuessed.includes(l)?'opacity:.3':''}">${l}</button>`).join('')}</div>` : ''}
  `;
}

function guessLetter(letter, btn) {
  if (ahorcadoGuessed.includes(letter)) return;
  ahorcadoGuessed.push(letter);
  btn.disabled = true;
  if (!ahorcadoWord.includes(letter)) {
    ahorcadoLives--;
    mascotaSay('¡Esa no está! 😬 Te quedan ' + ahorcadoLives + ' intentos');
  } else {
    mascotaSay('¡Muy bien! La letra ' + letter + ' está en la palabra 🌟');
    updateStars(1);
  }
  // re-render manteniendo el hint
  const hint = document.querySelector('.ahorcado-hint')?.textContent || '';
  renderAhorcado(document.getElementById('game-container'), hint);
  if (ahorcadoWord.split('').every(l => ahorcadoGuessed.includes(l))) {
    updateStars(8); checkMedal('Detective de Dibujos');
  }
}

// ===== PUZZLE DE EMOJIS =====
const puzzleEmojis = [
  ['🎨','🖌️','🖼️','🎭'],
  ['🌟','🏛️','✨','🌈'],
  ['🎬','💎','🌻','⭐'],
  ['🎪','🎠','🎡','🎢'],
];

function startPuzzle(container) {
  puzzleSelected = null;
  const row = puzzleEmojis[Math.floor(Math.random()*puzzleEmojis.length)];
  // Mezclar
  const shuffled = [...row].sort(() => Math.random() - 0.5);
  const correct = [...row];

  container.innerHTML = `
    <div class="game-question">🧩 ¡Ordena el Arte!</div>
    <p style="text-align:center;color:#888;font-size:.85rem;margin-bottom:12px">Toca dos piezas para intercambiarlas. Orden correcto: ${correct.join(' ')}</p>
    <div class="puzzle-grid" id="puzzle-grid" style="grid-template-columns:repeat(4,72px);gap:6px;margin:0 auto 16px;width:fit-content">
      ${shuffled.map((e,i)=>`<div class="puzzle-piece" id="pp-${i}" data-idx="${i}" onclick="selectPuzzle(${i},'${e}')">${e}</div>`).join('')}
    </div>
    <div id="puzzle-msg" style="text-align:center;font-weight:800;color:var(--purple);min-height:28px"></div>
    <button class="action-btn orange" style="margin:12px auto;display:block;font-size:.85rem;padding:10px 20px" onclick="checkPuzzle(${JSON.stringify(correct).replace(/"/g,"'")})">✅ ¡Verificar!</button>
    <button class="action-btn pink" style="margin:4px auto;display:block;font-size:.85rem;padding:10px 20px" onclick="startPuzzle(document.getElementById('game-container'))">🔄 Nuevo Puzzle</button>
  `;
  // Guardar estado
  container._puzzleOrder = [...shuffled];
  container._puzzleCorrect = [...correct];
}

function selectPuzzle(idx, emoji) {
  const piece = document.getElementById(`pp-${idx}`);
  const container = document.getElementById('game-container');
  if (puzzleSelected === null) {
    puzzleSelected = idx;
    piece.classList.add('selected');
  } else if (puzzleSelected === idx) {
    puzzleSelected = null;
    piece.classList.remove('selected');
  } else {
    // Swap
    const a = puzzleSelected, b = idx;
    const pa = document.getElementById(`pp-${a}`);
    const pb = document.getElementById(`pp-${b}`);
    const tmp = pa.textContent;
    pa.textContent = pb.textContent;
    pb.textContent = tmp;
    pa.classList.remove('selected');
    puzzleSelected = null;
    // Update internal order
    if (container._puzzleOrder) {
      const t = container._puzzleOrder[a];
      container._puzzleOrder[a] = container._puzzleOrder[b];
      container._puzzleOrder[b] = t;
    }
    updateStars(1);
  }
}

function checkPuzzle(correctArr) {
  const container = document.getElementById('game-container');
  const current = container._puzzleOrder || [];
  const correct = container._puzzleCorrect || correctArr;
  const isCorrect = current.every((v,i) => v === correct[i]);
  const msg = document.getElementById('puzzle-msg');
  if (isCorrect) {
    msg.innerHTML = '🎉 ¡Perfecto! ¡Lo ordenaste correctamente!';
    msg.style.color = 'var(--green)';
    updateStars(10); checkMedal('Pincel Mágico');
    mascotaSay('¡Resolviste el puzzle! ¡Eres increíble! 🧩🌟');
  } else {
    msg.innerHTML = '😊 ¡Casi! Sigue intentando...';
    msg.style.color = 'var(--orange)';
  }
}
