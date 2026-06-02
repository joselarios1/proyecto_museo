// ===== camera.js - Con Teachable Machine Integration =====
let stream = null;
let capturedImageData = null;
let tmModel = null;
let tmModelURL = localStorage.getItem('mamb_tm_url') || '';

async function initCamera() {
  const video = document.getElementById('video-cam');
  const preview = document.getElementById('photo-preview');
  preview.classList.add('hidden');
  video.classList.remove('hidden');
  document.getElementById('snap-btn').classList.remove('hidden');
  document.getElementById('transform-btn').classList.add('hidden');
  document.getElementById('save-btn').classList.add('hidden');
  document.getElementById('retry-btn').classList.add('hidden');
  document.getElementById('ai-result').classList.add('hidden');
  document.getElementById('tm-result-banner').classList.add('hidden');

  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
    video.srcObject = stream;
  } catch (e) {
    alert('No se pudo acceder a la cámara. Asegúrate de dar permiso en tu navegador.');
  }

  // Cargar modelo Teachable Machine si hay URL guardada
  if (tmModelURL && window.tmImage) {
    loadTMModel(tmModelURL);
  }
}

function stopCamera() {
  if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
}

async function loadTMModel(url) {
  try {
    const modelURL = url.endsWith('/') ? url : url + '/';
    tmModel = await window.tmImage.load(modelURL + 'model.json', modelURL + 'metadata.json');
    document.getElementById('tm-status').innerHTML = '<span style="color:var(--green)">✅ ¡Modelo cargado exitosamente!</span>';
  } catch (e) {
    tmModel = null;
    document.getElementById('tm-status').innerHTML = '<span style="color:var(--red)">❌ No se pudo cargar. Verifica la URL.</span>';
  }
}

function showTMGuide() {
  document.getElementById('tm-guide').classList.remove('hidden');
  if (tmModelURL) document.getElementById('tm-url-input').value = tmModelURL;
}

function hideTMGuide() {
  document.getElementById('tm-guide').classList.add('hidden');
}

function saveTMUrl() {
  const url = document.getElementById('tm-url-input').value.trim();
  if (!url) { document.getElementById('tm-status').innerHTML = '<span style="color:var(--red)">❌ Ingresa una URL válida</span>'; return; }
  tmModelURL = url;
  localStorage.setItem('mamb_tm_url', url);
  document.getElementById('tm-status').innerHTML = '<span style="color:var(--orange)">⏳ Cargando modelo...</span>';
  loadTMModel(url);
}

function takePicture() {
  const video = document.getElementById('video-cam');
  const canvas = document.getElementById('canvas-cam');
  canvas.width = video.videoWidth || 640;
  canvas.height = video.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0);
  capturedImageData = canvas.toDataURL('image/jpeg');

  document.getElementById('preview-img').src = capturedImageData;
  video.classList.add('hidden');
  document.getElementById('photo-preview').classList.remove('hidden');
  document.getElementById('snap-btn').classList.add('hidden');
  document.getElementById('transform-btn').classList.remove('hidden');
  document.getElementById('retry-btn').classList.remove('hidden');
  stopCamera();

  // Clasificar con Teachable Machine si está disponible
  if (tmModel) {
    classifyWithTM();
  } else {
    mascotaSay('¡Foto tomada! Elige un estilo y toca ¡Transformar! 🪄');
  }
}

async function classifyWithTM() {
  const overlay = document.getElementById('tm-overlay');
  overlay.classList.remove('hidden');

  const img = document.getElementById('preview-img');
  try {
    const predictions = await tmModel.predict(img);
    overlay.classList.add('hidden');
    showTMResults(predictions);
  } catch (e) {
    overlay.classList.add('hidden');
    mascotaSay('¡Foto tomada! Elige un estilo y transforma 🪄');
  }
}

function showTMResults(predictions) {
  // Dibujar barras en overlay (ya quitado), mostrar en banner
  const top = predictions.reduce((a, b) => a.probability > b.probability ? a : b);
  const confidence = Math.round(top.probability * 100);

  const banner = document.getElementById('tm-result-banner');
  banner.innerHTML = `🤖 La IA detectó: <strong>${top.className}</strong> con ${confidence}% de confianza ✨`;
  banner.classList.remove('hidden');

  // Sugerir estilo automático según predicción
  const styleMap = {
    'persona': 'picasso', 'cara': 'picasso', 'face': 'picasso',
    'flor': 'watercolor', 'flower': 'watercolor', 'naturaleza': 'watercolor', 'nature': 'watercolor',
    'ciudad': 'modern', 'city': 'modern', 'building': 'modern',
    'animal': 'cartoon', 'mascota': 'cartoon', 'pet': 'cartoon',
    'objeto': 'popart', 'object': 'popart',
  };
  const lc = top.className.toLowerCase();
  const suggestedStyle = Object.entries(styleMap).find(([k]) => lc.includes(k))?.[1] || null;
  if (suggestedStyle) {
    document.querySelectorAll('.style-btn').forEach(b => {
      b.classList.remove('active');
      if (b.dataset.style === suggestedStyle) b.classList.add('active');
    });
  }
  mascotaSay(`Detecté: ${top.className}! ¡Ahora transforma tu foto! 🎨`);
  updateStars(2);
}

