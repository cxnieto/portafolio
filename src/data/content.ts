import type { L } from "../i18n/i18n";

export const GITHUB_PROFILE = "https://github.com/cxnieto";
export const LINKEDIN_URL = "https://www.linkedin.com/in/christian-xavier-nieto/";
export const CONTACT_EMAIL = "christianxnietog@gmail.com";
export const NEO_REPO = `${GITHUB_PROFILE}/neo`;
export const NEO_BETA = `${NEO_REPO}#measurements`;

export interface Stage {
  id: string;
  name: L;
  what: L;
  how: string[];
  lesson: L;
}

export const neoStages: Stage[] = [
  {
    id: "listen",
    name: { es: "Escuchar", en: "Listen" },
    what: {
      es: "Detecta cuándo hay voz humana (VAD) y descarta silencio y ruido antes de gastar GPU.",
      en: "Detects human speech (VAD) and drops silence and noise before spending any GPU.",
    },
    how: ["sounddevice", "webrtcvad"],
    lesson: {
      es: "Filtrar barato antes de procesar caro es la optimización más rentable de todo el pipeline.",
      en: "Filtering cheaply before processing expensively is the best optimization in the whole pipeline.",
    },
  },
  {
    id: "wake",
    name: { es: "Despertar", en: "Wake" },
    what: {
      es: "Solo se activa al escuchar \"Neo\". Lo demás se transcribe en tu PC solo para saber si te diriges a él, y se descarta.",
      en: "Only activates when it hears \"Neo\". Everything else is transcribed on your PC only to check if you are talking to it, then discarded.",
    },
    how: ["Wake word", "Barge-in"],
    lesson: {
      es: "La privacidad es una decisión de diseño, no un ajuste: lo que no guardas, no se puede filtrar.",
      en: "Privacy is a design decision, not a setting: what you never store, you can never leak.",
    },
  },
  {
    id: "transcribe",
    name: { es: "Transcribir", en: "Transcribe" },
    what: {
      es: "Convierte la voz en texto con Whisper en GPU, y cae a CPU si no hay tarjeta disponible.",
      en: "Turns speech into text with Whisper on GPU, falling back to CPU when no card is available.",
    },
    how: ["faster-whisper", "CUDA → CPU"],
    lesson: {
      es: "Un sistema real necesita plan B para cada dependencia de hardware.",
      en: "A real system needs a plan B for every hardware dependency.",
    },
  },
  {
    id: "decide",
    name: { es: "Decidir", en: "Decide" },
    what: {
      es: "Primero intenta reglas deterministas (subir volumen, abrir apps). Solo si no aplican, razona un LLM local.",
      en: "Tries deterministic rules first (volume, open apps). Only when none apply does a local LLM reason.",
    },
    how: ["Ollama", "qwen2.5:7b-instruct", "Intents"],
    lesson: {
      es: "No todo necesita un LLM: lo simple por reglas es más rápido, más barato y predecible.",
      en: "Not everything needs an LLM: simple rules are faster, cheaper and predictable.",
    },
  },
  {
    id: "act",
    name: { es: "Actuar", en: "Act" },
    what: {
      es: "Usa herramientas: controla el PC, guarda memoria, busca en la web y mira la pantalla. Las acciones de riesgo piden confirmación y verifican tu voz.",
      en: "Uses tools: controls the PC, stores memory, searches the web and looks at the screen. Risky actions require confirmation and voice verification.",
    },
    how: ["SQLite", "moondream (vision)", "resemblyzer", "Safety tiers"],
    lesson: {
      es: "Un agente útil necesita límites: niveles de riesgo, registro de auditoría y botón de pánico.",
      en: "A useful agent needs limits: risk tiers, an audit log and a panic stop.",
    },
  },
  {
    id: "speak",
    name: { es: "Hablar", en: "Speak" },
    what: {
      es: "Responde con voz neural offline en español, y puedes interrumpirlo mientras habla.",
      en: "Replies with an offline neural voice in Spanish, and you can interrupt it mid-sentence.",
    },
    how: ["Piper TTS", "es_MX", "edge-tts fallback"],
    lesson: {
      es: "En voz, la sensación de inteligencia depende más de la latencia y de poder interrumpir que del modelo.",
      en: "In voice UX, perceived intelligence depends more on latency and interruptibility than on the model.",
    },
  },
];

export const neoDecisions: L[] = [
  { es: "Local por defecto: el audio nunca sale del equipo; los respaldos en línea solo reciben texto.", en: "Local by default: audio never leaves the machine; online fallbacks only receive text." },
  { es: "Reglas antes que LLM para comandos simples.", en: "Rules before the LLM for simple commands." },
  { es: "Fallbacks en cada capa: CPU, Groq, edge-tts.", en: "Fallbacks at every layer: CPU, Groq, edge-tts." },
  { es: "Seguridad por niveles, verificación de voz y auditoría.", en: "Tiered safety, voice ID and audit log." },
  { es: "Memoria persistente en SQLite entre sesiones.", en: "Persistent SQLite memory across sessions." },
  { es: "Pruebas automatizadas con unittest. Licencia MIT.", en: "Automated tests with unittest. MIT licensed." },
];

/** NEO 2.0 is a beta: every line here is in its code, and no speed is claimed. */
export const neoBeta: L[] = [
  {
    es: "Empieza a decidir a los 300 ms de silencio y solo se adelanta con órdenes seguras.",
    en: "Starts deciding after 300 ms of silence and only acts early on safe commands.",
  },
  {
    es: "Responde con mis PDF citando la página, o dice que no está.",
    en: "Answers from my PDFs citing the page, or says it isn't there.",
  },
  {
    es: "Convierte la grabación de una clase en entregas por confirmar.",
    en: "Turns a class recording into deadlines for me to confirm.",
  },
  {
    es: "Una política decide qué puede hacer el LLM, qué necesita mi permiso y qué no.",
    en: "A policy decides what the LLM may do, what needs my permission and what is denied.",
  },
  {
    es: "Panel web con historial, latencia por etapa y motivo de cada fallo.",
    en: "Web panel with history, latency per stage and the reason for each failure.",
  },
  {
    es: "Instalador para Windows que el CI instala, actualiza y desinstala en cada cambio.",
    en: "Windows installer that CI installs, updates and uninstalls on every change.",
  },
];

