const EVENT = "open-game";

export const openGame = (id: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: id }));

export function onOpenGame(handler: (id: string) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
