// ===== chat.js =====
const SYSTEM_PROMPT = `Eres Pincel, asistente de arte amigable para niños de 4-14 años del Museo MAMB en Barranquilla, Colombia.
REGLAS: responde siempre en español, usa lenguaje simple y alegre, máximo 3-4 oraciones, usa emojis 🎨, solo habla de arte/colores/cultura/educación. Nunca temas ni contenidos adultos.`;

async function sendChatMessage() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  addChatMsg(msg, 'user');
  await askPincel(msg);
}
function sendSuggestion(text) { addChatMsg(text, 'user'); askPincel(text); }

function addChatMsg(text, who) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${who}`;
  div.innerHTML = who === 'bot'
    ? `<span class="chat-avatar">🤖</span><div class="chat-bubble">${text}</div>`
    : `<span class="chat-avatar">👦</span><div class="chat-bubble">${text}</div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function addTypingIndicator() {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot'; div.id = 'typing-indicator';
  div.innerHTML = `<span class="chat-avatar">🤖</span><div class="chat-bubble"><span class="spinner"></span></div>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}
function removeTypingIndicator() { document.getElementById('typing-indicator')?.remove(); }

async function askPincel(userMsg) {
  addTypingIndicator();
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: [{ role: 'user', content: userMsg }]
      })
    });
    const data = await response.json();
    removeTypingIndicator();
    const reply = data.content?.[0]?.text || '¡Ups! Intenta de nuevo 😊';
    addChatMsg(reply, 'bot');
    updateStars(1);
  } catch (err) {
    removeTypingIndicator();
    const fallbacks = {
      'picasso': '¡Pablo Picasso fue un pintor español muy famoso! 🎨 Inventó el cubismo: pintaba las cosas desde muchos ángulos al mismo tiempo. ¿Quieres saber más?',
      'cepeda': '¡Álvaro Cepeda Samudio fue un escritor y artista barranquillero muy talentoso! 🌴 Nuestro museo lleva su nombre en su honor. ¡Era amigo de García Márquez!',
      'colores': '🌈 Los colores primarios son rojo, azul y amarillo. Con ellos creas TODOS los demás. Rojo+azul=morado, azul+amarillo=verde, rojo+amarillo=naranja. ¡Ve al juego de mezclas!',
      'moderno': '🏛️ El arte moderno rompió las reglas tradicionales. Los artistas empezaron a experimentar con formas y colores nuevos. ¡Como cuando inventas tu propio estilo!',
      'barranquilla': '🌴 ¡Barranquilla es una ciudad increíble en la costa Caribe de Colombia! Tiene el famoso Carnaval de Barranquilla, Patrimonio de la Humanidad. ¡Es una fiesta de arte y color!',
    };
    const key = Object.keys(fallbacks).find(k => userMsg.toLowerCase().includes(k)) || null;
    addChatMsg(key ? fallbacks[key] : '¡Qué buena pregunta! 🎨 El arte tiene muchas formas de expresión. ¿Qué te gusta más: pintar, dibujar o esculpir?', 'bot');
  }
}
document.getElementById('chat-input')?.addEventListener('keydown', e => { if (e.key === 'Enter') sendChatMessage(); });
