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
  rings: [number, number];
  labels: boolean;
}

const shapes: Record<"wide" | "narrow", Shape> = {
  wide: {
    width: 1000,
    height: 780,
    hubs: { neo: [240, 185], lab: [730, 190], workshop: [250, 570], arcade: [745, 570] },
    rings: [120, 175],
    labels: true,
  },
  narrow: {
    width: 390,
    height: 430,
    hubs: { neo: [96, 98], lab: [292, 100], workshop: [98, 322], arcade: [290, 322] },
    rings: [58, 82],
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

interface Body extends MapNode {
  w: number;
  h: number;
  /** Distance from the node to the middle of its box, since labels hang below. */
  drop: number;
  ring: number;
}

export function buildLayout(mode: "wide" | "narrow") {
  const shape = shapes[mode];
  const title = new Map(projects.map((p) => [p.id, p.title]));
  const bodies: Body[] = [];

  for (const f of families) {
    const [hx, hy] = shape.hubs[f.id];
    const size = shape.labels ? 118 : 72;
    bodies.push({ id: f.id, label: f.name.en, family: f.id, kind: "hub", x: hx, y: hy, w: size, h: size, drop: 0, ring: 0 });
    const own = [
      ...f.projects.map((id) => ({ id, label: title.get(id) ?? id, kind: "project" as const })),
      ...(f.id === "arcade" ? games.map((g) => ({ id: g.id, label: g.title, kind: "game" as const })) : []),
    ];
    own.forEach((n, i) => {
      const angle = ((i + 0.5) / own.length) * Math.PI * 2 - Math.PI / 2;
      const ring = shape.rings[own.length > 8 ? i % 2 : 0];
      const icon = n.kind === "game" ? (shape.labels ? 50 : 30) : shape.labels ? 14 : 12;
      bodies.push({
        ...n,
        family: f.id,
        x: hx + Math.cos(angle) * ring,
        y: hy + Math.sin(angle) * ring,
        w: shape.labels ? Math.max(icon, n.label.length * 7.6) + 12 : icon + 6,
        h: shape.labels ? icon + 28 : icon + 6,
        drop: shape.labels ? 10 : 0,
        ring,
      });
    });
  }

  for (let step = 0; step < 500; step++) {
    for (const n of bodies) {
      if (n.kind === "hub") continue;
      const [hx, hy] = shape.hubs[n.family];
      const d = Math.hypot(n.x - hx, n.y - hy) || 1;
      const pull = ((n.ring - d) / d) * 0.04;
      n.x += (n.x - hx) * pull;
      n.y += (n.y - hy) * pull;
    }
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];
        const dx = b.x - a.x;
        const dy = b.y + b.drop - (a.y + a.drop);
        const ox = (a.w + b.w) / 2 - Math.abs(dx);
        const oy = (a.h + b.h) / 2 - Math.abs(dy);
        if (ox <= 0 || oy <= 0) continue;
        const share = a.kind === "hub" || b.kind === "hub" ? 1 : 0.5;
        const [mx, my] = ox < oy ? [Math.sign(dx || 1) * ox, 0] : [0, Math.sign(dy || 1) * oy];
        if (a.kind !== "hub") {
          a.x -= mx * share;
          a.y -= my * share;
        }
        if (b.kind !== "hub") {
          b.x += mx * share;
          b.y += my * share;
        }
      }
    }
    for (const n of bodies) {
      n.x = Math.min(shape.width - n.w / 2, Math.max(n.w / 2, n.x));
      n.y = Math.min(shape.height - n.h / 2 - n.drop, Math.max(n.h / 2 - n.drop, n.y));
    }
  }

  return { ...shape, nodes: new Map<string, MapNode>(bodies.map((b) => [b.id, b])) };
}
