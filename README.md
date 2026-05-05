# Funnel Strategy Engine — Powered by FunnelAI

React + Tailwind + Vite project.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project flow

Hero → Input Form → Validation → AI Loading Simulation → Results → Email Gate → Consultation CTA

## Notes

- No external API is used.
- Strategy output is simulated locally in `src/logic/generateStrategy.js`.
- Email gate uses local state only and is ready to connect to a real backend later.
