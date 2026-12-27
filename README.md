# Portfolio — Christian Xavier Nieto

Applied AI Developer portfolio: https://christian-nieto.vercel.app

- React 19, TypeScript (`strict`) and Vite, with CSS Modules and no UI library
- Spanish and English, chosen from the browser language
- The home page is a map: four families of projects, with lines for the ones that use, run or review each other. Travel it with a click or the arrow keys
- [NEO](https://github.com/cxnieto/neo), my voice assistant, explained by sending it a phrase
- Test results drawn one square per case, including the ones that went badly
- Vercel Analytics and Speed Insights

## Run

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Edit

- Interface text: `src/i18n/i18n.tsx`
- Projects, NEO, experience and stack: `src/data/content.ts`
- Families and links on the map: `src/data/worldMap.ts`
- Games: `src/data/games.ts`, with their screenshots in `public/games`
- Results: `src/data/experiments.ts`
- Colors and type: `src/index.css`
- Logo and link preview: `public/favicon.svg`, `public/og.png`
