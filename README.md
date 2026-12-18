# Darwin HyperForge

**Real-Time Evolutionary Software Multiverse** — spawn **12 live, interactive HTML5 web apps simultaneously** over 12 parallel SSE streams, play any tile fullscreen, and breed the winner into Generation 2, 3, and beyond.

## Why Darwin HyperForge?

Most AI coding tools generate one UI sequentially over 30–120 seconds. Darwin HyperForge flips the interaction model into **real-time evolutionary selection**:

1. **12-Way Parallel Streaming (`api/evolve.ts`):** One prompt fans out simultaneously across 12 Vercel Edge SSE streams—each steered by a radically different **Design DNA** (`Geist Minimal`, `1998 Bloomberg`, `CRT Arcade`, `Swiss Editorial`, `NASA Flight Deck`, `Blueprint CAD`, `Paper Sketch`, `Cyber Glass`, `Brutalist Poster`, `Bio Lab`, `Classic OS`, `Solar Warm`).
2. **Zero-Latency Sandboxed Execution:** Each completed stream immediately renders inside an isolated `<iframe sandbox="allow-scripts">` with zero external CDN dependencies.
3. **Interactive Play & Darwinian Evolution:** Click **Play** on any tile to use it fullscreen, inspect or download its standalone `.html`, or enter a live mutation (e.g. *"add boss wave + laser powerups"*) to breed **12 evolved Generation N+1 children** from that exact winner.
4. **Live Aggregate Throughput Tachometer:** Real-time measurement of aggregate `tok/s`, average TTFT, 12-app wall time, and speedup multiplier vs. a 50 tok/s sequential cloud baseline.
5. **Agent-Ready (`@uisdk` / `navigator.modelContext`):** Registers `spawn_multiverse`, `evolve_winner`, `open_fullscreen_app`, and `export_app_html`.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. By default, local development runs with the built-in zero-latency deterministic interactive fallback apps.

### Connecting a Fast OpenAI-Compatible Inference Endpoint

Copy `.env.example` to `.env.local` (or configure Vercel Production environment variables):

```bash
LLM_BASE_URL=https://api.example.com/v1
LLM_MODEL=your-fast-model-id
LLM_API_KEY=your-api-key
LLM_JSON_PREFILL=1
```

## Scripts

```bash
npm run typecheck   # TypeScript strict check
npm run test        # Unit + Edge SSE API tests
npm run build       # Production Vite bundle
```

## License

MIT — see [LICENSE](./LICENSE).
