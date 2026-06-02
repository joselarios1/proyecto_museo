# 🎨 MAMB Kids AI
### Museo de Arte Moderno Álvaro Cepeda Samudio · Plataforma Educativa con IA
**Desarrollado por: Ing. Larios**

---

## 🚀 Cómo abrir el proyecto

1. Descomprime el ZIP
2. Abre `index.html` en tu navegador

> Para usar la **cámara** y el **chatbot IA**, necesitas un servidor local:
```bash
npx serve .        # Con Node.js
python -m http.server 8080   # Con Python
```

---

## 🤖 Conectar Teachable Machine (Cámara IA)

La cámara usa **Teachable Machine** para clasificar lo que ve ANTES de aplicar el filtro artístico.

### Pasos:
1. Ve a https://teachablemachine.withgoogle.com/train/image
2. Crea un **Image Project**
3. Agrega clases (ej: "persona", "animal", "flor", "objeto")
4. Sube o toma fotos de cada categoría (mínimo 20 por clase)
5. Haz clic en **Train Model**
6. Luego **Export Model → Upload (shareable link)**
7. Copia la URL (ej: `https://teachablemachine.withgoogle.com/models/XXXXXXXXX/`)
8. En la app, abre 📸 AI Art Camera → toca **¿Cómo funciona? ❓**
9. Pega la URL y guarda
10. ¡Listo! La IA clasificará la foto y sugerirá el mejor estilo artístico

---

## 🃏 Imagen de cartas de Memoria

El archivo `assets/images/memoria1.png` es el **reverso de las cartas** en el juego de Memoria.

**Para personalizarla:**
- Reemplaza `assets/images/memoria1.png` con tu propia imagen (200×200px recomendado)
- Puede ser el logo del MAMB, un patrón artístico, o el diseño que prefieras

---

## 📦 Estructura del proyecto

```
mamb-kids-ai/
├── index.html              # Pantalla principal + Quiénes Somos
├── manifest.json           # PWA
├── sw.js                   # Service Worker (offline)
├── css/style.css           # Todos los estilos
├── js/
│   ├── app.js              # Navegación, mascota, estrellas, animaciones
│   ├── camera.js           # Cámara + Teachable Machine + 7 filtros
│   ├── drawing.js          # Canvas de dibujo + detección IA
│   ├── games.js            # 6 minijuegos completos
│   ├── chat.js             # Chatbot Pincel con Claude API
│   ├── gallery.js          # Galería + Museo virtual
│   └── medals.js           # 8 medallas desbloqueables
└── assets/
    └── images/
        └── memoria1.png    # Reverso de cartas (personalizable)
```

---

## 🎮 Los 6 Minijuegos

| Juego | Descripción |
|-------|-------------|
| 🎨 Adivina el Arte | Trivia de 7 preguntas sobre arte y cultura |
| 🧠 Memoria Artística | Encuentra pares, reverso usa `memoria1.png` |
| 🌈 Mezcla de Colores | Aprende mezclando colores primarios |
| ❓ Trivia del Arte | Preguntas sobre arte, MAMB y Barranquilla |
| 🔡 Adivina el Artista | Ahorcado con términos artísticos |
| 🧩 Puzzle de Arte | Ordena piezas de emojis artísticos |

---

## ☁️ Despliegue

**Azure Static Web Apps:**
```bash
az staticwebapp create --name mamb-kids-ai --resource-group MambRG --source .
```

**Firebase Hosting:**
```bash
firebase init hosting && firebase deploy
```

---

## 👨‍💻 Créditos

**Desarrollado por:** Ing. Larios  
**Para:** Museo de Arte Moderno Álvaro Cepeda Samudio  
**Ciudad:** Barranquilla, Colombia 🇨🇴  
**Año:** 2025
