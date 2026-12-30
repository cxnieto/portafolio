export type Passage = [heading: string, text: string, from: number, to: number];
export interface Library {
  /** The day the READMEs were read. */
  read: string;
  projects: { id: string; sha: string; passages: Passage[] }[];
}
export interface Hit {
  id: string;
  sha: string;
  passage: Passage;
}
export interface Answer {
  hits: Hit[];
  /** Words of the question that no README mentions. */
  missing: string[];
}

/**
 * Words that mean the same here. A question in Spanish finds a README in English through these.
 * The ones with ~ are one case of the idea: "database" finds SQLite, but "MySQL" must not.
 */
const same = `
voz, voice, speech, habla, audio, microfono, microphone
transcribir, transcripcion, transcribe, transcript, transcription, ~whisper
asistente, assistant
agente, agent, agentico, agentic
herramienta, tool, tool calling, function calling, tool use
rag, retrieval, recuperacion, retrieval augmented generation, cite, citation, cita, citar
embedding, embeddings, vector, vectorial, semantica, semantic
busqueda, buscar, buscador, search, ~bm25
modelo, model
llm, language model, modelo de lenguaje, modelos de lenguaje, large language model, ~gpt, ~ollama, ~qwen
local, locales, offline, sin internet, own pc
entrenar, entrenamiento, entrenado, train, trained, training
ajuste fino, fine tuning, finetuning, fine tune, fine tuned, ~lora, ~qlora
cuantizacion, cuantizar, quantization, quantized, ~gguf
evaluacion, evaluar, eval, evals, evaluation, evaluate, benchmark
juez, judge
medir, medicion, metrica, metric, measure, measured, measurement
prueba, probar, test, tests, testing, tested, ~pytest, ~unittest
prompt, prompts, prompting
alucinacion, alucinar, hallucination, hallucinate, made up answer, back up
base de datos, bases de datos, database, ~sql, ~sqlite, ~postgres, ~postgresql, ~mysql
servidor, server, backend, ~fastapi
api, apis, endpoint, rest api
interfaz, interface, ui, frontend, front end, ~react
web, pagina web, sitio web, website, browser, navegador
docker, contenedor, container, compose
ci, integracion continua, continuous integration, ~github actions, workflow
seguridad, seguro, security, secure, injection, sandbox
permiso, permission, approval, approve, aprobacion
contrasena, clave, password, passkey
cifrado, cifrar, encryption, encrypted, encrypt, ~aes, ~argon2
factura, recibo, invoice, receipt
contrato, contract, clausula, clause
pdf, pdfs
imagen, foto, image, photo, picture
vision, vision por computadora, computer vision, ocr, detector
video, videos
musica, music, song, cancion
juego, videojuego, game, videogame, ~unity, gameplay
multijugador, multiplayer, ~webrtc
fisica, physics
enemigo, enemy, enemies
pathfinding, ~navmesh, busqueda de caminos, ruta, route
npc, npcs, personaje, character
planificacion, planificador, planner, planning, ~goap
memoria, memory
concurrencia, concurrente, concurrency, concurrent, paralelo, parallel, thread, hilo
caida, cae, caerse, turn off, fallo, falla, crash, crashes, failure
recuperarse, recover, recovery, resume, retry, reintento
error, errores, bug, bugs
depurar, debug, debugging, debugger
latencia, latency
rendimiento, performance, rapido, fast, faster, velocidad, speed
costo, coste, gasto, cost, spend, budget
observabilidad, observability, trace, traces, tracing, traza, trazas, telemetry, monitoring, monitoreo
estadistica, statistics, statistical, confidence interval, intervalo de confianza, ~bootstrap
datos, data, dataset, datasets
clasificacion, clasificar, clasifica, clasificador, classifier, classify, classification
intencion, intent
red neuronal, redes neuronales, neural network, neural networks, network
aprendizaje automatico, machine learning, ml, deep learning, aprendizaje profundo
codigo, code
editor, ide
compilador, compiler, interpreter, interprete, parser
movil, celular, telefono, mobile, phone
archivo, fichero, file
duplicado, duplicados, duplicate, duplicates
nube, cloud, drive, ~onedrive
precio, oferta, price, deal
accesibilidad, accesible, accessibility, accessible, screen reader, contrast, legible, readable
clase, clases, lecture, class recording
estudiar, estudiante, estudio, study, student
calle, bache, street, pothole
mapa, map
simulacion, simular, simulation, simulate, simulated
escalar, escalabilidad, scale, scaling, scalability
git, ~github, pull request
mcp, model context protocol
privacidad, privado, privacy, private
idioma, traduccion, language, translate, translation, bilingual
instalador, installer, install
postgres, postgresql
`
  .trim()
  .split("\n")
  .map((line) => line.split(", "));

const filler = new Set(
  `a al algo analiza evita evitar logra maneja alguna alguno alguien algun como con cual cuales cuando cuanto de del desde donde el ella en entre era es esa ese eso esta este esto estos ha hace hacer hacia hago han has hay he hecho hizo la las le les lo los mas me mi mis muy no nos o para pero por porque puede puedes que quien sabe saber se ser si sido sin sobre son su sus tambien te tiene tienes tienen tener tenido todo tu tus un una uno unos usa usas usado usar utiliza utilizado utilizar y ya yo trabajo trabajado trabajar experiencia conoce conocimiento conocimientos proyecto proyectos christian nieto construido creado crear desarrollado desarrollar manejo maneja manejado demuestra demuestran evidencia ejemplo ejemplos cosas algunos algunas vez aplicado aplicacion aplicaciones sistema sistemas programar programado programa
  about any an and are as at be been built build can could created did do does done ever example examples experience for from had has have he her him his how i in is it its know knows made make me my of on or project projects show shown skills that the their them there they this to use used uses using was were what when where which who why with work worked working would you your develop developed evidence prove proof app apps application applications system systems some something`
    .split(/\s+/),
);

