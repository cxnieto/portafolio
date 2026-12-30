// Asks the questions in questions.json and counts the ones that find a right project. npm run ask:check
import { readFileSync } from "node:fs";
import { createServer } from "vite";

const load = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const { groups, absent } = load("./questions.json");

const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { createAsk } = await server.ssrLoadModule("/src/ask.ts");
const { aboutItem } = await server.ssrLoadModule("/src/data/items.ts");
await server.close();
const ask = createAsk(load("../../public/ask.json"), aboutItem);

let failed = 0;
for (const [name, list] of Object.entries(groups)) {
  let first = 0, three = 0;
  for (const [question, ...right] of list) {
    const ids = ask(question).hits.map((h) => h.id);
    if (right.includes(ids[0])) first++;
    if (ids.slice(0, 3).some((id) => right.includes(id))) three++;
    else console.log(`  miss: ${question} -> ${ids.join(", ") || "nothing"}`);
  }
  console.log(`${name}: right project first ${first}/${list.length}, in the first three ${three}/${list.length}`);
  failed += list.length - three;
}
const quiet = absent.filter((q) => {
  const { hits, missing } = ask(q);
  if (hits.length || !missing.length) console.log(`  should say no: ${q} -> ${hits.map((h) => h.id).join(", ")}`);
  return !hits.length && missing.length;
}).length;
console.log(`absent: says it is not there ${quiet}/${absent.length}`);
process.exitCode = process.argv.includes("--strict") && (failed || quiet < absent.length) ? 1 : 0;
