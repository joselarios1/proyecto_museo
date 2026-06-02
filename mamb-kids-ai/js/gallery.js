// ===== gallery.js =====
function renderGallery() {
  const artworks = JSON.parse(localStorage.getItem('mamb_artworks') || '[]');
  const empty = document.getElementById('gallery-empty');
  const grid = document.getElementById('gallery-grid');
  if (artworks.length === 0) { empty.classList.remove('hidden'); grid.innerHTML = ''; return; }
  empty.classList.add('hidden');
  grid.innerHTML = artworks.map((aw,i) => `
    <div class="gallery-item">
      <img src="${aw.data}" alt="Obra ${i+1}" />
      <div style="padding:8px;font-size:.8rem;color:#888">
        ${aw.style||'Arte digital'} · ${aw.date}
        <button onclick="deleteArtwork(${i})" style="float:right;background:none;border:none;color:#ccc;cursor:pointer">🗑️</button>
      </div>
    </div>`).join('');
}
function deleteArtwork(idx) {
  const artworks = JSON.parse(localStorage.getItem('mamb_artworks') || '[]');
  artworks.splice(idx, 1);
  localStorage.setItem('mamb_artworks', JSON.stringify(artworks));
  renderGallery();
}

const obraDetails = [
  { art:'🎨', title:'Composición Abstracta', artist:'Carlos Gómez', year:'1987', style:'Arte Moderno', desc:'Una exploración vibrante del color y la forma, inspirada en las calles de Barranquilla. El artista usó colores fuertes para expresar la alegría del Caribe.' },
  { art:'🌅', title:'Atardecer Caribeño', artist:'María Fernández', year:'1995', style:'Expresionismo', desc:'Los colores cálidos representan la magia de los atardeceres en la costa Atlántica de Colombia. Cada pincelada captura la energía del mar.' },
  { art:'🌊', title:'El Mar de Barranquilla', artist:'José Valdés', year:'2001', style:'Realismo', desc:'Una obra que celebra la relación de Barranquilla con el río Magdalena y el mar Caribe. Los tonos verdes y azules evocan la naturaleza colombiana.' },
  { art:'🎭', title:'Máscaras del Carnaval', artist:'Lucía Márquez', year:'2010', style:'Arte Popular', desc:'Inspirada en el Carnaval de Barranquilla, Patrimonio de la Humanidad. Celebra las tradiciones y la alegría del pueblo costeño.' },
];

function openObra(idx) {
  const o = obraDetails[idx];
  document.getElementById('obra-detail').innerHTML = `
    <div class="obra-art">${o.art}</div>
    <h3>${o.title}</h3>
    <p><strong>Artista:</strong> ${o.artist}<br><strong>Año:</strong> ${o.year}<br><strong>Estilo:</strong> ${o.style}</p>
    <p style="margin-top:12px">${o.desc}</p>
    <button class="action-btn pink" style="margin-top:16px" onclick="closeObra();updateStars(2);mascotaSay('¡Aprendiste sobre una obra! ⭐ +2 estrellas')">¡Aprendí algo nuevo! ⭐</button>
  `;
  document.getElementById('obra-modal').classList.remove('hidden');
}
function closeObra() { document.getElementById('obra-modal').classList.add('hidden'); }
