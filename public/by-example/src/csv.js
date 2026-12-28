/** Reads CSV, TSV or `;` files, quotes included. The separator is the one that gives the most even rows. */
export function parse(text) {
  text = text.replace(/^\uFEFF/, "");
  const read = (by) => {
    const rows = [[""]];
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i], row = rows.at(-1);
      if (quoted) {
        if (c !== '"') row[row.length - 1] += c;
        else if (text[i + 1] === '"') row[row.length - 1] += text[++i];
        else quoted = false;
      } else if (c === '"' && row.at(-1) === "") quoted = true;
      else if (c === by) row.push("");
      else if (c === "\n") rows.push([""]);
      else if (c !== "\r" || text[i + 1] !== "\n") row[row.length - 1] += c;
    }
    return rows.filter((r) => r.length > 1 || r[0] !== "");
  };
  const even = (rows) => (rows[0]?.length > 1 ? (rows.filter((r) => r.length === rows[0].length).length / rows.length) * 100 + Math.min(rows[0].length, 20) : 0);
  const best = [",", "\t", ";", "|"].map(read).sort((a, b) => even(b) - even(a))[0];
  const rows = even(best) > 60 ? best : read(null);
  const width = Math.max(0, ...rows.map((r) => r.length));
  return rows.map((r) => [...r, ...Array(width - r.length).fill("")]);
}

const quote = (s) => (/[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s);
export const write = (rows) => rows.map((r) => r.map((c) => quote(c ?? "")).join(",")).join("\r\n") + "\r\n";
