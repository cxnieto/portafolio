import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type Lang = "es" | "en";

type Dict = Record<string, string>;

const es: Dict = {
  "nav.about": "Sobre mí",
  "nav.projects": "Proyectos",
  "nav.skills": "Skills",
  "nav.contact": "Contacto",
  "hero.eyebrow": "Hola, soy",
  "hero.tagline":
    "Desarrollador junior full-stack y game dev. Construyo aplicaciones web con React y PHP, juegos en Unity y proyectos de sistemas en C++, integrando IA en flujos de trabajo reales.",
  "hero.cta.projects": "Ver proyectos",
  "hero.cta.contact": "Contacto",
  "about.title": "Sobre mí",
  "about.p1":
    "Soy estudiante de Desarrollo de Videojuegos en la UIPR y desarrollador junior. Me muevo cómodo en todo el stack: desde interfaces en React y TypeScript hasta back-end en PHP con PDO y bases de datos SQL, pasando por juegos en Unity con C# y proyectos de sistemas en C++.",
  "about.p2":
    "Me interesa especialmente la IA aplicada: mi proyecto NEO es un asistente por voz que corre totalmente offline. Además trabajo a diario con herramientas de IA como ChatGPT, Claude y Gemini para acelerar mi desarrollo, y cuento con certificados oficiales de Anthropic.",
  "about.location.label": "Ubicación",
  "about.location.value": "Panamá",
  "about.studies.label": "Estudios",
  "about.studies.value": "Desarrollo de Videojuegos · UIPR",
  "about.role.label": "Rol",
  "about.role.value": "Desarrollador junior",
  "about.focus.label": "Enfoque",
  "about.focus.value": "Web · Juegos · Sistemas · IA",
  "projects.title": "Proyectos",
  "projects.viewGithub": "Ver en GitHub",
  "skills.title": "Skills & Stack",
  "skills.web": "Web",
  "skills.games": "Juegos",
  "skills.systems": "Sistemas",
  "skills.data": "Bases de datos",
  "skills.ai": "IA & Tools",
  "contact.title": "Contacto",
  "contact.text":
    "¿Tienes un proyecto, una idea o una oportunidad? Escríbeme y conversamos.",
  "contact.footer": "Hecho con React + Vite",
};

const en: Dict = {
  "nav.about": "About",
  "nav.projects": "Projects",
  "nav.skills": "Skills",
  "nav.contact": "Contact",
  "hero.eyebrow": "Hi, I'm",
  "hero.tagline":
    "Junior full-stack developer and game dev. I build web apps with React and PHP, games in Unity and systems projects in C++, integrating AI into real workflows.",
  "hero.cta.projects": "View projects",
  "hero.cta.contact": "Contact",
  "about.title": "About me",
  "about.p1":
    "I'm a Game Development student at UIPR and a junior developer. I'm comfortable across the whole stack: from React and TypeScript interfaces to PHP back-ends with PDO and SQL databases, plus games in Unity with C# and systems projects in C++.",
  "about.p2":
    "I'm especially interested in applied AI: my NEO project is a fully offline voice assistant. I also work daily with AI tools like ChatGPT, Claude and Gemini to speed up my development, and I hold official Anthropic certificates.",
  "about.location.label": "Location",
  "about.location.value": "Panama",
  "about.studies.label": "Studies",
  "about.studies.value": "Game Development · UIPR",
  "about.role.label": "Role",
  "about.role.value": "Junior developer",
  "about.focus.label": "Focus",
  "about.focus.value": "Web · Games · Systems · AI",
  "projects.title": "Projects",
  "projects.viewGithub": "View on GitHub",
  "skills.title": "Skills & Stack",
  "skills.web": "Web",
  "skills.games": "Games",
  "skills.systems": "Systems",
  "skills.data": "Databases",
  "skills.ai": "AI & Tools",
  "contact.title": "Contact",
  "contact.text":
    "Do you have a project, an idea or an opportunity? Write to me and let's talk.",
  "contact.footer": "Built with React + Vite",
};

const dictionaries: Record<Lang, Dict> = { es, en };

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("lang");
      if (saved === "es" || saved === "en") return saved;
    }
    return "es";
  });

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", next);
      document.documentElement.lang = next;
    }
  }, []);

  const t = useCallback(
    (key: string) => dictionaries[lang][key] ?? key,
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
