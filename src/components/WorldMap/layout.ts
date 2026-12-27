import { bridges, families, type FamilyId } from "../../data/worldMap";
import { projects } from "../../data/content";
import { games } from "../../data/games";

export interface MapNode {
  id: string;
  label: string;
  family: FamilyId;
  kind: "hub" | "project" | "game";
  x: number;
  y: number;
}

export interface MapEdge {
  a: string;
  b: string;
  kind: "own" | "bridge" | "road";
}

interface Shape {
  width: number;
  height: number;
  hubs: Record<FamilyId, [number, number]>;
  /** Half width and half height of the inner and the outer ring. */
  rings: [[number, number], [number, number]];
  labels: boolean;
}

const shapes: Record<"wide" | "narrow", Shape> = {
  wide: {
    width: 1120,
    height: 880,
    hubs: { neo: [270, 190], lab: [840, 195], workshop: [275, 625], arcade: [840, 630] },
    rings: [[135, 118], [222, 190]],
    labels: true,
  },
  narrow: {
    width: 390,
    height: 430,
    hubs: { neo: [96, 98], lab: [292, 100], workshop: [98, 322], arcade: [290, 322] },
    rings: [[58, 58], [84, 84]],
    labels: false,
  },
};

export const edges: MapEdge[] = [
  ...(["neo-lab", "neo-workshop", "lab-arcade", "workshop-arcade"] as const).map((pair) => {
    const [a, b] = pair.split("-");
    return { a, b, kind: "road" as const };
  }),
  ...families.flatMap((f) => [...f.projects, ...(f.id === "arcade" ? games.map((g) => g.id) : [])].map((b) => ({ a: f.id, b, kind: "own" as const }))),
  ...bridges.map((b) => ({ a: b.from, b: b.to, kind: "bridge" as const })),
];

export const neighbors = new Map<string, string[]>();
for (const { a, b } of edges) {
  neighbors.set(a, [...(neighbors.get(a) ?? []), b]);
  neighbors.set(b, [...(neighbors.get(b) ?? []), a]);
}

export function route(from: string, to: string): string[] {
  const previous = new Map([[from, ""]]);
  const queue = [from];
  while (queue.length) {
    const at = queue.shift()!;
    if (at === to) break;
    for (const next of neighbors.get(at) ?? []) {
      if (!previous.has(next)) {
        previous.set(next, at);
        queue.push(next);
      }
    }
  }
  const path: string[] = [];
  for (let at = to; at; at = previous.get(at) ?? "") path.unshift(at);
  return path;
}

/** Links leave the hub straight. Links between families bend towards the middle of the map, so they travel together through the empty space. */
export function bend(a: MapNode, b: MapNode, kind: MapEdge["kind"], width: number, height: number): [number, number] {
  const [mx, my] = [(a.x + b.x) / 2, (a.y + b.y) / 2];
  if (kind !== "bridge") return [mx, my];
  const pull = a.family === b.family ? 0.25 : 0.7;
  return [mx + (width / 2 - mx) * pull, my + (height / 2 - my) * pull];
}

export const along = (a: MapNode, [cx, cy]: [number, number], b: MapNode, k: number): [number, number] => [
  (1 - k) ** 2 * a.x + 2 * k * (1 - k) * cx + k * k * b.x,
  (1 - k) ** 2 * a.y + 2 * k * (1 - k) * cy + k * k * b.y,
];

export function buildLayout(mode: "wide" | "narrow") {
  const shape = shapes[mode];
  const title = new Map(projects.map((p) => [p.id, p.title]));
  const linked = new Set(bridges.flatMap((b) => [b.from, b.to]));
  const nodes: MapNode[] = [];

  for (const f of families) {
    const [hx, hy] = shape.hubs[f.id];
    nodes.push({ id: f.id, label: f.name.en, family: f.id, kind: "hub", x: hx, y: hy });
    const own = [
      ...f.projects.map((id) => ({ id, label: title.get(id) ?? id, kind: "project" as const })),
      ...(f.id === "arcade" ? games.map((g) => ({ id: g.id, label: g.title, kind: "game" as const })) : []),
    ];
    // The places that look at the middle of the map go to the projects with links to other families.
    const middle = Math.atan2(shape.height / 2 - hy, shape.width / 2 - hx);
    const two = own.length > 9;
    const inner = two ? Math.floor(own.length * 0.4) : own.length;
    const places = own.map((_, i) => {
      const outside = i >= inner;
      const [n, of] = outside ? [i - inner, own.length - inner] : [i, inner];
      const angle = middle + ((n + (two && outside ? 0.5 : 0)) / of) * Math.PI * 2;
      const [rx, ry] = shape.rings[outside ? 1 : 0];
      return { angle, x: hx + Math.cos(angle) * rx, y: hy + Math.sin(angle) * ry };
    });
    const away = (angle: number) => Math.abs(Math.atan2(Math.sin(angle - middle), Math.cos(angle - middle)));
    places.sort((p, q) => away(p.angle) - away(q.angle));
    const ordered = [...own.filter((n) => linked.has(n.id)), ...own.filter((n) => !linked.has(n.id))];
    ordered.forEach((n, i) => nodes.push({ ...n, family: f.id, x: places[i].x, y: places[i].y }));
  }

  return { ...shape, nodes: new Map<string, MapNode>(nodes.map((n) => [n.id, n])) };
}
