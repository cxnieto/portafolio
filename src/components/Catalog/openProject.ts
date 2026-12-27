import type { MouseEvent } from "react";

const EVENT = "open-project";

/** Opens a project, or a whole family when the id is a family. */
export function openProject(e: MouseEvent, id: string) {
  e.preventDefault();
  history.pushState(null, "", `#p-${id}`);
  window.dispatchEvent(new Event(EVENT));
}

export const projectInUrl = () => /^#p-(.+)/.exec(location.hash)?.[1];

export function onOpenProject(handler: () => void) {
  const events = [EVENT, "popstate"];
  events.forEach((e) => window.addEventListener(e, handler));
  return () => events.forEach((e) => window.removeEventListener(e, handler));
}
