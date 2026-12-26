import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "es" | "en";
export type L = Record<Lang, string>;

const ui = {
  "skip": { es: "Saltar al contenido", en: "Skip to content" },
  "nav.neo": { es: "NEO", en: "NEO" },
  "nav.projects": { es: "Proyectos", en: "Projects" },
  "nav.experience": { es: "Experiencia", en: "Experience" },
  "nav.stack": { es: "Stack", en: "Stack" },
  "nav.contact": { es: "Contacto", en: "Contact" },
  "nav.menu": { es: "Menú", en: "Menu" },

  "hero.badge": { es: "Disponible: pasantías y remoto", en: "Open to internships & remote" },
  "hero.role": { es: "Applied AI Developer", en: "Applied AI Developer" },
  "hero.tagline": { es: "Building Systems. Designing Experiences.", en: "Building Systems. Designing Experiences." },
  "hero.pitch": {
    es: "Construyo productos con IA que funcionan fuera del notebook: asistentes de voz, agentes con herramientas y LLMs locales. Del micrófono a la respuesta, entendiendo cada pieza.",
    en: "I build AI products that work outside the notebook: voice assistants, tool-using agents and local LLMs. From microphone to answer, understanding every piece.",
  },
  "hero.cta.neo": { es: "Ver cómo funciona NEO", en: "See how NEO works" },
  "hero.cta.contact": { es: "Hablemos", en: "Let's talk" },
  "hero.stat1.v": { es: "2023", en: "2023" },
  "hero.stat1.l": { es: "Junior Dev en LUGANI", en: "Junior Dev at LUGANI" },
  "hero.stat2.v": { es: "Local", en: "Local" },
  "hero.stat2.l": { es: "NEO: tu voz no sale del PC", en: "NEO: voice stays on the PC" },
  "hero.stat3.v": { es: "3.90", en: "3.90" },
  "hero.stat3.l": { es: "GPA · Dean's List", en: "GPA · Dean's List" },
  "term.title": { es: "neo — sesión de ejemplo", en: "neo — sample session" },
  "term.note": { es: "Demo ilustrativa del flujo real de NEO", en: "Illustrative demo of NEO's real flow" },

  "neo.kicker": { es: "Caso de estudio", en: "Case study" },
  "neo.title": { es: "NEO: un asistente de voz que piensa en tu PC", en: "NEO: a voice assistant that thinks on your PC" },
  "neo.lead": {
    es: "Escucha, entiende, actúa y responde sin enviar tu voz a ningún servidor. Toca cada etapa para ver qué hace, con qué tecnología y qué aprendí construyéndola.",
    en: "It listens, understands, acts and replies without sending your voice to any server. Tap each stage to see what it does, what powers it and what I learned building it.",
  },
  "neo.what": { es: "Qué hace", en: "What it does" },
  "neo.how": { es: "Con qué", en: "Powered by" },
  "neo.lesson": { es: "Lo que aprendí", en: "What I learned" },
  "neo.play": { es: "Reproducir", en: "Play" },
  "neo.pause": { es: "Pausar", en: "Pause" },
  "neo.decisions": { es: "Decisiones de ingeniería", en: "Engineering decisions" },
  "neo.repo": { es: "Ver código en GitHub", en: "View code on GitHub" },
  "neo.beta.tag": { es: "Beta · en pruebas", en: "Beta · in testing" },
  "neo.beta.title": { es: "NEO 2.0: siete de mis proyectos en uno", en: "NEO 2.0: seven of my projects in one" },
  "neo.beta.measured": {
    es: "Medido: en 192 frases de prueba, el router entrenado sube los aciertos de 71 a 110 y baja las acciones equivocadas de 5 a 3. Las frases las escribió un LLM. Falta medir la latencia con voz real.",
    en: "Measured: on 192 test phrases, the trained router raises correct actions from 71 to 110 and lowers wrong ones from 5 to 3. The phrases were written by an LLM. Latency with a real voice is still to be measured.",
  },
  "neo.beta.link": { es: "Ver qué está medido y qué no", en: "See what is measured and what isn't" },
  "neo.step": { es: "Etapa", en: "Stage" },

  "projects.kicker": { es: "Más proyectos", en: "More projects" },
  "projects.title": { es: "Lo que he construido", en: "What I've built" },
  "projects.lead": {
    es: "Agentes, RAG, evaluación e inferencia de LLM. Cada tarjeta dice qué aprendí, también cuando el resultado no fue bueno.",
    en: "Agents, RAG, evaluation and LLM inference. Each card says what I learned, even when the result wasn't good.",
  },
  "projects.learned": { es: "Aprendí", en: "Learned" },
  "projects.code": { es: "Código", en: "Code" },
  "projects.private": { es: "Código privado", en: "Private code" },
  "projects.more": { es: "Ver los demás proyectos", en: "See the other projects" },
  "projects.less": { es: "Ver menos", en: "Show less" },
  "projects.demo": { es: "Demo", en: "Demo" },

  "learning.kicker": { es: "Aprendiendo en público", en: "Learning in public" },
  "learning.title": { es: "Hacia dónde voy", en: "Where I'm heading" },
  "learning.now": { es: "Ahora", en: "Now" },
  "learning.next": { es: "Siguiente", en: "Next" },

  "exp.kicker": { es: "Trayectoria", en: "Journey" },
  "exp.title": { es: "Experiencia y formación", en: "Experience & education" },

  "stack.kicker": { es: "Herramientas", en: "Toolbox" },
  "stack.title": { es: "Stack", en: "Stack" },
  "stack.lead": {
    es: "Agrupado por para qué lo uso, no por moda. Lo resaltado es lo que uso en proyectos de IA.",
    en: "Grouped by what I use it for. Highlighted items are what I use in AI projects.",
  },

  "contact.kicker": { es: "Contacto", en: "Contact" },
  "contact.title": { es: "¿Construimos algo con IA?", en: "Shall we build something with AI?" },
  "contact.text": {
    es: "Busco pasantías, puestos junior y proyectos freelance en IA aplicada. Respondo en español o inglés.",
    en: "I'm looking for internships, junior roles and freelance work in applied AI. I reply in Spanish or English.",
  },
  "contact.footer": { es: "Hecho con React, TypeScript y Vite", en: "Built with React, TypeScript and Vite" },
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
