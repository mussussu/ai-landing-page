

<p align="center">
	<img src="images/landing-screenshot.png" alt="Captura de la landing page de herramientas IA" style="max-width: 100%; border-radius: 8px; box-shadow: 0 2px 8px #0002;">
</p>

# Landing Page: Herramientas de Inteligencia Artificial (2025)

Landing page en **español** con una selección extensa y actualizada de las herramientas y plataformas de IA más conocidas y útiles hasta diciembre de 2025.

## Tabla de Contenidos
- [Vista General](#vista-general)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación y Uso Local](#instalación-y-uso-local)
- [Personalización](#personalización)
- [Lista de Herramientas IA](#lista-de-herramientas-ia)
- [Licencia](#licencia)
- [Recursos y Créditos](#recursos-y-créditos)

---

## Vista General
Esta landing page permite explorar, buscar y filtrar decenas de herramientas de IA líderes en español. Incluye modelos de lenguaje, generadores de imágenes, asistentes de productividad, herramientas de audio, agentes autónomos y más.

## Estructura del Proyecto

- `index.html` — Página principal y estructura base
- `css/styles.css` — Estilos y diseño responsivo
- `js/script.js` — Lógica para cargar, filtrar y mostrar herramientas
- `data/tools.json` — Datos de las herramientas (nombre, descripción, URL, categoría)
- `images/` — Imágenes y favicon
- `.github/` — Instrucciones para Copilot y automatización
- `.gitignore` — Exclusiones para Git
- `LICENSE` — Licencia MIT

## Instalación y Uso Local

Requisitos: [Node.js](https://nodejs.org/) (solo para el servidor local, no para la landing en sí)

1. Clona el repositorio:
	```powershell
	git clone https://github.com/tuusuario/ai-landing-page.git
	cd ai-landing-page
	```
2. Inicia el servidor local:
	```powershell
	npx live-server --open=./ --port=5500
	# o
	npm run start
	```
3. Abre [http://127.0.0.1:5500](http://127.0.0.1:5500) en tu navegador.

## Personalización

- Edita `data/tools.json` para agregar, quitar o modificar herramientas.
- Cambia los estilos en `css/styles.css`.
- Modifica el HTML base en `index.html`.
- Reemplaza el favicon en `images/favicon.svg`.

## Lista de Herramientas IA

La siguiente tabla muestra una selección de las herramientas incluidas (ver más en `data/tools.json`):

| Nombre | Descripción | Categoría | Enlace |
|--------|-------------|-----------|--------|
| OpenAI (ChatGPT / GPT-4o) | Modelos de lenguaje avanzados para chat, generación de texto y código. | Lenguaje | [Visitar](https://openai.com/) |
| Google Gemini | Familia de grandes modelos multimodales de Google para texto, visión y más. | Lenguaje / Multimodal | [Visitar](https://ai.google/) |
| Microsoft Copilot | Integraciones IA en Microsoft 365 y herramientas de productividad. | Productividad | [Visitar](https://www.microsoft.com/copilot) |
| Anthropic Claude | Modelos conversacionales con enfoque en seguridad y asistencia. | Lenguaje | [Visitar](https://www.anthropic.com/) |
| Hugging Face | Repositorio y herramientas para modelos, datasets y despliegue de IA. | Plataforma | [Visitar](https://huggingface.co/) |
| Meta (Llama) | Modelos Llama para investigación y uso comercial en múltiples formatos. | Modelos | [Visitar](https://ai.meta.com/) |
| Stability AI | Generación de imágenes y modelos creativos como Stable Diffusion. | Imagen | [Visitar](https://stability.ai/) |
| Midjourney | Herramienta popular para generar imágenes estilizadas a partir de texto. | Imagen | [Visitar](https://midjourney.com/) |
| Runway | Editor y herramientas creativas impulsadas por IA para video y multimedia. | Video / Multimedia | [Visitar](https://runwayml.com/) |
| Cohere | APIs de lenguaje natural optimizadas para tareas empresariales. | Lenguaje | [Visitar](https://cohere.ai/) |
| Perplexity | Buscador conversacional y asistente de investigación con fuentes citadas. | Búsqueda / Asistente | [Visitar](https://perplexity.ai/) |
| ElevenLabs | Síntesis de voz realista y herramientas de audio. | Audio | [Visitar](https://elevenlabs.io/) |
| DALL·E (OpenAI) | Generador de imágenes a partir de texto desarrollado por OpenAI. | Imagen | [Visitar](https://openai.com/dall-e-2) |
| Inflection | Asistentes conversacionales y experiencias de IA centradas en el usuario. | Conversacional | [Visitar](https://www.inflection.ai/) |
| StableAudio | Generación de audio y música mediante modelos de IA (varias ofertas). | Audio | [Visitar](https://stability.ai/) |
| Jasper | Asistente de generación de marketing y contenido con plantillas. | Contenido / Marketing | [Visitar](https://www.jasper.ai/) |
| ... | ... | ... | ... |

Consulta el archivo [`data/tools.json`](data/tools.json) para ver la lista completa (más de 50 herramientas, incluyendo: Mistral AI, DeepSeek, Grok, Qwen, Character.AI, Pi, Le Chat, You.com, Phind, Komo AI, Jupyter AI, GitHub Copilot, Tabnine, Amazon Q, Notion AI, Mem, Taskade, Rewind AI, Otter.ai, Fireflies.ai, Synthesia, Pictory, Leonardo AI, Ideogram, Craiyon, ClipDrop, PhotoRoom, AIVA, Suno AI, Udio, Whisper, Play.ht, Resemble AI, Compose AI, Rytr, Wordtune, QuillBot, Gamma, Microsoft Designer, Brandmark, PromptHero, PromptBase, LibreChat, Auto-GPT, AgentGPT, Devin AI y más).

## Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo [`LICENSE`](LICENSE) para más detalles.

## Recursos y Créditos
- Listados y descripciones de herramientas basados en fuentes públicas como FutureTools, Awesome Generative AI, TopAI.tools y sitios oficiales de cada proveedor.
- Inspiración de diseño: [FutureTools.io](https://www.futuretools.io/), [TopAI.tools](https://topai.tools/).
- Favicon: SVG simple incluido en `/images/`.

---

> **Nota:** Este repositorio es solo para fines educativos y de demostración. Verifica siempre los enlaces y las políticas de uso de cada proveedor antes de usar sus APIs en producción.