export const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const TOKEN = /[a-z0-9_]+(?:[+#]+|(?:\.[a-z0-9_]+)+)?/g;
const stem = (w: string) => (w.length > 4 ? w.replace(/(cion|dor|dad)es$/, "$1").replace(/(?<![su])s$/, "") : w);
const words = (s: string) => (plain(s).match(TOKEN) ?? []).map(stem);
const key = (s: string) => words(s).join(" ");

const groups = same.map((g) => ({
  all: [...new Set(g.map(key))],
  asks: new Set(g.filter((w) => !w.startsWith("~")).map(key)),
}));
const longest = Math.max(...groups.flatMap((g) => g.all.map((w) => w.split(" ").length)));

interface Concept {
  asked: string;
  /** Every way to say it, and how much a passage that says it that way counts. */
  ways: Map<string, number>;
}

function concepts(question: string): Concept[] {
  const raw = plain(question).match(TOKEN) ?? [];
  const found = new Map<string, Concept>();
  for (let i = 0; i < raw.length; ) {
    let size = Math.min(longest, raw.length - i);
    let own: typeof groups = [];
    for (; size > 0; size--) {
      const k = raw.slice(i, i + size).map(stem).join(" ");
      own = groups.filter((g) => g.asks.has(k));
      if (own.length) break;
    }
    const asked = raw.slice(i, i + Math.max(size, 1)).join(" ");
    i += Math.max(size, 1);
    if (!own.length && (filler.has(asked) || (asked.length < 2 && !/\d/.test(asked)))) continue;
    const ways = new Map(own.flatMap((g) => g.all).map((w) => [w, 0.6]));
    ways.set(key(asked), 1);
    found.set(own.length ? own[0].all[0] : key(asked), { asked, ways });
  }
  return [...found.values()];
}

/** `about` is what the site already says of each project; it helps to rank, but only the READMEs are quoted. */
export function createAsk(library: Library, about: (id: string) => string) {
  // "cited-rag" inside another README is a name, not something said about RAG.
  const names = library.projects.map((p) => key(p.id)).filter((n) => n.includes(" "));
  const unname = (text: string) => names.reduce((t, n) => t.replaceAll(` ${n} `, ` ${n.replaceAll(" ", "-")} `), text);

  const rows = library.projects.flatMap((p) => {
    const known = ` ${key(about(p.id))} `;
    return p.passages.map((passage, i) => {
      const text = words(passage[1]);
      const heading = key(passage[0]);
      // The first lines say what the project is; the instructions to install it prove little.
      const worth =
        (passage[0] === p.passages[0][0] ? 1.3 : 1) *
        (/\b(limit|limitation|limite|licen[sc]e|licencia|install|instalar|setup|run|running|try|use it|control|requirement|setting)\b/.test(heading) ? 0.5 : 1) *
        (passage[1].includes(" · ") ? 0.7 : 1) *
        (text.length < 7 || passage[1].endsWith(":") ? 0.5 : 1);
      return { worth, intro: i === 0, id: p.id, sha: p.sha, passage, known, heading: ` ${heading} `, text: unname(` ${text.join(" ")} `), size: text.length };
    });
  });
  const average = rows.reduce((n, r) => n + r.size, 0) / rows.length;
  /** Rare ideas count more. It is measured on the whole idea, so that a rare synonym doesn't win on its own. */
  const rarity = (c: Concept) => {
    const ways = [...c.ways.keys()].map((w) => ` ${w} `);
    const n = rows.filter((r) => ways.some((w) => r.text.includes(w) || r.heading.includes(w) || (r.intro && r.known.includes(w)))).length;
    return n && Math.log(1 + (rows.length - n + 0.5) / (n + 0.5));
  };

  return (question: string, limit = 5): Answer => {
    const asked = concepts(question).map((c) => ({ ...c, rarity: rarity(c) }));
    const known = asked.filter((c) => c.rarity > 0);
    const missing = asked.filter((c) => !c.rarity).map((c) => c.asked);

    const best = new Map<string, Hit & { score: number }>();
    for (const r of rows) {
      let score = 0, covered = 0;
      for (const c of known) {
        let here = 0, around = 0;
        for (const [way, weight] of c.ways) {
          const w = ` ${way} `, value = c.rarity * weight;
          const times = r.text.split(w).length - 1;
          if (times) here = Math.max(here, (value * times * 2.2) / (times + 1.2 * (0.25 + (0.75 * r.size) / average)));
          if (r.heading.includes(w)) here = Math.max(here, value * 0.7);
          if (r.known.includes(w)) around = Math.max(around, value * 0.5);
          if (r.intro && r.known.includes(w)) here = Math.max(here, value * 0.8);
        }
        score += here + around;
        covered += here ? 1 : around ? 0.4 : 0;
      }
      if (covered < 1) continue;
      score *= (covered / known.length) * r.worth;
      if (score > (best.get(r.id)?.score ?? 0)) best.set(r.id, { id: r.id, sha: r.sha, passage: r.passage, score });
    }
    const ranked = [...best.values()].sort((a, b) => b.score - a.score);
    return { missing, hits: ranked.filter((h) => h.score > ranked[0].score * 0.35).slice(0, limit) };
  };
}
