# 🚀 EPT — Universo de Innovación

Plataforma web profesional para crear, gestionar y analizar encuestas con una interfaz de temática espacial/cósmica. Construida con React + Vite, sin backend — todo se guarda localmente en tu navegador.

---

## ✨ Características

### 🌌 Diseño Cósmico
- Fondo de estrellas animadas con 3 capas (tenues, medias, brillantes)
- Estrellas fugaces con animación realista
- 4 nebulosas flotantes con gradientes
- Glassmorphism en toda la interfaz
- Tipografía premium (Inter + Orbitron)
- Animaciones al hacer scroll (secciones aparecen al bajar)
- Diseño 100% responsivo (móvil, tablet, escritorio)

### 📝 Landing Page Editable
- Secciones: Hero, Features, Estadísticas, About, Testimonios, CTA, Footer
- **Modo edición**: activa el toggle en la navbar y edita cualquier texto directamente
- Los cambios se guardan automáticamente en el navegador
- Contadores animados en la sección de estadísticas
- Imágenes generadas por IA integradas

### 📊 Sistema de Encuestas

#### Constructor de Encuestas
- 5 tipos de preguntas:
  - 📝 Texto libre
  - ⭕ Opción única (radio)
  - ☑️ Opción múltiple (checkbox)
  - ⭐ Escala del 1 al 5
  - ✅ Sí / No
- Gestión de estados: **Borrador** y **Publicada**
- Reordenar preguntas (subir/bajar)
- Marcar preguntas como obligatorias
- **3 plantillas pre-hechas** (siempre disponibles):
  - Satisfacción del Producto
  - Investigación de Mercado
  - Feedback de Evento

#### Vista de Encuestas (Responder)
- Interfaz profesional para responder encuestas publicadas
- Barra de progreso animada
- Validación de campos obligatorios
- Confirmación al enviar

#### Dashboard de Resultados
- **Tabs para seleccionar entre múltiples encuestas**
- Estadísticas globales (total encuestas, respuestas, última actividad)
- Gráficos de barras CSS animados por pregunta
- Promedios automáticos para preguntas de escala
- Respuestas de texto mostradas como citas
- **Exportar a CSV** (compatible con Excel)
- **Exportar a JSON**
- **Botón "Analizar con IA"** — envía los resultados directamente al chat de IA

### 🤖 Asistente de IA
- **Desbloqueo por API Key** — el usuario conecta su propia clave
- Proveedores compatibles:
  - OpenAI (GPT-3.5, GPT-4, etc.)
  - Google Gemini
  - Anthropic Claude
  - Endpoint personalizado (cualquier API compatible)
- **Seguridad**: la API Key se almacena solo en `localStorage`, nunca sale del navegador
- **6 plantillas de prompts**:
  - Generar preguntas para encuestas
  - Analizar resultados
  - Mejorar encuesta existente
  - Resumir datos
  - Ideas de proyecto
  - Redactar informe
- **Análisis automático de encuestas**: botón que pre-construye el prompt con todos los datos
- **Historial persistente**: el chat se guarda al recargar
- **Markdown en respuestas**: negritas, listas, código, headers
- **Copiar mensajes** al portapapeles
- **Animación de "escribiendo"** mientras la IA responde
- **Limpiar chat** con un clic
- **Conexión desde Resultados**: botón "Analizar con IA" pre-llena el prompt automáticamente

---

## 🛠️ Tech Stack

| Tecnología | Uso |
|------------|-----|
| **React 19** | Framework UI |
| **Vite 8** | Build tool y dev server |
| **CSS puro** | Sistema de diseño completo (~1900 líneas) |
| **localStorage** | Persistencia de datos (sin backend) |
| **Google Fonts** | Inter + Orbitron |
| **IntersectionObserver** | Animaciones al hacer scroll |

---

## 📂 Estructura del Proyecto

```
webept/
├── index.html                    # HTML base con SEO y Open Graph
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # Entry point
    ├── App.jsx                   # Navegación y estado global
    ├── index.css                 # Sistema de diseño cósmico completo
    ├── hooks/
    │   └── useLocalStorage.js    # Hook de persistencia
    ├── components/
    │   ├── StarField.jsx         # Fondo animado (estrellas + nebulosas)
    │   ├── Navbar.jsx            # Barra de navegación glassmorphism
    │   ├── EditableText.jsx      # Textos editables inline
    │   ├── LandingPage.jsx       # Página principal del producto
    │   ├── SurveyBuilder.jsx     # Constructor de encuestas + plantillas
    │   ├── SurveyViewer.jsx      # Vista para responder encuestas
    │   ├── SurveyResults.jsx     # Dashboard de resultados + exportación
    │   └── AIChat.jsx            # Chat de IA multi-proveedor
    └── assets/
        ├── hero-product.png      # Imagen del hero
        ├── about-cosmic.png      # Imagen sección about
        ├── survey-banner.png     # Banner de encuestas
        └── logo-ept.png          # Logo EPT
```

---

## 🚀 Instalación y Uso

```bash
# Clonar el proyecto
git clone <tu-repo>
cd webept

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

El servidor se abre en `http://localhost:5173/`

---

## 📖 Guía Rápida

### Crear una encuesta
1. Ve a **Crear Encuesta** en la navbar
2. Haz clic en **+ Nueva Encuesta** o elige una **plantilla**
3. Agrega título, descripción y preguntas
4. Haz clic en **Guardar Encuesta**
5. En la lista, haz clic en el botón de **publicar** para activarla

### Responder una encuesta
1. Ve a **Responder** en la navbar
2. Selecciona una encuesta publicada
3. Responde todas las preguntas y envía

### Ver resultados
1. Ve a **Resultados** en la navbar
2. Selecciona una encuesta en las **tabs**
3. Ve los gráficos y estadísticas
4. Exporta a **CSV** o **JSON**, o haz clic en **Analizar con IA**

### Usar la IA
1. Ve a **IA** en la navbar
2. Elige tu proveedor (OpenAI, Gemini, Claude, etc.)
3. Pega tu **API Key** y haz clic en **Activar**
4. Usa las **plantillas** o escribe directamente
5. Desde **Resultados** puedes enviar datos automáticamente al chat

### Editar la landing page
1. Haz clic en el botón **Editar** en la navbar (icono de lápiz)
2. Haz clic en cualquier texto para modificarlo
3. Los cambios se guardan automáticamente
4. Desactiva el modo edición cuando termines

---

## 🔒 Seguridad

- **Sin servidor**: todos los datos viven en el `localStorage` del navegador
- **API Keys locales**: nunca se transmiten a terceros, solo se usan para llamadas directas del navegador a la API elegida
- **Sin cookies**: no se rastrean datos del usuario
- **Sin dependencias externas** de tracking o analytics

---

## 📄 Licencia

Proyecto desarrollado para EPT — Universo de Innovación © 2026