function retakePhoto() {
  document.getElementById('photo-preview').classList.add('hidden');
  document.getElementById('video-cam').classList.remove('hidden');
  document.getElementById('snap-btn').classList.remove('hidden');
  document.getElementById('transform-btn').classList.add('hidden');
  document.getElementById('save-btn').classList.add('hidden');
  document.getElementById('retry-btn').classList.add('hidden');
  document.getElementById('ai-result').classList.add('hidden');
  document.getElementById('tm-result-banner').classList.add('hidden');
  initCamera();
}

function transformArt() {
  const style = document.querySelector('.style-btn.active')?.dataset.style || 'picasso';
  const resultCanvas = document.getElementById('result-canvas');
  const resultCtx = resultCanvas.getContext('2d');
  const img = new Image();
  img.onload = () => {
    resultCanvas.width = img.width;
    resultCanvas.height = img.height;
    resultCtx.drawImage(img, 0, 0);
    applyArtFilter(resultCtx, style, img.width, img.height);
    document.getElementById('ai-result').classList.remove('hidden');
    document.getElementById('save-btn').classList.remove('hidden');
    updateStars(2);
    mascotaSay('¡Increíble! ¡Eres un artista! 🌟');
  };
  img.src = capturedImageData;
}

function applyArtFilter(ctx, style, w, h) {
  const imageData = ctx.getImageData(0, 0, w, h);
  const d = imageData.data;

  if (style === 'picasso') {
    for (let i = 0; i < d.length; i += 4) {
      d[i]   = Math.round(d[i] / 64) * 64;
      d[i+1] = Math.round(d[i+1] / 64) * 64;
      d[i+2] = Math.round(d[i+2] / 128) * 128;
    }
  } else if (style === 'popart') {
    for (let i = 0; i < d.length; i += 4) {
      d[i]   = d[i] > 128 ? 255 : 0;
      d[i+1] = d[i+1] > 100 ? 220 : 0;
      d[i+2] = d[i+2] > 100 ? 0 : 180;
    }
  } else if (style === 'watercolor') {
    for (let i = 0; i < d.length; i += 4) {
      d[i]   = Math.min(255, d[i] + 30);
      d[i+1] = Math.min(255, d[i+1] + 20);
      d[i+2] = Math.min(255, d[i+2] + 50);
    }
  } else if (style === 'cartoon') {
    for (let i = 0; i < d.length; i += 4) {
      const avg = (d[i] + d[i+1] + d[i+2]) / 3;
      const lv = Math.round(avg / 85) * 85;
      d[i] = lv > 200 ? 255 : lv;
      d[i+1] = lv > 200 ? 255 : Math.max(0, lv - 30);
      d[i+2] = lv > 200 ? 255 : Math.max(0, lv - 60);
    }
  } else if (style === 'modern') {
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i+1], b = d[i+2];
      d[i] = g; d[i+1] = b; d[i+2] = r;
    }
  } else if (style === 'neon') {
    for (let i = 0; i < d.length; i += 4) {
      d[i]   = d[i] > 100 ? Math.min(255, d[i] * 1.8) : 0;
      d[i+1] = d[i+1] > 100 ? Math.min(255, d[i+1] * 0.5) : 0;
      d[i+2] = d[i+2] > 100 ? Math.min(255, d[i+2] * 2) : 0;
    }
  } else if (style === 'sketch') {
    for (let i = 0; i < d.length; i += 4) {
      const avg = (d[i] + d[i+1] + d[i+2]) / 3;
      const val = avg > 180 ? 255 : avg < 80 ? 0 : 200;
      d[i] = val; d[i+1] = val; d[i+2] = val;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  ctx.globalAlpha = 0.15;
  const tints = { picasso: '#7B5EA7', popart: '#FF6FB7', watercolor: '#2EC4B6', cartoon: '#FF9F1C', modern: '#E76F51', neon: '#00FFFF', sketch: '#888888' };
  ctx.fillStyle = tints[style] || '#7B5EA7';
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 1;
}

function saveArtwork() {
  const canvas = document.getElementById('result-canvas');
  const dataUrl = canvas.toDataURL('image/png');
  artworks.push({ data: dataUrl, date: new Date().toLocaleDateString('es-CO'), style: document.querySelector('.style-btn.active')?.textContent });
  localStorage.setItem('mamb_artworks', JSON.stringify(artworks));
  if (artworks.length >= 5) checkMedal('Artista Digital');
  checkMedal('Mini Picasso');
  updateStars(5);
  mascotaSay('¡Obra guardada en tu galería! ⭐ +5 estrellas');
}