export interface Project {
  id: string;
  title: string;
  kind: L;
  description: L;
  learned: L;
  tags: string[];
  /** Left out when the repository is private. */
  repoUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "spanbook",
    title: "spanbook",
    kind: { es: "IA aplicada · Evals de LLM", en: "Applied AI · LLM evals" },
    description: {
      es: "Una plataforma propia para ver y evaluar apps con LLM, del estilo de Langfuse pero para una sola PC. Un SDK de Python registra cada llamada con sus tokens, costo y latencia; el panel compara versiones de prompt con pruebas estadísticas y CI frena las que empeoran.",
      en: "My own platform to trace and evaluate LLM apps, in the style of Langfuse but for a single PC. A Python SDK records every call with its tokens, cost and latency; the panel compares prompt versions with statistical tests, and CI stops the ones that get worse.",
    },
    learned: {
      es: "Un juez que se equivoca esconde las caídas. En simulación, con 200 casos y una caída real de 8 puntos, las reglas exactas la detectan el 53% de las veces y un juez imperfecto, el 31%. Por eso hay que calibrarlo contra etiquetas humanas antes de creerle.",
      en: "A judge that makes mistakes hides the drops. In simulation, with 200 cases and a real drop of 8 points, exact rules catch it 53% of the time and an imperfect judge 31%. That is why it has to be calibrated against human labels before I believe it.",
    },
    tags: ["Python", "FastAPI", "Postgres", "React", "TypeScript", "Docker", "Evals"],
    repoUrl: `${GITHUB_PROFILE}/spanbook`,
  },
  {
    id: "bug-fixer",
    title: "bug-fixer",
    kind: { es: "IA aplicada · Agente de código", en: "Applied AI · Coding agent" },
    description: {
      es: "Un agente que va de un issue de GitHub a un pull request: escribe una prueba que reproduce el fallo, propone el arreglo, corre las pruebas en Docker y anota cada decisión. Solo una persona puede enviarlo.",
      en: "An agent that goes from a GitHub issue to a pull request: it writes a test that reproduces the bug, proposes the fix, runs the tests in Docker and logs every decision. Only a person can send it.",
    },
    learned: {
      es: "Medir antes de presumir. En 60 casos de SWE-bench Lite, con un modelo local de 14B, el agente resolvió 6 y una sola respuesta del mismo modelo, 5: sin ventaja clara. La causa más probable: solo 8 de sus 43 pruebas que fallaban mostraban el fallo real.",
      en: "Measure before you boast. On 60 SWE-bench Lite cases, with a local 14B model, the agent solved 6 and a single answer from the same model solved 5: no clear advantage. The likely cause: only 8 of its 43 failing tests showed the real bug.",
    },
    tags: ["Python", "Agents", "LLM", "Docker", "SWE-bench"],
    repoUrl: `${GITHUB_PROFILE}/bug-fixer`,
  },
  {
    id: "will-it-break",
    title: "Will It Break?",
    kind: { es: "Herramienta de desarrollo · Actualizaciones", en: "Developer tool · Upgrades" },
    description: {
      es: "Antes de actualizar una librería de Python, dice qué líneas de tu código dejarían de funcionar. Convierte cada uso en un programa mínimo y lo corre con las dos versiones, así que cada aviso trae su prueba. Sirve para cualquier librería de PyPI, sin lista de cambios conocidos.",
      en: "Before you upgrade a Python library, it says which lines of your code would stop working. It turns each use into a tiny program and runs it with both versions, so every warning comes with its proof. It works with any library on PyPI, with no list of known changes.",
    },
    learned: {
      es: "Ejecutar convence más que analizar. En 16 proyectos reales encontró líneas rotas en 15, y 81 de las 86 que señaló las había cambiado el propio proyecto en una versión posterior. Corregí fallos míos durante esas pruebas, así que no fue a ciegas.",
      en: "Running beats guessing. In 16 real projects it found broken lines in 15, and the projects themselves had later changed 81 of the 86 lines it reported. I fixed mistakes of my own during those tests, so it was not a blind trial.",
    },
    tags: ["Python", "AST", "uv", "Testing"],
    repoUrl: `${GITHUB_PROFILE}/will-it-break`,
  },
  {
    id: "neveroffline",
    title: "Never Offline",
    kind: { es: "Librería web · Sin conexión", en: "Web library · Offline" },
    description: {
      es: "Agrega modo sin conexión a una web que ya existe con dos archivos y una línea. Lo que la gente escribe espera en su dispositivo y se envía en orden cuando vuelve la red. Incluye una prueba que usa la web en Chrome mientras corta la conexión, cierra el navegador y apaga el servidor.",
      en: "Adds an offline mode to a website that already exists, with two files and one line. What people write waits on their device and is sent in order when the network returns. It includes a trial that uses the site in Chrome while it cuts the connection, closes the browser and kills the server.",
    },
    learned: {
      es: "Si la conexión se corta, nadie sabe si el dato llegó. De 500 escrituras llegaron las 500 una sola vez, porque el servidor guarda una clave junto con el cambio. Sin esa parte, 100 de las 500 llegaron repetidas.",
      en: "When a connection breaks, nobody knows whether the data arrived. All 500 of 500 writes arrived exactly once, because the server saves a key together with the change. Without that part, 100 of the 500 arrived more than once.",
    },
    tags: ["JavaScript", "Service Worker", "IndexedDB", "SQLite", "Playwright"],
    repoUrl: `${GITHUB_PROFILE}/neveroffline`,
    demoUrl: "/neveroffline/index.html",
  },
  {
    id: "whytrace",
    title: "whytrace",
    kind: { es: "Herramienta de desarrollo · Depuración", en: "Developer tool · Debugging" },
    description: {
      es: "Haces clic en un valor mal en la pantalla, escribes el correcto y te lleva a la línea que lo causó, desde React hasta la consulta SQL. Prueba cada posible arreglo en la página real antes de señalar a nadie.",
      en: "You click a wrong value on screen, type the right one, and it takes you to the line that caused it, from React down to the SQL query. It tries each possible fix on the real page before it blames anything.",
    },
    learned: {
      es: "Cambiar un valor y mirar la pantalla prueba más que leer el código. De 47 errores visibles que sembré en una tienda de prueba, puso al culpable primero en 38 y nunca acusó al equivocado.",
      en: "Changing a value and looking at the screen proves more than reading the code. Of 47 visible bugs I planted in a test shop, it named the culprit first in 38 and never blamed the wrong line.",
    },
    tags: ["React", "Python", "FastAPI", "SQL", "AST"],
    repoUrl: `${GITHUB_PROFILE}/whytrace`,
  },
  {
    id: "twinport",
    title: "twinport",
    kind: { es: "Herramienta de desarrollo · Migraciones", en: "Developer tool · Migrations" },
    description: {
      es: "Usa a la vez una app vieja y su versión nueva, inventa sesiones y muestra dónde responden distinto. Lo probé pasando mi Mini Twitter de PHP a Python.",
      en: "Uses an old app and its new version at the same time, makes up sessions and shows where they answer differently. I tried it by moving my Mini Twitter from PHP to Python.",
    },
    learned: {
      es: "La app vieja también cambia sola: hay que usarla dos veces para saber qué es ruido. Mi primera versión tenía 11 diferencias en 100 sesiones; la terminada, ninguna en 200.",
      en: "The old app also changes by itself, so you have to use it twice to know what is noise. My first version had 11 differences in 100 sessions; the finished one had none in 200.",
    },
    tags: ["Python", "PHP", "FastAPI", "Testing"],
    repoUrl: `${GITHUB_PROFILE}/twinport`,
  },
  {
    id: "headroom",
    title: "headroom",
    kind: { es: "Herramienta de desarrollo · Rendimiento", en: "Developer tool · Performance" },
    description: {
      es: "Predice cuánto mejoraría un programa asyncio si una función fuera más rápida, antes de optimizarla. Graba una corrida y la repite en un reloj simulado.",
      en: "Predicts how much an asyncio program would improve if one function were faster, before you optimize it. It records one run and replays it on a simulated clock.",
    },
    learned: {
      es: "El porcentaje de un profiler no dice cuánto ganarías. En 78 predicciones, el error medio fue de 0.5 puntos; tomar el porcentaje del profiler fallaba por 29.",
      en: "A profiler's percentage doesn't tell you what you would gain. Over 78 predictions the mean error was 0.5 points; taking the profiler's percentage was off by 29.",
    },
    tags: ["Python", "asyncio", "Profiling"],
    repoUrl: `${GITHUB_PROFILE}/headroom`,
  },
  {
    id: "by-example",
    title: "by-example",
    kind: { es: "App web · Datos", en: "Web app · Data" },
    description: {
      es: "Limpia una hoja de cálculo a partir de ejemplos: escribes cómo debe quedar una fila y encuentra la regla para las demás. Corre en el navegador, sin enviar los datos.",
      en: "Cleans a spreadsheet from examples: you write how one row should look and it finds the rule for the rest. It runs in the browser, without sending the data anywhere.",
    },
    learned: {
      es: "Lo importante es saber cuándo dudar. En 177 tareas de Microsoft que dejé apartadas, resolvió el 84% con cinco ejemplos y solo el 31% con uno.",
      en: "What matters is knowing when to doubt. On 177 Microsoft tasks I kept apart, it solved 84% with five examples and only 31% with one.",
    },
    tags: ["JavaScript", "Program synthesis", "Web Workers"],
    repoUrl: `${GITHUB_PROFILE}/by-example`,
    demoUrl: "/by-example/index.html",
  },
  {
    id: "dress-rehearsal",
    title: "Dress Rehearsal",
    kind: { es: "Herramienta de desarrollo · Bases de datos", en: "Developer tool · Databases" },
    description: {
      es: "Ensaya un cambio de Postgres en una copia con tráfico y dice cuánto tiempo pararía a los usuarios, si pierde datos y si se puede deshacer.",
      en: "Rehearses a Postgres change on a copy under traffic and says how long it would stop users, whether it loses data and whether it can be undone.",
    },
    learned: {
      es: "Un cambio que tarda poco también puede parar toda la app por el bloqueo que pide. Juzgó como esperaba 18 de 20 cambios.",
      en: "A quick change can still stop the whole app because of the lock it asks for. It judged 18 of 20 changes the way I expected.",
    },
    tags: ["Python", "PostgreSQL", "SQL"],
    repoUrl: `${GITHUB_PROFILE}/dress-rehearsal`,
  },
  {
    id: "fix-this-page",
    title: "Fix This Page",
    kind: { es: "Extensión de navegador · Accesibilidad", en: "Browser extension · Accessibility" },
    description: {
      es: "Repara webs difíciles de usar: texto sin contraste, botones sin nombre y controles que el teclado no alcanza. Todo pasa en tu navegador.",
      en: "Repairs websites that are hard to use: pale text, buttons with no name and controls the keyboard cannot reach. Everything happens in your browser.",
    },
    learned: {
      es: "Una herramienta puede comprobar que un botón tiene nombre, no que sea el correcto. En 20 páginas de plantillas públicas, los errores de axe-core bajaron de 124 a 2.",
      en: "A tool can check that a button has a name, not that it is the right one. On 20 pages from public templates, axe-core errors went from 124 to 2.",
    },
    tags: ["JavaScript", "Chrome Extension", "WCAG", "axe-core"],
    repoUrl: `${GITHUB_PROFILE}/fix-this-page`,
  },
  {
    id: "run-anything",
    title: "Run Anything",
    kind: { es: "Herramienta de desarrollo · Entornos", en: "Developer tool · Environments" },
    description: {
      es: "Le das un repositorio y averigua cómo arrancarlo: instala las librerías como eran el día del último commit, lee los errores y corrige lo que falta. No es un sandbox: ejecuta código ajeno en tu PC.",
      en: "You give it a repository and it works out how to start it: it installs the libraries as they were on the day of the last commit, reads the errors and supplies what is missing. It is not a sandbox: it runs other people's code on your PC.",
    },
    learned: {
      es: "La fecha del último commit arregla más que cualquier truco. Arrancó 15 de 16 proyectos con trampas que preparé, contra 4 sin ella. Con repositorios ajenos aún no lo he medido.",
      en: "The date of the last commit fixes more than any trick. It started 15 of 16 projects with traps I set, against 4 without it. I have not measured it on other people's repositories yet.",
    },
    tags: ["Python", "Node.js", "uv"],
  },
  {
    id: "samemachine",
    title: "Same Machine",
    kind: { es: "Herramienta de desarrollo · Diagnóstico", en: "Developer tool · Diagnosis" },
    description: {
      es: "Para el clásico \"en mi PC sí funciona\": compara dos computadoras y encuentra qué diferencia causa el fallo, corriendo el programa con grupos de cambios cada vez más pequeños. No guarda el valor de ningún secreto.",
      en: "For the classic \"it works on my machine\": it compares two computers and finds which difference causes the failure, by running the program with smaller and smaller groups of changes. It never saves the value of a secret.",
    },
    learned: {
      es: "A veces la causa solo se puede probar desde el otro lado. En 40 búsquedas simuladas nombró la causa en 33 y en 6 solo pudo listarla. Falta probarlo entre dos computadoras reales.",
      en: "Sometimes the cause can only be proved from the other side. In 40 simulated searches it named the cause in 33 and could only list it in 6. It has yet to be tried between two real computers.",
    },
    tags: ["Python", "Delta debugging", "uv"],
    repoUrl: `${GITHUB_PROFILE}/samemachine`,
  },
  {
    id: "grounded-npc",
    title: "grounded-npc",
    kind: { es: "IA en videojuegos · LLM local", en: "Game AI · Local LLM" },
    description: {
      es: "Un paquete de Unity 6 para personajes que hablan con un modelo que corre en tu PC. El modelo propone una frase y una acción; un juez revisa que sea posible, un planificador GOAP busca los pasos y cada personaje tiene su propia memoria. Incluye una demo jugable para Windows.",
      en: "A Unity 6 package for characters that talk using a model running on your own PC. The model proposes a line and an action; a judge checks that it's possible, a GOAP planner finds the steps and each character has its own memory. It includes a playable Windows demo.",
    },
    learned: {
      es: "El modelo propone y el juego decide. Con qwen3.5 9B y 20 pedidos que aparté antes de ajustar, tres veces cada uno, cumplió 21 de 30 y no cambió nada indebido en los otros 30. Respuesta completa: 1.12 s de mediana en mi laptop.",
      en: "The model proposes and the game decides. With qwen3.5 9B and 20 requests I set apart before tuning, three times each, it did 21 of 30 and changed nothing it shouldn't in the other 30. Whole reply: 1.12 s median on my laptop.",
    },
    tags: ["Unity 6", "C#", "GOAP", "Ollama", "BM25"],
    repoUrl: `${GITHUB_PROFILE}/grounded-npc`,
    demoUrl: `${GITHUB_PROFILE}/grounded-npc/releases/latest`,
  },
  {
    id: "aula-lm",
    title: "aula-lm",
    kind: { es: "LoRA y evaluación · Español", en: "LoRA and evaluation · Spanish" },
    description: {
      es: "Qwen2.5 1.5B ajustado con LoRA para ayudar a estudiantes en español, contra el original con la misma evaluación. Los planes que respetan los días libres subieron de 58% a 96%, pero siguió peor las instrucciones generales: según las reglas que fijé antes de entrenar, no es mejor.",
      en: "Qwen2.5 1.5B fine-tuned with LoRA to help students in Spanish, against the original with the same evaluation. Plans that respect the free days went from 58% to 96%, but it got worse at following general instructions: by the rules I set before training, it is not better.",
    },
    learned: {
      es: "Especializar tiene un precio. Seguir instrucciones generales (IFEval) bajó de 33.1% a 25.1%, sobre todo las de formato. Sin una prueba fuera de mi tarea, habría publicado solo la mejora.",
      en: "Specializing has a price. Following general instructions (IFEval) fell from 33.1% to 25.1%, mostly the ones about format. Without a test outside my task, I would have published only the gain.",
    },
    tags: ["PyTorch", "LoRA", "PEFT", "Evals", "GGUF", "Ollama"],
    repoUrl: `${GITHUB_PROFILE}/aula-lm`,
  },
  {
    id: "cuentista",
    title: "cuentista",
    kind: { es: "LLM desde cero · Español", en: "LLM from scratch · Spanish" },
    description: {
      es: "Un modelo de lenguaje pequeño que escribe cuentos en español, sin pesos preentrenados: mi tokenizador, mi transformer en PyTorch, 143 libros de dominio público y un entrenamiento de 150 minutos en GitHub Actions. Se exporta a GGUF y lo corre bare-llm, mi motor en C++.",
      en: "A small language model that writes stories in Spanish, with no pretrained weights: my tokenizer, my PyTorch transformer, 143 public-domain books and a 150-minute training run on GitHub Actions. It exports to GGUF and runs on bare-llm, my C++ engine.",
    },
    learned: {
      es: "Entrenar y servir son dos programas que deben coincidir: bare-llm y PyTorch dan el mismo token más probable en 52 de 52 posiciones. Perplejidad 75.5 en libros que no vio, contra 1,109 de la línea base.",
      en: "Training and serving are two programs that must agree: bare-llm and PyTorch give the same most likely token in 52 of 52 positions. Perplexity 75.5 on books it never saw, against 1,109 for the baseline.",
    },
    tags: ["PyTorch", "Transformer", "Tokenizer", "GGUF", "C++"],
    repoUrl: `${GITHUB_PROFILE}/cuentista`,
    demoUrl: "/cuentista/index.html",
  },
  {
    id: "dreamcart",
    title: "dreamcart",
    kind: { es: "Experimento · Modelo del mundo", en: "Experiment · World model" },
    description: {
      es: "Un juego sin código de juego: una red neuronal miró 200 mil cuadros de un Breakout y aprendió a dibujar el siguiente a partir de los 4 anteriores y del botón que tocas. Se juega en el navegador junto al juego real para ver dónde se equivoca.",
      en: "A game with no game code: a neural network watched 200,000 frames of Breakout and learned to draw the next one from the last four and the button you press. It plays in the browser next to the real game, so you can see where it goes wrong.",
    },
    learned: {
      es: "Un modelo que solo copia cuadros reales se derrumba con sus propios errores: la pelota aguantaba 2 pasos. Entrenarlo sobre lo que él mismo dibuja la llevó a 17. La paleta todavía se deshace.",
      en: "A model that only copies real frames collapses on its own mistakes: the ball lasted 2 steps. Training it on what it draws itself took that to 17. The paddle still falls apart.",
    },
    tags: ["PyTorch", "World model", "ONNX", "WebAssembly", "Game AI"],
    repoUrl: `${GITHUB_PROFILE}/dreamcart`,
    demoUrl: "https://cxnieto.github.io/dreamcart/",
  },
  {
    id: "nodo",
    title: "Nodo",
    kind: { es: "App de escritorio · Launcher", en: "Desktop app · Launcher" },
    description: {
      es: "El lugar para instalar, actualizar y abrir mis once juegos y mis programas. Comprueba cada descarga con su huella SHA-256, sigue desde donde quedó si se corta internet y trae un servidor MCP para que un agente lo maneje. Las pruebas automáticas corren en Windows; todavía no lo ha usado nadie más.",
      en: "The place to install, update and open my eleven games and my programs. It checks every download against its SHA-256, carries on where it stopped if the connection drops, and has an MCP server so an agent can drive it. The automated tests run on Windows; nobody else has used it yet.",
    },
    learned: {
      es: "Una actualización fallida no puede dejarte sin el juego: la versión nueva entra solo cuando está completa y comprobada.",
      en: "A failed update must not leave you without the game: the new version only goes in once it is complete and checked.",
    },
    tags: ["Electron", "TypeScript", "React", "MCP"],
    repoUrl: `${GITHUB_PROFILE}/nodo`,
  },
  {
    id: "lienzo",
    title: "Lienzo",
    kind: { es: "App web · Editor de imágenes", en: "Web app · Image editor" },
    description: {
      es: "Un editor de fotos por capas que corre en el navegador: máscaras, 16 modos de mezcla, archivos PSD, quitar el fondo con una red neuronal en el equipo y órdenes escritas en español o inglés. Las fotos no salen del dispositivo.",
      en: "A layered photo editor that runs in the browser: masks, 16 blend modes, PSD files, background removal with a neural network on the device, and written orders in Spanish or English. Photos never leave the device.",
    },
    learned: {
      es: "Entender órdenes no siempre pide un LLM: unas reglas entendieron 45 de 50 frases que no habían visto. Las escribió una IA, no usuarios.",
      en: "Understanding orders does not always need an LLM: a set of rules understood 45 of 50 phrases it had not seen. An AI wrote them, not users.",
    },
    tags: ["TypeScript", "Canvas", "ONNX", "PWA"],
    repoUrl: `${GITHUB_PROFILE}/lienzo`,
    demoUrl: "https://cxnieto.github.io/lienzo/",
  },
  {
    id: "surco",
    title: "Surco",
    kind: { es: "App web · Música sin anuncios", en: "Web app · Music without ads" },
    description: {
      es: "Un reproductor que escucha tus canciones y dibuja un mapa donde las que suenan parecido quedan cerca: trazas una línea y sale una lista. También trae doce canciones originales, música libre, radio y podcasts, sin anuncios.",
      en: "A player that listens to your songs and draws a map where the ones that sound alike end up close: draw a line and it becomes a playlist. It also has twelve original songs, free music, radio and podcasts, without ads.",
    },
    learned: {
      es: "Un detector de tempo suele acertar el doble o la mitad: 38 de 48 exactos, y 47 si eso cuenta. Se midió con canciones generadas, no con música real.",
      en: "A tempo detector often finds double or half: 38 of 48 exact, and 47 if that counts. It was measured on generated songs, not on real music.",
    },
    tags: ["TypeScript", "Web Audio", "DSP", "PWA"],
    repoUrl: `${GITHUB_PROFILE}/surco`,
    demoUrl: "https://cxnieto.github.io/surco/",
  },
  {
    id: "legible",
    title: "legible",
    kind: { es: "Librería · Lectura de escaneos", en: "Library · Reading scans" },
    description: {
      es: "Saca el texto de fotocopias y fotos de documentos impresos, en español e inglés, sin mandarlos a ninguna nube. Endereza la hoja, ordena los renglones y conserva las tildes. La usan contract-diff, study-tutor, invoice-lens y Criba. No lee letra a mano.",
      en: "Takes the text out of photocopies and photos of printed documents, in Spanish and English, without sending them to any cloud. It straightens the sheet, orders the lines and keeps the accents. contract-diff, study-tutor, invoice-lens and Criba use it. It does not read handwriting.",
    },
    learned: {
      es: "Reconocer letras es la mitad del trabajo; la otra es el orden y el giro de la hoja. En 70 páginas que generé falló en el 0.31% de las letras, contra 13.22% de Tesseract y 21.22% de RapidOCR sin ajustar. Falta medirlo con papeles reales.",
      en: "Recognizing letters is half of the work; the other half is the order and the angle of the sheet. On 70 pages that I generated it got 0.31% of the letters wrong, against 13.22% for Tesseract and 21.22% for RapidOCR as they come. It is still to be measured on real paper.",
    },
    tags: ["Python", "OCR", "ONNX", "NumPy"],
    repoUrl: `${GITHUB_PROFILE}/legible`,
  },
  {
    id: "llavero",
    title: "Llavero",
    kind: { es: "App de escritorio · Llaves y contraseñas", en: "Desktop app · Keys and passwords" },
    description: {
      es: "Un solo lugar cifrado para claves de API, contraseñas y códigos de 6 dígitos. Busca en la PC las claves que quedaron sueltas en archivos y se puede abrir con la huella del celular. Es un proyecto propio sin auditoría externa.",
      en: "One encrypted place for API keys, passwords and 6-digit codes. It looks across the PC for keys left lying in files, and it can be opened with the fingerprint of the phone. It is my own project, with no outside audit.",
    },
    learned: {
      es: "En seguridad, lo que más pesa es decir los límites: se probó con un celular simulado, así que nadie debería guardar ahí su única copia.",
      en: "In security, saying the limits matters most: it was tested with a simulated phone, so nobody should keep their only copy there.",
    },
    tags: ["Electron", "JavaScript", "Cryptography", "WebAuthn"],
    repoUrl: `${GITHUB_PROFILE}/llavero`,
  },
  {
    id: "criba",
    title: "Criba",
    kind: { es: "App local · Limpieza de nubes", en: "Local app · Cloud cleanup" },
    description: {
      es: "Encuentra duplicados, versiones viejas, fotos parecidas y basura entre tu PC, OneDrive, Google Drive y las cuentas de tu familia. Abre los documentos y dice qué cambió entre uno y otro. Tú marcas y todo va a la papelera. Todavía no se ha probado con cuentas reales.",
      en: "Finds copies, old versions, similar photos and junk across your PC, OneDrive, Google Drive and the accounts of your family. It opens the documents and says what changed between them. You mark, and everything goes to the trash. Not tried on real accounts yet.",
    },
    learned: {
      es: "Para borrar no basta con lo que se vio al revisar: justo antes de mover, vuelve a leer el archivo y comprueba que queda otra copia. En 460 revisiones simuladas, 290 con la conexión fallando, nunca se perdió la última.",
      en: "To delete, what was seen during the scan is not enough: right before moving, it reads the file again and checks that another copy stays. In 460 simulated cleanups, 290 of them with a failing connection, the last copy was never lost.",
    },
    tags: ["Python", "rclone", "SQLite", "Perceptual hash"],
    repoUrl: `${GITHUB_PROFILE}/criba`,
  },
  {
    id: "ganga",
    title: "Ganga",
    kind: { es: "Extensión de Chrome · Precios", en: "Chrome extension · Prices" },
    description: {
      es: "Dice si los descuentos de tu lista de Amazon son de verdad, con el precio que cada producto tuvo antes, y calcula cuánto cuesta puesto en Panamá. Se probó con páginas inventadas, no con el sitio real.",
      en: "Tells you if the discounts on your Amazon list are real, using what each product cost before, and works out its price delivered to Panama. Tested on made-up pages, not on the live site.",
    },
    learned: {
      es: "Reconocer el mismo producto en otra tienda es lo difícil. Prefiere callar: en 25 títulos nuevos acertó 21, dejó pasar 3 y confundió 1. Los títulos los escribió una IA.",
      en: "Recognizing the same product in another store is the hard part. It would rather stay quiet: on 25 new titles it got 21 right, missed 3 and mixed up 1. An AI wrote the titles.",
    },
    tags: ["JavaScript", "Chrome Extension", "RSS"],
    repoUrl: `${GITHUB_PROFILE}/ganga`,
  },
  {
    id: "telar",
    title: "Telar",
    kind: { es: "App de escritorio · Editor de código con IA", en: "Desktop app · Code editor with AI" },
    description: {
      es: "Un editor de código para Windows hecho desde cero, con depurador, Git, cuadernos de Python y un agente que muestra cada cambio antes de guardarlo. Se conecta a Ollama, a APIs de LLM y a herramientas MCP. Primera versión: las pruebas automáticas corrieron en Linux y la IA, contra un servidor simulado.",
      en: "A code editor for Windows built from scratch, with a debugger, Git, Python notebooks and an agent that shows every change before saving it. It connects to Ollama, LLM APIs and MCP tools. First version: the automated tests ran on Linux, and the AI against a simulated server.",
    },
    learned: {
      es: "Un protocolo común no garantiza el mismo comportamiento: gdb arranca el programa apenas recibe la orden de lanzarlo, así que los puntos de pausa tienen que ir antes.",
      en: "A shared protocol doesn't guarantee the same behavior: gdb starts the program as soon as it gets the launch request, so breakpoints have to be sent before it.",
    },
    tags: ["Electron", "TypeScript", "React", "MCP", "LSP", "Ollama"],
    repoUrl: `${GITHUB_PROFILE}/telar`,
  },
  {
    id: "code-atlas",
    title: "code-atlas",
    kind: { es: "Herramienta de desarrollo · Análisis de código", en: "Developer tool · Code analysis" },
    description: {
      es: "Mapa de un proyecto de Python para el primer día: qué llama a qué, qué pruebas correr si cambias una función y por dónde empezar a leer. Un modelo local puede explicar cada parada, y se descarta si nombra algo que no existe.",
      en: "A map of a Python project for your first day: what calls what, which tests to run if you change a function, and where to start reading. A local model can explain each stop, and the note is dropped if it names something that does not exist.",
    },
    learned: {
      es: "Comprobar el análisis estático contra lo que de verdad corre: en 11 de mis repos, trazando sus propias pruebas, el mapa encontró 821 de 946 llamadas reales.",
      en: "Check static analysis against what really runs: on 11 of my repos, tracing their own tests, the map found 821 of 946 real calls.",
    },
    tags: ["Python", "AST", "Call graph", "LLM", "Ollama"],
    repoUrl: `${GITHUB_PROFILE}/code-atlas`,
  },
  {
    id: "class-scribe",
    title: "class-scribe",
    kind: { es: "App local · Clases y reuniones", en: "Local app · Classes and meetings" },
    description: {
      es: "De la grabación o la transcripción de una clase o reunión saca tareas con su responsable, fechas de examen y entrega, decisiones y lo que el profesor remarcó, cada cosa con su minuto. Las fechas van a un archivo de calendario.",
      en: "From the recording or transcript of a class or meeting it pulls tasks and owners, exam and delivery dates, decisions and what the teacher stressed, each with its minute. Deadlines go to a calendar file.",
    },
    learned: {
      es: "Guardar un conjunto que nunca toco: mis reglas acertaban 27 de 27 en las transcripciones con las que las ajusté y 6 de 11 en las nuevas. Con un modelo de 7B que solo puede señalar oraciones, 8 de 11.",
      en: "Keep a set I never tune on: my rules got 27 of 27 on the transcripts I tuned them with and 6 of 11 on new ones. With a 7B model that can only point at sentences, 8 of 11.",
    },
    tags: ["Python", "Whisper", "LLM", "NLP", "iCalendar"],
    repoUrl: `${GITHUB_PROFILE}/class-scribe`,
  },
  {
    id: "contract-diff",
    title: "contract-diff",
    kind: { es: "IA aplicada · Documentos legales", en: "Applied AI · Legal documents" },
    description: {
      es: "Compara dos versiones de un contrato cláusula por cláusula, aunque estén en papel escaneado, y marca lo que importa: montos, plazos, fechas, quién debe hacer qué y montos en letras que no coinciden con los números. Un modelo local resume y cada línea se comprueba.",
      en: "Compares two versions of a contract clause by clause, even on scanned paper, and flags what matters: amounts, deadlines, dates, who must do what, and amounts in words that disagree with the digits. A local model summarizes and every line is checked.",
    },
    learned: {
      es: "Un modelo pequeño escribe resúmenes que suenan bien y ponen el cambio en la cláusula equivocada. Mi control descartó 44 de 62 líneas del modelo de 1.5B y 1 de 24 del de 7B.",
      en: "A small model writes summaries that sound right and put the change under the wrong clause. My check dropped 44 of 62 lines from the 1.5B model and 1 of 24 from the 7B.",
    },
    tags: ["Python", "LLM", "NLP", "PDF", "Ollama"],
    repoUrl: `${GITHUB_PROFILE}/contract-diff`,
  },
  {
    id: "street-watch",
    title: "street-watch",
    kind: { es: "IA aplicada · Ciudad", en: "Applied AI · City" },
    description: {
      es: "Reportes de calles dañadas en Panamá: revisa si la foto sirve, quita la ubicación antes de publicarla, detecta si el problema ya está reportado y arma una lista de qué arreglar primero con sus razones. Nació de mi proyecto VíaAlerta.",
      en: "Damaged-street reports in Panama: checks whether the photo is usable, strips its location before publishing, detects repeats and builds a list of what to fix first with its reasons. It grew out of my VíaAlerta project.",
    },
    learned: {
      es: "Mis reglas leían la calle por las mayúsculas y fallaban casi siempre con \"via españa\" en minúsculas: 5 de 43. Un modelo de 7B, obligado a copiar del texto, llegó a 37 de 43.",
      en: "My rules read the street by its capitals and nearly always missed \"via españa\" in lowercase: 5 of 43. A 7B model, forced to copy from the text, got 37 of 43.",
    },
    tags: ["Python", "FastAPI", "Computer vision", "LLM", "SQLite"],
    repoUrl: `${GITHUB_PROFILE}/street-watch`,
  },
  {
    id: "study-tutor",
    title: "study-tutor",
    kind: { es: "App local · Estudio", en: "Local app · Study" },
    description: {
      es: "Convierte los PDF, las fotos y las fotocopias de una materia en guía, tarjetas con su página y un repaso diario con repetición espaciada. Corre en tu computadora, sin cuenta y sin internet.",
      en: "Turns the PDFs, photos and photocopies of a course into a guide, cards with their page and a daily review with spaced repetition. It runs on your computer, without an account and without internet.",
    },
    learned: {
      es: "Leer las respuestas del modelo, no solo contarlas: una tarjeta falsa pasó mi control de citas porque usaba las mismas palabras al revés. Ahora siempre se ve la frase original.",
      en: "Read what the model answers, don't just count it: a false card passed my quote check because it used the same words the other way round. Now the original sentence is always shown.",
    },
    tags: ["Python", "FastAPI", "SQLite", "FSRS", "Ollama"],
    repoUrl: `${GITHUB_PROFILE}/study-tutor`,
  },
  {
    id: "toolgate",
    title: "toolgate",
    kind: { es: "IA aplicada · Seguridad de agentes", en: "Applied AI · Agent security" },
    description: {
      es: "Capa de políticas entre un agente y sus herramientas, como librería o como proxy de cualquier servidor MCP. Frena la inyección de prompts revisando de dónde salió cada argumento, no adivinando si un texto parece malicioso.",
      en: "Policy layer between an agent and its tools, as a library or as a proxy for any MCP server. It stops prompt injection by checking where each argument came from, not by guessing whether a text looks malicious.",
    },
    learned: {
      es: "Preguntar por todo no es seguridad. En mis 48 escenarios frena 22 de 24 ataques, igual que preguntar siempre, con 5 interrupciones en vez de 20.",
      en: "Asking about everything isn't security. In my 48 scenarios it stops 22 of 24 attacks, the same as always asking, with 5 interruptions instead of 20.",
    },
    tags: ["Python", "MCP", "Prompt injection", "TOML", "pytest"],
    repoUrl: `${GITHUB_PROFILE}/toolgate`,
  },
  {
    id: "cited-rag",
    title: "cited-rag",
    kind: { es: "IA aplicada · RAG", en: "Applied AI · RAG" },
    description: {
      es: "Preguntas en español o inglés sobre una carpeta de Markdown. Combina BM25 y embeddings, cita las líneas que usó, quita las frases que no puede respaldar y avisa cuando la respuesta no está.",
      en: "Questions in English or Spanish about a folder of Markdown. It combines BM25 and embeddings, cites the lines it used, removes the sentences it can't back up and says when the answer isn't there.",
    },
    learned: {
      es: "Mi primera búsqueda híbrida era peor que usar solo embeddings. Medirla en dos idiomas mostró por qué, y el acierto en el primer resultado subió de 0.52 a 0.67.",
      en: "My first hybrid search was worse than embeddings alone. Measuring it in two languages showed why, and first-result accuracy went from 0.52 to 0.67.",
    },
    tags: ["Python", "RAG", "Embeddings", "ONNX", "SQLite", "FastAPI"],
    repoUrl: `${GITHUB_PROFILE}/cited-rag`,
  },
  {
    id: "unity-lens",
    title: "unity-lens",
    kind: { es: "IA aplicada · MCP", en: "Applied AI · MCP" },
    description: {
      es: "Servidor MCP que deja a Claude o a cualquier cliente LLM leer y revisar un proyecto de Unity: 8 reglas que respetan su configuración real, búsqueda BM25 en la documentación de cada arreglo y explicaciones con un modelo local vía Ollama.",
      en: "MCP server that lets Claude or any LLM client read and review a Unity project: 8 rules that respect its real settings, BM25 search over each fix's docs and explanations from a local model through Ollama.",
    },
    learned: {
      es: "Medir antes de confiar: en mis propios juegos la primera versión dio 7 falsos positivos de 9, y las evaluaciones guiaron el arreglo.",
      en: "Measure before trusting: on my own games the first version had 7 false positives out of 9, and the evals guided the fix.",
    },
    tags: ["Python", "MCP", "Ollama", "BM25", "pytest"],
    repoUrl: `${GITHUB_PROFILE}/unity-lens`,
  },
  {
    id: "evalgate",
    title: "evalgate",
    kind: { es: "IA aplicada · Evals", en: "Applied AI · Evals" },
    description: {
      es: "Pruebas de regresión para prompts y modelos. Corre los mismos casos antes y después de un cambio, separa una caída real del ruido y frena el CI solo cuando hay evidencia.",
      en: "Regression tests for prompts and models. It runs the same cases before and after a change, tells a real drop from noise and fails CI only when there is evidence.",
    },
    learned: {
      es: "Un CI que falla ante cualquier bajada se equivoca la mitad de las veces. Con estadística pareada, las falsas alarmas bajan de 49% a 4% con 100 casos.",
      en: "A CI that fails on any drop is wrong half of the time. With paired statistics, false alarms go from 49% to 4% with 100 cases.",
    },
    tags: ["Python", "Evals", "CI", "Ollama", "SQLite"],
    repoUrl: `${GITHUB_PROFILE}/evalgate`,
  },
  {
    id: "invoice-lens",
    title: "invoice-lens",
    kind: { es: "IA aplicada · Documentos", en: "Applied AI · Documents" },
    description: {
      es: "Lee facturas de Panamá, en PDF o escaneadas, y las convierte en datos validados: ITBMS, RUC, sumas y duplicados. Primero reglas, luego un modelo opcional, y lo que no se puede comprobar va a una página de revisión.",
      en: "Reads invoices from Panama, as PDF or scans, into validated data: ITBMS, RUC, sums and duplicates. Rules first, then an optional model, and what can't be proved goes to a review page.",
    },
    learned: {
      es: "Lo importante no es leer todo, sino no aprobar algo mal. En 240 facturas sintéticas, las 80 que las reglas no entendieron fueron a revisión y ninguna se aprobó con error.",
      en: "What matters isn't reading everything, it's not approving something wrong. Out of 240 synthetic invoices, the 80 that the rules didn't understand went to review and none was approved with an error.",
    },
    tags: ["Python", "FastAPI", "LLM", "PDF", "SQLite"],
    repoUrl: `${GITHUB_PROFILE}/invoice-lens`,
  },
  {
    id: "agent-arena",
    title: "agent-arena",
    kind: { es: "IA aplicada · IA de juegos", en: "Applied AI · Game AI" },
    description: {
      es: "Máquina de estados, behavior tree, utility, GOAP, MCTS y un LLM juegan el mismo juego táctico. Un visor en el navegador muestra cada partida y qué estaba pensando cada agente.",
      en: "State machine, behavior tree, utility, GOAP, MCTS and an LLM play the same tactics game. A browser viewer shows each match and what every agent was thinking.",
    },
    learned: {
      es: "Mirar hacia adelante le gana a las reglas escritas a mano: MCTS ganó el 83% de sus partidas. El LLM era diminuto (135M) y falló la jugada en 89% de sus turnos.",
      en: "Looking ahead beats hand-written rules: MCTS won 83% of its games. The LLM was tiny (135M) and failed to give a legal move in 89% of its turns.",
    },
    tags: ["TypeScript", "MCTS", "GOAP", "LLM", "Vite"],
    repoUrl: `${GITHUB_PROFILE}/agent-arena`,
    demoUrl: "https://cxnieto.github.io/agent-arena/",
  },
  {
    id: "durable-agent",
    title: "durable-agent",
    kind: { es: "IA aplicada · Agentes confiables", en: "Applied AI · Reliable agents" },
    description: {
      es: "Si el proceso muere justo después de reembolsar un pedido, ¿el agente reembolsa dos veces? Esta librería sin dependencias retoma el trabajo donde quedó y, si no puede saber qué pasó, le pregunta a una persona.",
      en: "If the process dies right after refunding an order, does the agent refund twice? This library without dependencies continues where it was and, when it can't know what happened, asks a person.",
    },
    learned: {
      es: "Lo difícil es el paso que quedó a medias. Maté al agente en sus 40 puntos posibles: empezar de nuevo repitió algo en 26 casos, y durable-agent en ninguno.",
      en: "The hard part is the step left halfway. I killed the agent at its 40 possible points: starting again repeated something in 26 cases, and durable-agent in none.",
    },
    tags: ["Python", "Agents", "SQLite", "Fault injection"],
    repoUrl: `${GITHUB_PROFILE}/durable-agent`,
  },
  {
    id: "intent-router",
    title: "intent-router",
    kind: { es: "Machine learning · NLP", en: "Machine learning · NLP" },
    description: {
      es: "Un clasificador entrenado que decide en unos 3 ms si una orden de voz es una acción conocida o necesita un LLM. Nació de las reglas de NEO y sabe decir cuándo no está seguro.",
      en: "A trained classifier that decides in about 3 ms whether a voice command is a known action or needs an LLM. It comes from the rules of NEO and can say when it isn't sure.",
    },
    learned: {
      es: "Saber cuándo no actuar vale más que acertar siempre: con 180 frases, las reglas hicieron 16 acciones equivocadas, un LLM de 7B hizo 28 y el clasificador 2.",
      en: "Knowing when not to act is worth more than always guessing: on 180 phrases, the rules did 16 wrong actions, a 7B LLM did 28 and the classifier 2.",
    },
    tags: ["Python", "NumPy", "Embeddings", "Calibration", "ONNX"],
    repoUrl: `${GITHUB_PROFILE}/intent-router`,
  },
  {
    id: "bare-llm",
    title: "bare-llm",
    kind: { es: "C++ · Inferencia de LLM", en: "C++ · LLM inference" },
    description: {
      es: "Un modelo de lenguaje funcionando desde cero en unas 1,300 líneas de C++20, sin librerías: lee el archivo GGUF, separa el texto en tokens, ejecuta el transformer y escribe la respuesta.",
      en: "A language model running from scratch in about 1,300 lines of C++20, with no libraries: it reads the GGUF file, splits the text into tokens, runs the transformer and writes the answer.",
    },
    learned: {
      es: "Que el texto suene bien no prueba nada, así que comparo cada token con una referencia: coincide en 350 de 350 posiciones con SmolLM2 y en 309 de 309 con Qwen2.5 1.5B. llama.cpp sigue siendo unas 6 veces más rápido.",
      en: "Text that sounds right proves nothing, so I compare every token with a reference: it matches in 350 of 350 positions with SmolLM2 and 309 of 309 with Qwen2.5 1.5B. llama.cpp is still about 6 times faster.",
    },
    tags: ["C++20", "Transformer", "GGUF", "Qwen2.5", "CMake"],
    repoUrl: `${GITHUB_PROFILE}/bare-llm`,
  },
  {
    id: "ask-sql",
    title: "ask-sql",
    kind: { es: "IA aplicada · Datos", en: "Applied AI · Data" },
    description: {
      es: "Preguntas en español o inglés a una base de datos. El modelo escribe el SQL, la propia base rechaza lo que no sea una lectura segura y la consulta siempre queda a la vista.",
      en: "Questions in Spanish or English to a database. The model writes the SQL, the database itself refuses anything that isn't a safe read, and the query is always visible.",
    },
    learned: {
      es: "Enseñarle al modelo los valores de las columnas sumó más que usar uno más grande: de 20 a 33 aciertos en 40. Y mis pruebas de ataque encontraron una fuga real con NATURAL JOIN.",
      en: "Showing the model the values of the columns helped more than a bigger one: from 20 to 33 right out of 40. And my attack tests found a real leak with NATURAL JOIN.",
    },
    tags: ["Python", "LLM", "SQLite", "Security", "Evals"],
    repoUrl: `${GITHUB_PROFILE}/ask-sql`,
  },
  {
    id: "llm-relay",
    title: "llm-relay",
    kind: { es: "IA aplicada · Infraestructura", en: "Applied AI · Infrastructure" },
    description: {
      es: "Una puerta de entrada a las APIs de modelos: si un proveedor falla prueba el siguiente, respeta un presupuesto diario, reutiliza respuestas y muestra en un panel lo que costó cada llamada.",
      en: "A gateway to model APIs: if a provider fails it tries the next one, it keeps a daily budget, reuses answers and shows in a panel what every call cost.",
    },
    learned: {
      es: "Un límite de gasto solo sirve si aguanta muchas llamadas a la vez: con 200 simultáneas y proveedores simulados, el gasto quedó en $0.0198 de $0.0200.",
      en: "A spending limit only works if it holds with many calls at once: with 200 at a time and simulated providers, the spend stayed at $0.0198 of $0.0200.",
    },
    tags: ["Python", "FastAPI", "Streaming", "Observability"],
    repoUrl: `${GITHUB_PROFILE}/llm-relay`,
  },
  {
    id: "cross-games",
    title: "Cross-Games",
    kind: { es: "Full-stack · tiempo real", en: "Full-stack · real-time" },
    description: {
      es: "Red social para gamers: chats y grupos, foros con votos, feed, stories de 24 h, presencia en vivo, moderación e integración con Steam. La demo corre el servidor real, con su base de datos, dentro de tu navegador; la gente que contesta es inventada.",
      en: "Social network for gamers: chats and groups, voted forums, feed, 24-hour stories, live presence, moderation and Steam integration. The demo runs the real server, database included, inside your browser; the people who answer are made up.",
    },
    learned: {
      es: "Arquitectura en capas (rutas → servicio → repositorio), SQL parametrizado sin ORM y migraciones idempotentes.",
      en: "Layered architecture (routes → service → repo), parameterized SQL without an ORM and idempotent migrations.",
    },
    tags: ["TypeScript", "Fastify", "Socket.IO", "Postgres", "React 19", "Zod"],
    repoUrl: `${GITHUB_PROFILE}/cross-games`,
    demoUrl: "/cross-games/index.html",
  },
  {
    id: "bytequest",
    title: "ByteQuest",
    kind: { es: "Juego educativo · Python y C++", en: "Learning game · Python and C++" },
    description: {
      es: "Aprende Python y C++ escribiendo código de verdad sobre un mapa de 17 mundos: 208 niveles y 556 ejercicios, desde el primer print hasta hilos y un roguelike. Reconoce los errores comunes, los explica y te los vuelve a preguntar otro día.",
      en: "Learn Python and C++ by writing real code on a map of 17 worlds: 208 levels and 556 exercises, from the first print to threads and a roguelike. It recognizes common mistakes, explains them and asks you again another day. The game is in Spanish.",
    },
    learned: {
      es: "El compilador de C++ para navegador no traía excepciones, así que construí esa parte de LLVM con el mismo compilador. Ahora cada solución del curso pasa también en la web, menos las que usan hilos.",
      en: "The C++ compiler for browsers came without exceptions, so I built that part of LLVM with the same compiler. Now every solution of the course passes on the web too, except the ones that use threads.",
    },
    tags: ["TypeScript", "React 19", "WebAssembly", "Electron", "SQLite"],
    demoUrl: "/bytequest/index.html",
  },
  {
    id: "mini-twitter-php",
    title: "Mini Twitter",
    kind: { es: "Web · back-end", en: "Web · back-end" },
    description: {
      es: "Microblogging con registro, sesiones, posts de 140 caracteres y feeds global y propio.",
      en: "Microblogging with sign-up, sessions, 140-character posts and global and personal feeds.",
    },
    learned: {
      es: "Autenticación con sesiones, consultas preparadas con PDO y un CRUD completo de punta a punta.",
      en: "Session-based auth, PDO prepared statements and a full end-to-end CRUD.",
    },
    tags: ["PHP 8", "PDO", "MySQL", "JavaScript"],
    repoUrl: `${GITHUB_PROFILE}/mini-twitter-php`,
    demoUrl: "/mini-twitter/index.html",
  },
  {
    id: "mallow-mogul",
    title: "Mallow Mogul",
    kind: { es: "Juego · Unity", en: "Game · Unity" },
    description: {
      es: "Idle clicker de malvaviscos: tocas, compras mejoras y edificios, y sigues ganando hasta 8 horas con el juego cerrado. Fue la base de Boomasaur, donde sigo esta idea.",
      en: "Marshmallow idle clicker: you tap, buy upgrades and buildings, and keep earning for up to 8 hours with the game closed. It was the base for Boomasaur, where I carry on with this idea.",
    },
    learned: {
      es: "Empezó como un proyecto más pequeño, Malva Clicker, y creció por partes: economía, ganancias sin conexión y guardado automático.",
      en: "It started as a smaller project, Malva Clicker, and grew in parts: economy, offline earnings and autosave.",
    },
    tags: ["Unity 6", "C#", "URP"],
  },
];

