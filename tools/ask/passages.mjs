const prose = (s) =>
  s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<(https?:[^>]+)>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\*\*|__/g, "")
    .replace(/(^|\s)[*_](\S(?:.*?\S)?)[*_](?=[\s.,;:)]|$)/g, "$1$2");

/** Takes the marks away and leaves what is inside `code` as it was written. */
const clean = (s) => {
  const code = [];
  const held = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${code.push(c) - 1}\u0000`);
  return prose(held).replace(/\u0000(\d+)\u0000/g, (_, n) => code[n]).replace(/\s+/g, " ").trim();
};

const cells = (row) => row.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map(clean);

/** Splits a README into paragraphs, list items and table rows: [heading, text, first line, last line]. */
export function passages(markdown) {
  const out = [];
  let heading = "", open = null, fence = "", header = null;

  const close = () => {
    const text = open && clean(open.lines.join(" "));
    if (text && text.split(" ").length > 3) out.push([heading, text, open.from, open.from + open.lines.length - 1]);
    open = null;
  };

  markdown.split(/\r?\n/).forEach((line, i, all) => {
    const mark = /^\s*(```+|~~~+)/.exec(line)?.[1];
    if (fence) {
      if (mark?.startsWith(fence)) fence = "";
      return;
    }
    if (mark) {
      close();
      fence = mark;
      return;
    }
    if (line.trim().startsWith("|")) {
      close();
      if (/^[\s|:-]+$/.test(line)) return;
      if (/^[\s|:-]+$/.test(all[i + 1] ?? "")) header = cells(line);
      else {
        const text = cells(line).map((c, n) => (n && c && header?.[n] ? `${header[n]}: ${c}` : c)).filter(Boolean).join(" · ");
        if (text) out.push([heading, text, i + 1, i + 1]);
      }
      return;
    }
    const title = /^#{1,6}\s+(.*)/.exec(line);
    if (title) {
      close();
      heading = clean(title[1]);
      return;
    }
    if (!line.trim()) return close();
    const item = /^\s*(?:[-*+]|\d+[.)])\s+(.*)/.exec(line);
    if (item || !open) {
      close();
      open = { from: i + 1, lines: [item ? item[1] : line] };
    } else open.lines.push(line);
  });
  close();
  return out;
}
