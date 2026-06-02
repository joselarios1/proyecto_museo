// ===== medals.js =====
const allMedals = [
  { id:'Mini Picasso', icon:'🎨', name:'Mini Picasso', desc:'Guardaste tu primera obra de arte' },
  { id:'Explorador del Museo', icon:'🏛️', name:'Explorador del Museo', desc:'Visitaste el museo virtual' },
  { id:'Experto en Arte', icon:'🧠', name:'Experto en Arte', desc:'Completaste el juego de trivia' },
  { id:'Memoria Artística', icon:'🃏', name:'Memoria Artística', desc:'Encontraste todos los pares' },
  { id:'Detective de Dibujos', icon:'🔍', name:'Detective de Dibujos', desc:'Usaste la detección de dibujos' },
  { id:'Artista Digital', icon:'📱', name:'Artista Digital', desc:'Creaste 5 obras de arte' },
  { id:'Estrella del Arte', icon:'⭐', name:'Estrella del Arte', desc:'Acumulaste 50 estrellas' },
  { id:'Pincel Mágico', icon:'✨', name:'Pincel Mágico', desc:'Resolviste un puzzle de arte' },
];

function renderMedals() {
  const unlocked = JSON.parse(localStorage.getItem('mamb_medals') || '[]');
  document.getElementById('medals-grid').innerHTML = allMedals.map(m => `
    <div class="medal-card ${unlocked.includes(m.id)?'':'locked'}">
      <div class="medal-icon">${m.icon}</div>
      <div class="medal-name">${m.name}</div>
      <div class="medal-desc">${m.desc}</div>
      ${unlocked.includes(m.id)
        ? '<div style="color:var(--green);font-size:.8rem;margin-top:6px;font-weight:800">✓ ¡Desbloqueada!</div>'
        : '<div style="color:#ccc;font-size:.8rem;margin-top:6px">🔒 Bloqueada</div>'}
    </div>`).join('');
}

function checkMedal(id) {
  const unlocked = JSON.parse(localStorage.getItem('mamb_medals') || '[]');
  if (!unlocked.includes(id)) {
    unlocked.push(id);
    localStorage.setItem('mamb_medals', JSON.stringify(unlocked));
    const medal = allMedals.find(m => m.id === id);
    if (medal) setTimeout(() => mascotaSay(`🏅 ¡Nueva medalla! ${medal.icon} ${medal.name}`), 500);
  }
}
