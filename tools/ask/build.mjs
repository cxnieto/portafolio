// Reads the README of every repository the site links to and writes public/ask.json.
// Run it again after changing a README: npm run ask:build
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { createServer } from "vite";
import { passages } from "./passages.mjs";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { items } = await server.ssrLoadModule("/src/data/items.ts");
await server.close();

const read = async ({ id, repo }) => {
  const sha = execFileSync("git", ["ls-remote", repo, "HEAD"], { encoding: "utf8" }).slice(0, 40);
  const res = await fetch(`${repo.replace("github.com", "raw.githubusercontent.com")}/${sha}/README.md`);
  if (!res.ok) throw new Error(`${repo}: README.md answered ${res.status}`);
  return { id, sha, passages: passages(await res.text()) };
};

const linked = items.filter((i) => i.repo);
const projects = [];
for (let i = 0; i < linked.length; i += 8) projects.push(...(await Promise.all(linked.slice(i, i + 8).map(read))));

writeFileSync("public/ask.json", JSON.stringify({ read: new Date().toISOString().slice(0, 10), projects }));
console.log(`${projects.length} READMEs, ${projects.reduce((n, p) => n + p.passages.length, 0)} passages`);
