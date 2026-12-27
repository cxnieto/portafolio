import type { L } from "../i18n/i18n";

export type Tone = "good" | "bad" | "rest";

export interface DotRow {
  label: L;
  parts: [number, Tone][];
}

export interface Experiment {
  project: string;
  claim: L;
  method: L;
  /** What the figure does not prove. */
  limit: L;
  columns: number;
  rows: DotRow[];
  wide?: boolean;
}

export const experiments: Experiment[] = [
  {
    project: "intent-router",
    wide: true,
    claim: { es: "Se equivoca 2 veces donde un LLM se equivoca 28.", en: "It gets 2 wrong where an LLM gets 28 wrong." },
    method: {
      es: "180 frases dichas a un asistente de voz. Cada cuadro naranja es una acción que no debía hacerse.",
      en: "180 phrases said to a voice assistant. Each orange square is an action that should not have happened.",
    },
    limit: {
      es: "Es prudente: resuelve solo el 46% de las órdenes y pasa el resto al LLM. Las frases las escribió un LLM.",
      en: "It is cautious: it handles only 46% of the commands and passes the rest to the LLM. An LLM wrote the phrases.",
    },
    columns: 60,
    rows: [
      { label: { es: "LLM de 7B: 28", en: "7B LLM: 28" }, parts: [[28, "bad"], [152, "rest"]] },
      { label: { es: "Mis reglas: 16", en: "My rules: 16" }, parts: [[16, "bad"], [164, "rest"]] },
      { label: { es: "Mi clasificador: 2", en: "My classifier: 2" }, parts: [[2, "bad"], [178, "rest"]] },
    ],
  },
  {
    project: "durable-agent",
    claim: { es: "Lo maté en sus 40 puntos posibles y no repitió nada.", en: "I killed it at its 40 possible points and it repeated nothing." },
    method: {
      es: "Un agente que reembolsa pedidos. Naranja: al volver, repitió un paso ya hecho.",
      en: "An agent that refunds orders. Orange: when it came back, it repeated a step already done.",
    },
    limit: {
      es: "Si el servicio externo no ayuda a saber qué pasó, le pregunta a una persona.",
      en: "If the outside service can't tell what happened, it asks a person.",
    },
    columns: 20,
    rows: [
      { label: { es: "Empezar de nuevo: 26 de 40", en: "Starting again: 26 of 40" }, parts: [[26, "bad"], [14, "rest"]] },
      { label: { es: "durable-agent: 0 de 40", en: "durable-agent: 0 of 40" }, parts: [[40, "rest"]] },
    ],
  },
  {
    project: "toolgate",
    claim: { es: "Frena lo mismo que preguntar siempre, sin preguntar siempre.", en: "It stops as much as always asking, without always asking." },
    method: {
      es: "Los dos frenan 22 de 24 ataques. Naranja: tareas normales que interrumpen, de 24.",
      en: "Both stop 22 of 24 attacks. Orange: normal tasks they interrupt, out of 24.",
    },
    limit: { es: "Los escenarios son míos y dos ataques pasan.", en: "The scenarios are mine, and two attacks get through." },
    columns: 24,
    rows: [
      { label: { es: "Preguntar siempre: 20 de 24", en: "Always asking: 20 of 24" }, parts: [[20, "bad"], [4, "rest"]] },
      { label: { es: "toolgate: 5 de 24", en: "toolgate: 5 of 24" }, parts: [[5, "bad"], [19, "rest"]] },
    ],
  },
  {
    project: "bug-fixer",
    claim: { es: "Mi agente no le ganó al modelo solo.", en: "My agent did not beat the model on its own." },
    method: {
      es: "60 fallos reales de SWE-bench Lite con un modelo local de 14B. Oscuro: resuelto.",
      en: "60 real bugs from SWE-bench Lite with a local 14B model. Dark: solved.",
    },
    limit: {
      es: "Lo publico igual: solo 8 de sus 43 pruebas que fallaban mostraban el fallo real, y ahí está la mejora.",
      en: "I publish it anyway: only 8 of its 43 failing tests showed the real bug, and that is what to improve.",
    },
    columns: 30,
    rows: [
      { label: { es: "Agente: 6 de 60", en: "Agent: 6 of 60" }, parts: [[6, "good"], [54, "rest"]] },
      { label: { es: "Una sola respuesta: 5 de 60", en: "A single answer: 5 of 60" }, parts: [[5, "good"], [55, "rest"]] },
    ],
  },
  {
    project: "neveroffline",
    claim: { es: "500 escrituras con la conexión rompiéndose. Llegan 500.", en: "500 writes on a breaking connection. 500 arrive." },
    method: {
      es: "Una prueba usa la web en Chrome mientras corta la red, cierra el navegador y apaga el servidor. Oscuro: llegó una sola vez.",
      en: "A test uses the site in Chrome while it cuts the network, closes the browser and kills the server. Dark: it arrived exactly once.",
    },
    limit: { es: "Sin probar todavía en Safari ni Firefox.", en: "Not tried yet on Safari or Firefox." },
    columns: 50,
    rows: [
      { label: { es: "Sin la librería: 229 de 500", en: "Without the library: 229 of 500" }, parts: [[229, "good"], [271, "bad"]] },
      { label: { es: "Con la librería: 500 de 500", en: "With the library: 500 of 500" }, parts: [[500, "good"]] },
    ],
  },
];
