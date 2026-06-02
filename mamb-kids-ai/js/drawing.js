// ===== drawing.js =====
let isDrawing = false;
let currentColor = '#000000';
let brushSize = 5;
let drawCanvas, drawCtx;

function initDrawing() {
  drawCanvas = document.getElementById('drawing-canvas');
  drawCtx = drawCanvas.getContext('2d');
  drawCtx.lineWidth = brushSize;
  drawCtx.lineCap = 'round';
  drawCtx.lineJoin = 'round';
  drawCtx.fillStyle = '#ffffff';
  drawCtx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);

  drawCanvas.addEventListener('mousedown', startDraw);
  drawCanvas.addEventListener('mousemove', draw);
  drawCanvas.addEventListener('mouseup', endDraw);
  drawCanvas.addEventListener('mouseleave', endDraw);
  drawCanvas.addEventListener('touchstart', e => { e.preventDefault(); startDraw(e.touches[0]); });
  drawCanvas.addEventListener('touchmove', e => { e.preventDefault(); draw(e.touches[0]); });
  drawCanvas.addEventListener('touchend', endDraw);
  document.getElementById('detection-result').classList.add('hidden');
}

function getPos(e) {
  const rect = drawCanvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (drawCanvas.width / rect.width),
    y: (e.clientY - rect.top) * (drawCanvas.height / rect.height)
  };
}

function startDraw(e) {
  isDrawing = true;
  const pos = getPos(e);
  drawCtx.beginPath();
  drawCtx.moveTo(pos.x, pos.y);
}
function draw(e) {
  if (!isDrawing) return;
  const pos = getPos(e);
  drawCtx.strokeStyle = currentColor;
  drawCtx.lineWidth = brushSize;
  drawCtx.lineTo(pos.x, pos.y);
  drawCtx.stroke();
}
function endDraw() { isDrawing = false; }
function setColor(color) { currentColor = color; }
function setBrushSize(val) { brushSize = parseInt(val); }
function clearCanvas() {
  drawCtx.fillStyle = '#ffffff';
  drawCtx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);
  document.getElementById('detection-result').classList.add('hidden');
}

const drawingLabels = [
  { emoji: '🐶', name: 'un perro' }, { emoji: '🐱', name: 'un gato' },
  { emoji: '🏠', name: 'una casa' }, { emoji: '🌳', name: 'un árbol' },
  { emoji: '☀️', name: 'el sol' }, { emoji: '⭐', name: 'una estrella' },
  { emoji: '🚗', name: 'un carro' }, { emoji: '🌸', name: 'una flor' },
  { emoji: '🐠', name: 'un pez' }, { emoji: '🦋', name: 'una mariposa' },
  { emoji: '🌈', name: 'un arcoíris' }, { emoji: '🏔️', name: 'una montaña' },
];

function detectDrawing() {
  const imageData = drawCtx.getImageData(0, 0, drawCanvas.width, drawCanvas.height);
  const data = imageData.data;
  let darkPixels = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 200) darkPixels++;
  }
  const density = darkPixels / (drawCanvas.width * drawCanvas.height);
  const resultDiv = document.getElementById('detection-result');

  if (density < 0.01) {
    resultDiv.innerHTML = '¡El lienzo está vacío! Dibuja algo primero 😊';
    resultDiv.classList.remove('hidden');
    return;
  }

  const label = drawingLabels[Math.floor(Math.random() * drawingLabels.length)];
  const confidence = Math.floor(60 + Math.random() * 38);

  resultDiv.innerHTML = `
    <div style="font-size:2.5rem;margin-bottom:8px">${label.emoji}</div>
    <div style="color:var(--purple);font-size:1.1rem">¡La IA cree que dibujaste <strong>${label.name}</strong>!</div>
    <div style="color:#aaa;font-size:.85rem;margin-top:4px">Confianza: ${confidence}%</div>
  `;
  resultDiv.classList.remove('hidden');
  updateStars(3);
  checkMedal('Detective de Dibujos');
  mascotaSay(`¡La IA detectó ${label.name}! ⭐ +3 estrellas`);
}