export interface LearningItem {
  status: "now" | "next";
  title: L;
  detail: L;
}

export const learning: LearningItem[] = [
  {
    status: "now",
    title: { es: "NEO 2.0: medirlo con voz real", en: "NEO 2.0: measuring it with a real voice" },
    detail: {
      es: "La beta ya está programada. Falta medir su latencia y sus respuestas con mis apuntes en mi PC.",
      en: "The beta is built. Its latency and its answers from my notes are still to be measured on my PC.",
    },
  },
  {
    status: "next",
    title: { es: "Matemática para ML", en: "Math for ML" },
    detail: {
      es: "Álgebra lineal y probabilidad para entender los modelos, no solo usarlos.",
      en: "Linear algebra and probability to understand models, not just use them.",
    },
  },
];

export interface ExperienceItem {
  role: L;
  org: string;
  period: L;
  points: L[];
  link?: { label: string; url: string };
}

export const experience: ExperienceItem[] = [
  {
    role: { es: "Junior Developer", en: "Junior Developer" },
    org: "LUGANI S.A",
    period: { es: "Mar 2023 – presente · Medio tiempo", en: "Mar 2023 – present · Part-time" },
    points: [
      {
        es: "Mantengo y mejoro sistemas en producción: busco la causa de los fallos y los corrijo sin romper lo demás.",
        en: "Maintain and improve production systems: find the root cause of failures and fix them without breaking the rest.",
      },
      {
        es: "Pruebas funcionales y validación de versiones junto a desarrolladores senior en una consultora.",
        en: "Functional testing and release validation alongside senior developers in a consulting firm.",
      },
    ],
  },
  {
    role: { es: "Lead Programmer, \"No Time To Do\"", en: "Lead Programmer, \"No Time To Do\"" },
    org: "Latin American Game Jam",
    period: { es: "9 días · equipo de 3 · 100+ participantes", en: "9 days · team of 3 · 100+ participants" },
    points: [
      {
        es: "Mecánicas y lógica principal de un juego completo publicado en itch.io.",
        en: "Core mechanics and logic of a complete game published on itch.io.",
      },
    ],
    link: { label: "itch.io", url: "https://ryquedev.itch.io/no-time-to-do" },
  },
  {
    role: { es: "Presidente del Consejo Estudiantil", en: "Student Council President" },
    org: "UIPR · Recinto de Panamá",
    period: { es: "Ago 2025 – Ago 2026", en: "Aug 2025 – Aug 2026" },
    points: [
      {
        es: "Enlace entre estudiantes y administración; coordinación de equipos e iniciativas.",
        en: "Liaison between students and administration; led teams and initiatives.",
      },
    ],
  },
  {
    role: { es: "B.S. Diseño y Desarrollo de Videojuegos", en: "B.S. Video Game Design & Development" },
    org: "Universidad Interamericana de Puerto Rico · Panamá",
    period: { es: "GPA 3.90 · Dean's List · Honors Program", en: "GPA 3.90 · Dean's List · Honors Program" },
    points: [
      {
        es: "Estructuras de datos, POO en C++, bases de datos, programación web e IA para videojuegos (behavior trees, GOAP, HTN, cadenas de Markov).",
        en: "Data structures, C++ OOP, databases, web programming and AI for video games (behavior trees, GOAP, HTN, Markov chains).",
      },
    ],
  },
];

