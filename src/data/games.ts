import type { L } from "../i18n/i18n";
import { GITHUB_PROFILE } from "./content";

export interface Game {
  id: string;
  title: string;
  line: L;
  origin: L;
  shots: number;
  /** Set when it runs in the browser and has no repo of its own. */
  play?: string;
}

const game = (title: string, shots: number, line: L, origin: L): Game => ({ id: title.toLowerCase(), title, shots, line, origin });

export const games: Game[] = [
  game("Wickwarden", 3,
    { es: "De día compras y pones trampas. De noche defiendes la vela del pueblo de una horda que trepa muros.", en: "By day you shop and set traps. By night you defend the village candle from a horde that climbs walls." },
    { es: "Un mapa de rutas compartido guía a toda la horda.", en: "One shared route map guides the whole horde." }),
  game("Emberwisp", 3,
    { es: "Teatro de sombras con un solo botón. La llama es tu luz y tu vida.", en: "A shadow play with a single button. The flame is your light and your life." },
    { es: "Empezó como un clon de Flappy Bird para aprender Unity.", en: "It started as a Flappy Bird clone to learn Unity." }),
  game("Gridflare", 3,
    { es: "Carreras callejeras con aspecto de cómic: tinta, tramas y cuatro distritos con atajos.", en: "Street racing that looks like a comic: ink, halftone and four districts full of shortcuts." },
    { es: "Cada distrito esconde cinco grafitis.", en: "Each district hides five graffiti tags." }),
  game("Smorcery", 3,
    { es: "Un s'more espadachín. Si saltas dos veces dejas atrás tus piernas, y ellas siguen peleando.", en: "A sword-fighting s'more. Jump twice and you leave your legs behind, and they keep fighting." },
    { es: "Dibujado a mano, en 2D.", en: "Hand-drawn, in 2D." }),
  game("Parcelbot", 3,
    { es: "Un robot repartidor en el turno de noche, con cinco distritos y clientes difíciles.", en: "A delivery robot on the night shift, with five districts and clients who are hard to please." },
    { es: "Empezó como el juego del dinosaurio de Chrome, para una clase.", en: "It started as a dino runner clone, for a class." }),
  game("Clawbonk", 3,
    { es: "Un juguete de martillazos a pilas: seis juguetes, treinta rondas y algo demasiado grande para su hoyo.", en: "A whack-a-critter toy that runs on batteries: six toys, thirty rounds and something too big for its hole." },
    { es: "La idea viene de un juego en VR que hice con tres compañeros.", en: "The idea comes from a VR game I made with three classmates." }),
  game("Moonfletch", 2,
    { es: "Tiro con arco de noche, dibujado como un grabado. Pocas flechas y un viento con ideas propias.", en: "Archery at night, drawn like an engraving. Few arrows, and a wind with its own ideas." },
    { es: "Empezó como un ejercicio de física para clase.", en: "It started as a physics exercise for class." }),
  game("Seedsort", 3,
    { es: "Un puzle sobre árboles de búsqueda, dibujado como un herbario antiguo.", en: "A puzzle about search trees, drawn like an old herbarium." },
    { es: "Empezó como un visualizador para Estructuras de Datos.", en: "It started as a visualizer for my data structures class." }),
  game("Moplight", 3,
    { es: "Eres un pan con un trapeador y tienes 60 segundos para dejar todo impecable.", en: "You're a bun with a mop and you have 60 seconds to leave the place spotless." },
    { es: "Hay doce trabajos y cada noche tocan cinco distintos.", en: "There are twelve jobs, and every night brings a different five." }),
  game("Spinwake", 3,
    { es: "Parkour en primera persona contra el reloj, sobre las nubes.", en: "First-person parkour against the clock, above the clouds." },
    { es: "Empezó como una pista de mi primera clase de videojuegos.", en: "It started as a course from my first game dev class." }),
  game("Boomasaur", 2,
    { es: "Crías quince especies de dinosaurios y luego apuntas tú el meteorito.", en: "You raise fifteen species of dinosaurs and then aim the meteor yourself." },
    { es: "Sigue la idea de Mallow Mogul, mi idle clicker anterior.", en: "It carries on from Mallow Mogul, my earlier idle clicker." }),
  { id: "ya-casi-llego", title: "¡Ya casi llego!", shots: 3, play: "/ya-casi-llego/index.html",
    line: { es: "Un juego de mesa panameño para el navegador: todos van tarde y gana quien llegue primero a las esclusas. El tablero es una maqueta 3D donde pasa de verdad lo que dicen las cartas. Contra máquinas o en línea.", en: "A Panamanian board game for the browser: everybody is late, and the first one to the locks of the canal wins. The board is a 3D model where what the cards say really happens. Against machines or online." },
    origin: { es: "Viene de ¡Voy Tarde!, un juego de mesa impreso que hice con Josef Tercero-Davis.", en: "It comes from ¡Voy Tarde!, a printed board game I made with Josef Tercero-Davis." } },
];

export const gameRepo = (g: Game) => `${GITHUB_PROFILE}/${g.title}`;
export const gameShot = (g: Game, n: number) => `/games/${g.id}-${n}.webp`;
export const gameThumb = (g: Game) => `/games/${g.id}-thumb.webp`;
