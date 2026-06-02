// ===== app.js =====
let stars = parseInt(localStorage.getItem('mamb_stars') || '0');
let artworks = JSON.parse(localStorage.getItem('mamb_artworks') || '[]');

function updateStars(n = 1) {
  stars += n;
  localStorage.setItem('mamb_stars', stars);
  document.getElementById('star-count').textContent = stars;
  if (stars >= 50) checkMedal('Estrella del Arte');
}

function openModule(name) {
  document.getElementById('home-screen').classList.add('hidden');
  const screen = document.getElementById(`screen-${name}`);
  screen.classList.remove('hidden');
  if (name === 'camera') initCamera();
  if (name === 'dibujos') initDrawing();
  if (name === 'galeria') renderGallery();
  if (name === 'medallas') renderMedals();
  if (name === 'museo') checkMedal('Explorador del Museo');
  mascotaSay(mascotaMsgs[name] || '¡Diviértete! 🎉');
}

function closeModule(name) {
  document.getElementById(`screen-${name}`).classList.add('hidden');
  document.getElementById('home-screen').classList.remove('hidden');
  if (name === 'camera') stopCamera();
  if (name === 'juegos') document.getElementById('game-container').classList.add('hidden');
}

const mascotaMsgs = {
  camera: '¡Tómate una foto y conviértela en arte! 📸',
  dibujos: '¡Dibuja y yo adivinaré qué es! 🖌️',
  museo: '¡Explora las obras del museo! 🏛️',
  juegos: '¡Vamos a jugar y aprender! 🎮',
  chat: '¡Pregúntame lo que quieras sobre arte! 🤖',
  galeria: '¡Aquí están todas tus creaciones! 🖼️',
  medallas: '¡Colecciona todas las medallas! 🏅',
};

function mascotaSay(msg) {
  const bubble = document.getElementById('mascota-bubble');
  bubble.textContent = msg;
  bubble.style.display = 'block';
  clearTimeout(window._mascotaTimer);
  window._mascotaTimer = setTimeout(() => { bubble.style.display = 'none'; }, 5000);
}

function mascotaClick() {
  const msgs = [
    '¡Hola! 👋 ¿Qué vamos a crear hoy?',
    '¡El arte es maravilloso! 🎨',
    '¡Sigue explorando el museo! 🏛️',
    '¡Eres un artista increíble! ⭐',
    '¡Barranquilla tiene un arte hermoso! 🌴',
  ];
  mascotaSay(msgs[Math.floor(Math.random() * msgs.length)]);
}

// Style buttons
document.querySelectorAll('.style-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.style-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Init
document.getElementById('star-count').textContent = stars;
setTimeout(() => mascotaSay('¡Bienvenido al MAMB Kids AI! 🎨 ¿Por dónde empezamos?'), 1000);

// Animaciones scroll para Quiénes Somos
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.15 });

document.querySelectorAll('.qs-card, .team-card, .qs-footer').forEach(el => observer.observe(el));

// PWA
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