export interface StackGroup {
  title: L;
  items: { name: string | L; ai?: boolean }[];
}

export const stack: StackGroup[] = [
  {
    title: { es: "IA aplicada", en: "Applied AI" },
    items: [
      { name: "Python", ai: true },
      { name: "Ollama", ai: true },
      { name: { es: "LLMs locales", en: "Local LLMs" }, ai: true },
      { name: "faster-whisper", ai: true },
      { name: "Piper TTS", ai: true },
      { name: { es: "Agentes con herramientas", en: "Tool-using agents" }, ai: true },
      { name: "MCP", ai: true },
      { name: "RAG", ai: true },
      { name: "Embeddings", ai: true },
      { name: { es: "Evaluaciones (evals)", en: "Evals" }, ai: true },
      { name: "PyTorch", ai: true },
      { name: "LoRA", ai: true },
      { name: "ONNX", ai: true },
      { name: "Prompt design", ai: true },
    ],
  },
  {
    title: { es: "Back-end y datos", en: "Back-end & data" },
    items: [
      { name: "Node.js" },
      { name: "TypeScript", ai: true },
      { name: "Fastify" },
      { name: "FastAPI", ai: true },
      { name: "Socket.IO" },
      { name: "PostgreSQL", ai: true },
      { name: "SQLite", ai: true },
      { name: "MySQL" },
      { name: "PHP" },
    ],
  },
  {
    title: { es: "Front-end", en: "Front-end" },
    items: [{ name: "React", ai: true }, { name: "Vite" }, { name: "Tailwind" }, { name: "HTML/CSS" }],
  },
  {
    title: { es: "Fundamentos", en: "Foundations" },
    items: [{ name: "C++", ai: true }, { name: "C#" }, { name: "Unity" }, { name: { es: "Estructuras de datos", en: "Data structures" } }, { name: "Git" }, { name: "Docker", ai: true }, { name: "GitHub Actions", ai: true }],
  },
];
