import type { L } from "../i18n/i18n";
import { games } from "./games";

export type FamilyId = "neo" | "lab" | "workshop" | "arcade";

export interface Family {
  id: FamilyId;
  name: L;
  blurb: L;
  projects: string[];
}

export const families: Family[] = [
  {
    id: "neo",
    name: { es: "NEO", en: "NEO" },
    blurb: {
      es: "Mi asistente de voz. Escucha y piensa en tu PC, y siete de mis proyectos son piezas suyas.",
      en: "My voice assistant. It listens and thinks on your PC, and seven of my projects are parts of it.",
    },
    projects: ["intent-router", "toolgate", "cited-rag", "durable-agent", "llm-relay", "class-scribe", "study-tutor"],
  },
  {
    id: "lab",
    name: { es: "Lab", en: "Lab" },
    blurb: {
      es: "Donde entreno modelos, los corro desde cero y mido si de verdad son mejores.",
      en: "Where I train models, run them from scratch and measure whether they are really better.",
    },
    projects: ["spanbook", "bug-fixer", "bare-llm", "evalgate", "cuentista", "aula-lm", "dreamcart", "agent-arena", "ask-sql", "invoice-lens", "contract-diff", "street-watch"],
  },
  {
    id: "workshop",
    name: { es: "Taller", en: "Workshop" },
    blurb: {
      es: "Apps para usar todos los días y herramientas para quien programa.",
      en: "Apps for every day, and tools for people who write code.",
    },
    projects: ["will-it-break", "neveroffline", "whytrace", "twinport", "headroom", "by-example", "dress-rehearsal", "fix-this-page", "samemachine", "run-anything", "code-atlas", "unity-lens", "telar", "lienzo", "surco", "criba", "legible", "ganga", "llavero", "cross-games", "bytequest", "mini-twitter-php"],
  },
  {
    id: "arcade",
    name: { es: "Arcade", en: "Arcade" },
    blurb: {
      es: "Once juegos terminados en Unity para Windows y uno que se juega aquí mismo, en el navegador.",
      en: "Eleven finished Unity games for Windows, and one you play right here in the browser.",
    },
    projects: ["mallow-mogul", "grounded-npc", "nodo"],
  },
];

/** Links between projects of different families. Each one is a fact from the repositories. */
export const bridges: { from: string; to: string; how: L }[] = [
  { from: "cuentista", to: "bare-llm", how: { es: "corre en", en: "runs on" } },
  { from: "bare-llm", to: "aula-lm", how: { es: "corre el modelo base de", en: "runs the base model of" } },
  { from: "spanbook", to: "cited-rag", how: { es: "da las mismas métricas que", en: "gives the same metrics as" } },
  { from: "bug-fixer", to: "class-scribe", how: { es: "se probó con un issue real de", en: "was tried on a real issue of" } },
  { from: "twinport", to: "mini-twitter-php", how: { es: "se probó pasando a Python", en: "was tried by porting to Python" } },
  { from: "unity-lens", to: "moonfletch", how: { es: "revisó", en: "reviewed" } },
  { from: "unity-lens", to: "smorcery", how: { es: "revisó", en: "reviewed" } },
  { from: "grounded-npc", to: "moplight", how: { es: "usa el restaurante de", en: "uses the diner from" } },
  { from: "nodo", to: "telar", how: { es: "instala", en: "installs" } },
  { from: "legible", to: "contract-diff", how: { es: "lee los escaneos de", en: "reads the scans of" } },
  { from: "legible", to: "invoice-lens", how: { es: "lee los escaneos de", en: "reads the scans of" } },
  { from: "legible", to: "study-tutor", how: { es: "lee las fotocopias de", en: "reads the photocopies of" } },
  { from: "mallow-mogul", to: "boomasaur", how: { es: "fue la base de", en: "was the base for" } },
];

export const familyOf = new Map<string, FamilyId>([
  ...families.flatMap((f) => [[f.id, f.id], ...f.projects.map((p) => [p, f.id])] as [string, FamilyId][]),
  ...games.map((g) => [g.id, "arcade"] as [string, FamilyId]),
]);
