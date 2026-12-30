# Portfolio — Christian Xavier Nieto

Applied AI Developer portfolio: https://christian-nieto.vercel.app

- React 19, TypeScript (`strict`) and Vite, with CSS Modules and no UI library
- Spanish and English, chosen from the browser language
- The home page is a map: four families of projects, with lines for the ones that use, run or review each other. Travel it with a click or the arrow keys
- [NEO](https://github.com/cxnieto/neo), my voice assistant, explained by sending it a phrase
- Test results drawn one square per case, including the ones that went badly
- Ask my projects: a search over the READMEs of my repositories that answers in their own words, with the line each quote comes from. It runs in the browser, with BM25 and a list of words that mean the same in Spanish and English; no server and no model
- Vercel Analytics and Speed Insights

## Run

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Ask my projects

`npm run ask:build` reads the READMEs again and writes `public/ask.json`. Run it after changing one: the quotes link to the commit that was read, so they never point to the wrong line, but they do get old.

`npm run ask:check` asks the questions in `tools/ask/questions.json`. Of 20 questions that were not used to adjust it, the first project is a right one in 18, and one of the first three is in 19. Of 15 things that are not in the READMEs, it says so in 14. An LLM wrote the questions, so real ones will do worse.

## Edit

- Interface text: `src/i18n/i18n.tsx`
- Projects, NEO, experience and stack: `src/data/content.ts`
- Families and links on the map: `src/data/worldMap.ts`
- Games: `src/data/games.ts`, with their screenshots in `public/games`
- Words that mean the same for the search: `src/ask.ts`
- Results: `src/data/experiments.ts`
- Colors and type: `src/index.css`
- Logo and link preview: `public/favicon.svg`, `public/og.png`
