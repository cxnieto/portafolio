import type { L } from "../i18n/i18n";
import { NEO_REPO, projects } from "./content";
import { gameRepo, games, gameShot, gameThumb } from "./games";
import { picture, pictures, terminals, thumb } from "./shots";
import { bridges, families, familyOf, type FamilyId } from "./worldMap";

/** Projects and games told the same way, so that one screen can show any of them. */
export interface Item {
  id: string;
  title: string;
  family: FamilyId;
  kind: L;
  text: L;
  note: { label: "projects.learned" | "pick.origin"; text: L } | null;
  tags: string[];
  shots: string[];
  thumb?: string;
  terminal?: string;
  repo?: string;
  main?: { href: string; label: "arcade.play" | "arcade.get" | "projects.demo" | "pick.inside" };
}

const neo: Item = {
  id: "neo",
  title: "NEO",
  family: "neo",
  kind: { es: "IA aplicada · Asistente de voz", en: "Applied AI · Voice assistant" },
  text: {
    es: "Mi asistente de voz para Windows. Escucha, decide y actúa en tu propia PC: controla el equipo, lleva tu agenda y estudia tus PDF. Siete de mis proyectos son piezas suyas.",
    en: "My voice assistant for Windows. It listens, decides and acts on your own PC: it controls the machine, keeps your schedule and studies your PDFs. Seven of my projects are parts of it.",
  },
  note: {
    label: "projects.learned",
    text: {
      es: "No todo necesita un LLM: lo simple por reglas es más rápido y predecible. La versión 2.0 está en beta y aún falta medirla con voz real.",
      en: "Not everything needs an LLM: simple rules are faster and predictable. Version 2.0 is in beta and still has to be measured with a real voice.",
    },
  },
  tags: ["Python", "Ollama", "faster-whisper", "Piper TTS", "SQLite"],
  shots: [1, 2].map((n) => picture("neo", n)),
  thumb: thumb("neo"),
  repo: NEO_REPO,
  main: { href: "#neo", label: "pick.inside" },
};

export const items: Item[] = [
  neo,
  ...projects.map((p): Item => {
    const n = pictures[p.id] ?? 0;
    return {
      id: p.id,
      title: p.title,
      family: familyOf.get(p.id)!,
      kind: p.kind,
      text: p.description,
      note: { label: "projects.learned", text: p.learned },
      tags: p.tags,
      shots: Array.from({ length: n }, (_, i) => picture(p.id, i + 1)),
      thumb: n ? thumb(p.id) : undefined,
      terminal: terminals[p.id],
      repo: p.repoUrl,
      main: p.demoUrl ? { href: p.demoUrl, label: "projects.demo" } : undefined,
    };
  }),
  ...games.map((g): Item => ({
    id: g.id,
    title: g.title,
    family: "arcade",
    kind: g.play ? { es: "Juego · Navegador", en: "Game · Browser" } : { es: "Juego · Unity, Windows", en: "Game · Unity, Windows" },
    text: g.line,
    note: { label: "pick.origin", text: g.origin },
    tags: g.play ? ["JavaScript", "three.js", "WebRTC"] : ["Unity 6", "C#", "URP"],
    shots: Array.from({ length: g.shots }, (_, i) => gameShot(g, i + 1)),
    thumb: gameThumb(g),
    repo: gameRepo(g),
    main: g.play ? { href: g.play, label: "arcade.play" } : { href: `${gameRepo(g)}/releases/latest`, label: "arcade.get" },
  })),
];

export const itemById = new Map(items.map((i) => [i.id, i]));

/** What the site says of a project, in both languages. */
export const aboutItem = (id: string) => {
  const i = itemById.get(id)!;
  return [i.title, i.kind.es, i.kind.en, i.text.es, i.text.en, ...i.tags].join(" ");
};

export type Shelf = "best" | FamilyId;
export const shelves: Record<Shelf, string[]> = {
  best: ["neo", "ya-casi-llego", "spanbook", "bug-fixer", "lienzo", "will-it-break", "wickwarden", "agent-arena", "telar", "durable-agent", "surco", "legible"],
  ...(Object.fromEntries(families.map((f) => [f.id, [...(f.id === "neo" ? ["neo"] : f.id === "arcade" ? games.map((g) => g.id) : []), ...f.projects]])) as Record<FamilyId, string[]>),
};

/** What this project uses, runs or reviews, and who does it with it. Each one is a fact from the repositories. */
export const friends = (id: string) => bridges.filter((b) => b.from === id || b.to === id).map((b) => ({ id: b.from === id ? b.to : b.from, how: b.how, mine: b.from === id }));
