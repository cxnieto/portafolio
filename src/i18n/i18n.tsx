import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en";
export type L = Record<Lang, string>;

const ui = {
  "skip": { es: "Saltar al contenido", en: "Skip to content" },
  "nav.neo": { es: "NEO", en: "NEO" },
  "nav.projects": { es: "Proyectos", en: "Projects" },
  "nav.experience": { es: "Experiencia", en: "Experience" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.menu": { es: "Menú", en: "Menu" },

  "hero.tagline": { es: "Building Systems. Designing Experiences.", en: "Building Systems. Designing Experiences." },

  "neo.decisions": { es: "Decisiones de ingeniería", en: "Engineering decisions" },
  "neo.repo": { es: "Ver código en GitHub", en: "View code on GitHub" },
  "neo.beta.link": { es: "Ver qué está medido y qué no", en: "See what is measured and what isn't" },

  "projects.learned": { es: "Aprendí", en: "Learned" },
  "projects.code": { es: "Código", en: "Code" },
  "projects.private": { es: "Código privado", en: "Private code" },
  "projects.demo": { es: "Demo", en: "Demo" },

  "learning.title": { es: "Hacia dónde voy", en: "Where I'm heading" },
  "learning.now": { es: "Ahora", en: "Now" },
  "learning.next": { es: "Siguiente", en: "Next" },

  "exp.title": { es: "Experiencia y formación", en: "Experience & education" },


  "contact.text": {
    es: "Busco pasantías, puestos junior y proyectos freelance en IA aplicada. Respondo en español o inglés.",
    en: "I'm looking for internships, junior roles and freelance work in applied AI. I reply in Spanish or English.",
  },
  "nav.proof": { es: "Pruebas", en: "Proof" },
  "nav.games": { es: "Juegos", en: "Games" },
  "hero.title": { es: "Construyo cosas que piensan y cosas que se juegan.", en: "I build things that think and things you play." },
  "hero.badge": { es: "Disponible para pasantías y trabajo remoto", en: "Open to internships and remote work" },
  "map.label": { es: "Mapa de proyectos. Usa las flechas para moverte entre nodos conectados.", en: "Map of projects. Use the arrow keys to move between connected nodes." },
  "map.details": { es: "Ver ficha", en: "See details" },
  "map.see": { es: "Ver el juego", en: "See the game" },
  "map.go.neo": { es: "Ver cómo piensa", en: "See how it thinks" },
  "map.go.lab": { es: "Ver las pruebas", en: "See the proof" },
  "map.go.workshop": { es: "Ver las herramientas", en: "See the tools" },
  "map.go.arcade": { es: "Ver los juegos", en: "See the games" },
  "neo.title": { es: "NEO, un asistente de voz que piensa en tu PC", en: "NEO, a voice assistant that thinks on your PC" },
  "neo.lead": { es: "Dile algo y mira por dónde pasa. Tu voz nunca sale del equipo.", en: "Say something and watch where it goes. Your voice never leaves the machine." },
  "neo.say": { es: "Frases de ejemplo", en: "Sample phrases" },
  "term.note": { es: "Ejemplo ilustrativo del recorrido real de NEO. Toca una etapa para ver qué hace.", en: "An illustrative example of NEO's real route. Pick a stage to see what it does." },
  "neo.beta.title": { es: "NEO 2.0, en beta: siete proyectos en uno", en: "NEO 2.0, in beta: seven projects in one" },
  "neo.measure.title": { es: "Entiende más y se equivoca menos", en: "It understands more and gets less wrong" },
  "neo.measure.before": { es: "Solo reglas: 71 aciertos y 5 errores", en: "Rules only: 71 right and 5 wrong" },
  "neo.measure.after": { es: "Reglas y router: 110 aciertos y 3 errores", en: "Rules and router: 110 right and 3 wrong" },
  "neo.measure.note": { es: "192 frases escritas por un LLM. Naranja: acción equivocada. Oscuro: no actuó. Falta medir la latencia con voz real.", en: "192 phrases written by an LLM. Orange: wrong action. Dark: it did not act. Latency with a real voice is still to be measured." },
  "proof.title": { es: "Cada resultado, dibujado caso por caso", en: "Every result, drawn case by case" },
  "proof.lead": { es: "Un cuadro es un caso de prueba. También están los resultados que no salieron bien.", en: "One square is one test case. The results that did not go well are here too." },
  "proof.see": { es: "Ver", en: "See" },
  "projects.title": { es: "Todo lo que he construido", en: "Everything I've built" },
  "projects.lead": { es: "Abre cualquiera para ver qué hace, qué aprendí y su código.", en: "Open any of them to see what it does, what I learned and its code." },
  "projects.gamesLead": { es: "Tres proyectos aparte. Los doce juegos terminados están justo debajo.", en: "Three side projects. The twelve finished games are right below." },
  "arcade.label": { es: "Juegos", en: "Games" },
  "arcade.shot": { es: "captura", en: "screenshot" },
  "arcade.play": { es: "Jugar ahora", en: "Play now" },
  "arcade.get": { es: "Descargar para Windows", en: "Download for Windows" },
  "arcade.more": { es: "Otra captura", en: "Another shot" },
  "arcade.pick": { es: "Elige un juego", en: "Pick a game" },
  "arcade.note": { es: "Los juegos son gratis. Windows puede avisar que no reconoce el archivo, porque no está firmado.", en: "The games are free. Windows may warn that it doesn't recognize the file, because it isn't signed." },
  "stack.title": { es: "Con qué trabajo", en: "What I work with" },
  "stack.lead": { es: "En blanco, lo que uso en proyectos de IA.", en: "In white, what I use in AI projects." },
  "contact.title": { es: "¿Construimos el siguiente nodo?", en: "Shall we build the next node?" },
  "projects.families": { es: "Familias de proyectos", en: "Project families" },
  "map.hint": { es: "Elige un nodo o viaja con las flechas. Las líneas que unen proyectos son reales: uno usa, corre o revisa al otro.", en: "Pick a node or travel with the arrow keys. The lines between projects are real: one uses, runs or reviews the other." },
  "neo.beta.lead": { es: "Entiende tus PDF, tus clases y cuándo pedir permiso. Está programado y en pruebas en mi PC.", en: "It understands your PDFs, your classes and when to ask for permission. It is built, and in testing on my PC." },
  "neo.beta.what": { es: "Qué agrega la beta", en: "What the beta adds" },
  "hero.pitch": { es: "Hago asistentes de voz, agentes y LLM que corren en tu propia PC. Y doce juegos.", en: "I make voice assistants, agents and LLMs that run on your own PC. And twelve games." },
  "hero.role": { es: "Applied AI Developer", en: "Applied AI Developer" },
} satisfies Record<string, L>;

export type UiKey = keyof typeof ui;

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: UiKey) => string;
  pick: (text: L) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "es" || saved === "en") return saved;
  } catch {
    /* storage blocked */
  }
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      /* storage blocked */
    }
  }, []);

  const t = useCallback((key: UiKey) => ui[key][lang], [lang]);
  const pick = useCallback((text: L) => text[lang], [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </I18nContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
