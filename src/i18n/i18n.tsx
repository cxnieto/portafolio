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
  "arcade.play": { es: "Jugar ahora", en: "Play now" },
  "arcade.get": { es: "Descargar para Windows", en: "Download for Windows" },
  "stack.title": { es: "Con qué trabajo", en: "What I work with" },
  "stack.lead": { es: "En blanco, lo que uso en proyectos de IA.", en: "In white, what I use in AI projects." },
  "arcade.note": { es: "Gratis. Windows puede avisar que no reconoce el archivo, porque no está firmado.", en: "Free. Windows may warn that it doesn't recognize the file, because it isn't signed." },
  "pick.title": { es: "Elige un proyecto", en: "Pick a project" },
  "pick.help": { es: "Selector de proyectos. Usa las flechas izquierda y derecha para cambiar.", en: "Project selector. Use the left and right arrows to change." },
  "pick.prev": { es: "Proyecto anterior", en: "Previous project" },
  "pick.next": { es: "Proyecto siguiente", en: "Next project" },
  "pick.best": { es: "Destacados", en: "Highlights" },
  "pick.zoom": { es: "Ver en grande", en: "See it larger" },
  "pick.close": { es: "Cerrar", en: "Close" },
  "pick.shots": { es: "Imágenes", en: "Pictures" },
  "pick.with": { es: "Se conecta con", en: "Connects with" },
  "pick.made": { es: "Hecho con", en: "Made with" },
  "pick.origin": { es: "De dónde viene", en: "Where it comes from" },
  "pick.output": { es: "Salida real de su terminal", en: "Real output from its terminal" },
  "pick.inside": { es: "Ver por dentro", en: "Look inside" },
  "contact.title": { es: "¿Construimos el siguiente nodo?", en: "Shall we build the next node?" },
  "projects.families": { es: "Familias de proyectos", en: "Project families" },
  "neo.beta.lead": { es: "Entiende tus PDF, tus clases y cuándo pedir permiso. Está programado y en pruebas en mi PC.", en: "It understands your PDFs, your classes and when to ask for permission. It is built, and in testing on my PC." },
  "neo.beta.what": { es: "Qué agrega la beta", en: "What the beta adds" },
  "hero.pitch": { es: "Hago asistentes de voz, agentes y LLM que corren en tu propia PC. Y doce juegos.", en: "I make voice assistants, agents and LLMs that run on your own PC. And twelve games." },
  "hero.role": { es: "Applied AI Developer", en: "Applied AI Developer" },
  "dream.me": { es: "Soy Christian Nieto, Applied AI Developer en Panamá.", en: "I'm Christian Nieto, an Applied AI Developer in Panama." },
  "dream.title": { es: "Entrené una IA que imagina este juego.", en: "I trained an AI that imagines this game." },
  "dream.lead": {
    es: "A la izquierda corre el juego, con sus reglas. A la derecha no hay juego: una red neuronal dibuja el cuadro que cree que sigue. La entrené yo y corre en tu equipo.",
    en: "On the left runs the game, with its rules. On the right there is no game: a neural network draws the frame it thinks comes next. I trained it, and it runs on your device.",
  },
  "dream.work": { es: "Ver mi trabajo", en: "See my work" },
  "dream.alt": { es: "Un Breakout partido en dos: a la izquierda el juego y a la derecha lo que imagina la red.", en: "A Breakout split in two: the game on the left and what the network imagines on the right." },
  "dream.left": { es: "Mover a la izquierda", en: "Move left" },
  "dream.right": { es: "Mover a la derecha", en: "Move right" },
  "dream.keys": { es: "Arrastra la línea. Juega con las flechas.", en: "Drag the line. Play with the arrow keys." },
  "dream.yours": { es: "Estás jugando en los dos lados a la vez.", en: "You are playing on both sides at once." },
  "dream.failed": { es: "Tu navegador no puede correr la red: aquí ves el juego de verdad.", en: "Your browser can't run the network: this is the real game." },
  "dream.real": { es: "El juego", en: "The game" },
  "dream.net": { es: "Lo que imagina la IA", en: "What the AI imagines" },
  "dream.slide": { es: "Mover la línea entre el juego y la red", en: "Move the line between the game and the network" },
  "dream.wrong": { es: "cuadritos distintos entre los dos lados", en: "small squares differ between the two sides" },
  "dream.alone": { es: "Déjala sola", en: "Leave it alone" },
  "dream.help": { es: "Ayúdala otra vez", en: "Help it again" },
  "dream.alone.note": { es: "Ahora mira el juego real cada 4 cuadros. Sola, se pierde.", en: "Now it looks at the real game every 4 frames. Alone, it gets lost." },
  "dream.alone.count": { es: "cuadros sin mirar el juego", en: "frames without looking at the game" },
  "dream.ms": { es: "tarda la red en dibujar un cuadro en tu equipo", en: "to draw one frame on your device" },
  "dream.lost": { es: "Se perdió", en: "It got lost" },
  "dream.lost.note": { es: "ya imagina otra partida", en: "it now imagines another match" },
  "dream.pause": { es: "Pausa", en: "Pause" },
  "dream.play": { es: "Seguir", en: "Play" },
  "dream.how": { es: "Cómo la entrené", en: "How I trained it" },
  "ask.title": { es: "Pregúntale a mis proyectos", en: "Ask my projects" },
  "ask.lead": {
    es: "Escribe lo que buscas en un candidato. Responden los README de mis repos, con sus propias frases y la línea de donde salen. Es un buscador que corre en tu navegador: no redacta nada.",
    en: "Write what you look for in a candidate. The READMEs of my repositories answer, with their own sentences and the line each one comes from. It is a search that runs in your browser: it writes nothing itself.",
  },
  "ask.placeholder": { es: "¿Tiene experiencia con…?", en: "Does he have experience with…?" },
  "ask.go": { es: "Preguntar", en: "Ask" },
  "ask.examples": { es: "Preguntas de ejemplo", en: "Sample questions" },
  "ask.missing": { es: "Mis README no mencionan:", en: "My READMEs don't mention:" },
  "ask.none": { es: "No encontré nada sobre eso. Prueba con una tecnología o una tarea.", en: "I found nothing about that. Try a technology or a task." },
  "ask.failed": { es: "No se pudieron cargar los README. Vuelve a intentarlo.", en: "The READMEs could not be loaded. Try again." },
  "ask.line": { es: "línea", en: "line" },
  "ask.lines": { es: "líneas", en: "lines" },
  "ask.note": { es: "Citas textuales, casi todas en inglés. README leídos el", en: "Quoted word for word. READMEs read on" },
  "index.title": { es: "Todo, en una lista", en: "Everything, in one list" },
  "index.search": { es: "Busca: voz, contratos, Unity, SQL…", en: "Search: voice, contracts, Unity, SQL…" },
  "index.all": { es: "Todo", en: "All" },
  "index.none": { es: "Nada con esas palabras. Prueba con una sola.", en: "Nothing with those words. Try just one." },
  "games.title": { es: "Doce juegos terminados", en: "Twelve finished games" },
  "games.lead": { es: "Uno se juega aquí mismo. Los otros once están hechos en Unity, para Windows, gratis.", en: "One plays right here. The other eleven are made in Unity, for Windows, free." },
  "games.rest": { es: "Verlos todos", en: "See them all" },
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
