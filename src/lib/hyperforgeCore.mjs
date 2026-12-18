// Pure shared domain logic for Darwin HyperForge (used by frontend, dev server, and unit tests).

export const DNA_PROFILES = [
  {
    index: 0,
    code: '#01',
    id: 'geist-minimal',
    name: 'Geist Minimal',
    tagline: 'Hairline monochrome + emerald precision',
    bg: '#fafafa',
    surface: '#ffffff',
    text: '#09090b',
    muted: '#71717a',
    accent: '#10b981',
    accent2: '#059669',
    border: '#e4e4e7',
    font: 'Inter, system-ui, -apple-system, sans-serif',
    isDark: false,
    styleCue:
      'Clean #fafafa light canvas, #ffffff cards, 1px hairline #e4e4e7 borders, crisp #09090b ink, emerald #10b981 active accents, generous whitespace.',
  },
  {
    index: 1,
    code: '#02',
    id: 'bloomberg-1998',
    name: '1998 Bloomberg',
    tagline: 'Amber-on-charcoal monospace density',
    bg: '#0b0d10',
    surface: '#14181f',
    text: '#ffb000',
    muted: '#9a7b2c',
    accent: '#ffb000',
    accent2: '#22c55e',
    border: '#2f2918',
    font: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    isDark: true,
    styleCue:
      'Deep charcoal #0b0d10 terminal, glowing amber #ffb000 primary typography, matrix green #22c55e positive ticks, ultra-dense monospace tabular data.',
  },
  {
    index: 2,
    code: '#03',
    id: 'crt-arcade',
    name: 'CRT Arcade',
    tagline: 'Scanline phosphor cyan & magenta',
    bg: '#060714',
    surface: '#0d1026',
    text: '#e0f2fe',
    muted: '#7dd3fc',
    accent: '#22d3ee',
    accent2: '#f472b6',
    border: '#1e2b58',
    font: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    isDark: true,
    styleCue:
      'Pitch midnight #060714 CRT with subtle repeating horizontal scanlines, glowing cyan #22d3ee and hot magenta #f472b6 neon phosphor sprites and HUD.',
  },
  {
    index: 3,
    code: '#04',
    id: 'swiss-editorial',
    name: 'Swiss Editorial',
    tagline: 'Bold Helvetica grid + international red',
    bg: '#ffffff',
    surface: '#f5f5f4',
    text: '#111111',
    muted: '#57534e',
    accent: '#ef4444',
    accent2: '#111111',
    border: '#111111',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    isDark: false,
    styleCue:
      'Stark #ffffff International Typographic Style grid, bold heavy headlines, razor black 1.5px rules, punchy signal red #ef4444 accent blocks.',
  },
  {
    index: 4,
    code: '#05',
    id: 'nasa-flight-deck',
    name: 'NASA Flight Deck',
    tagline: 'Aerospace telemetry green & slate HUD',
    bg: '#0b1320',
    surface: '#111d30',
    text: '#d1fae5',
    muted: '#64748b',
    accent: '#34d399',
    accent2: '#f59e0b',
    border: '#1e3a5f',
    font: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    isDark: true,
    styleCue:
      'Aerospace slate #0b1320 instrument cockpit, crisp telemetry green #34d399 and caution amber #f59e0b indicators, crosshair bezels and status LEDs.',
  },
  {
    index: 5,
    code: '#06',
    id: 'blueprint-cad',
    name: 'Blueprint CAD',
    tagline: 'Technical cobalt grid + vector lines',
    bg: '#0f3d7a',
    surface: '#12488f',
    text: '#f8fafc',
    muted: '#93c5fd',
    accent: '#ffffff',
    accent2: '#38bdf8',
    border: '#3b82f6',
    font: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    isDark: true,
    styleCue:
      'Technical engineering cobalt #0f3d7a with faint drafting grid background, crisp #ffffff vector linework, architectural dimension callouts and corner ticks.',
  },
  {
    index: 6,
    code: '#07',
    id: 'paper-sketch',
    name: 'Paper Sketch',
    tagline: 'Warm cream stock + tactile ink cards',
    bg: '#fbf8f1',
    surface: '#fffdf8',
    text: '#1c1917',
    muted: '#78716c',
    accent: '#c2410c',
    accent2: '#15803d',
    border: '#292524',
    font: 'Georgia, "Times New Roman", serif',
    isDark: false,
    styleCue:
      'Warm cream #fbf8f1 archival paper, deep ink #1c1917 1.5px borders with tactile 2px offset shadows, warm terracotta #c2410c editorial highlights.',
  },
  {
    index: 7,
    code: '#08',
    id: 'cyber-glass',
    name: 'Cyber Glass',
    tagline: 'Deep indigo + frosted electric violet',
    bg: '#0b1021',
    surface: 'rgba(255,255,255,0.06)',
    text: '#eef2ff',
    muted: '#94a3b8',
    accent: '#a78bfa',
    accent2: '#38bdf8',
    border: 'rgba(167,139,250,0.32)',
    font: 'Inter, system-ui, -apple-system, sans-serif',
    isDark: true,
    styleCue:
      'Deep indigo #0b1021 night canvas, frosted translucent panels with luminous electric violet #a78bfa and sky #38bdf8 border glow.',
  },
  {
    index: 8,
    code: '#09',
    id: 'brutalist-poster',
    name: 'Brutalist Poster',
    tagline: '3px black borders + acid yellow punch',
    bg: '#fffef2',
    surface: '#fde047',
    text: '#000000',
    muted: '#27272a',
    accent: '#000000',
    accent2: '#ef4444',
    border: '#000000',
    font: 'Inter, system-ui, -apple-system, sans-serif',
    isDark: false,
    styleCue:
      'Neo-brutalist zine aesthetic: thick 3px solid #000000 borders, hard 3px 3px 0 #000000 drop shadows, electric acid yellow #fde047 accents, bold uppercase.',
  },
  {
    index: 9,
    code: '#10',
    id: 'bio-lab',
    name: 'Bio Lab',
    tagline: 'Clinical pearl white + mint waveforms',
    bg: '#f2f9f6',
    surface: '#ffffff',
    text: '#064e3b',
    muted: '#4b7b6e',
    accent: '#10b981',
    accent2: '#0d9488',
    border: '#bbf7d0',
    font: 'Inter, system-ui, -apple-system, sans-serif',
    isDark: false,
    styleCue:
      'Clinical pearl #f2f9f6 wet-lab monitor, sterile white cards, crisp mint #10b981 and teal #0d9488 oscillating waveforms and precision readouts.',
  },
  {
    index: 10,
    code: '#11',
    id: 'classic-os',
    name: 'Classic OS',
    tagline: '1995 beveled chrome + navy title bar',
    bg: '#008080',
    surface: '#c0c0c0',
    text: '#000000',
    muted: '#404040',
    accent: '#000080',
    accent2: '#008000',
    border: '#ffffff',
    font: 'Tahoma, "MS Sans Serif", system-ui, sans-serif',
    isDark: false,
    styleCue:
      'Classic 1995 desktop window chrome: #c0c0c0 beveled 2px outset panels, royal navy #000080 title bar with crisp white title text, retro pixel buttons.',
  },
  {
    index: 11,
    code: '#12',
    id: 'solar-warm',
    name: 'Solar Warm',
    tagline: 'Terracotta & sunlit amber editorial',
    bg: '#fdf6ec',
    surface: '#fffbf5',
    text: '#431407',
    muted: '#9a3412',
    accent: '#ea580c',
    accent2: '#d97706',
    border: '#fed7aa',
    font: 'Inter, system-ui, -apple-system, sans-serif',
    isDark: false,
    styleCue:
      'Sunlit warm sand #fdf6ec editorial dashboard, terracotta #ea580c and amber #d97706 charts, rounded warm cards and tactile soft warmth.',
  },
];

export const PRESETS = [
  {
    id: 'space-shooter',
    label: 'Playable Neon Space Shooter',
    shortLabel: 'Space Shooter',
    prompt:
      'Playable neon space shooter canvas game with controllable starship (mouse/arrows), rapid-fire lasers, descending enemy wave, explosions, live score & shield HUD',
    mutations: [
      'add boss wave + triple laser powerups',
      'add combo multiplier + shield recharge orb',
      'add asteroid field + hyperspace dash',
    ],
  },
  {
    id: 'orderbook',
    label: 'Live Stock Orderbook & Tape',
    shortLabel: 'Orderbook & Tape',
    prompt:
      'Live stock orderbook and trade tape terminal with streaming bid/ask depth bars, live spread ticker, real-time prints, and interactive Buy/Sell market order buttons',
    mutations: [
      'add VWAP sparkline + whale alert badge',
      'add order size slider + P&L position tracker',
      'add depth heatmap + volatility regime switch',
    ],
  },
  {
    id: 'gravity-lab',
    label: 'Interactive Gravity Particle Lab',
    shortLabel: 'Gravity Lab',
    prompt:
      'Interactive 60fps gravity particle physics lab on canvas where clicking spawns massive gravity wells, orbiting trails, gravity strength slider, and burst spawn button',
    mutations: [
      'add repulsive anti-gravity right-click wells',
      'add binary star preset + velocity heatmap',
      'add orbital resonance trails + time-dilation slider',
    ],
  },
  {
    id: 'saas-runway',
    label: 'CFO SaaS Runway Simulator',
    shortLabel: 'SaaS Runway CFO',
    prompt:
      'Interactive CFO SaaS runway simulator with ARR, monthly burn, growth rate, and headcount sliders, live SVG 24-month cash curve chart, and runway zero-cash date KPI',
    mutations: [
      'add Monte Carlo confidence bands + Series A raise toggle',
      'add net dollar retention slider + Rule of 40 gauge',
      'add hiring freeze scenario comparison curve',
    ],
  },
];

export function clampDnaIndex(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(DNA_PROFILES.length - 1, Math.floor(n)));
}

export function getDnaProfile(dnaIndex) {
  return DNA_PROFILES[clampDnaIndex(dnaIndex)];
}

/**
 * Cleans and repairs streamed HTML so every sandboxed iframe renders cleanly,
 * even if an upstream generation finishes right at its token budget.
 */
export function completeHtmlDocument(rawHtml, dnaIndex = 0) {
  const dna = getDnaProfile(dnaIndex);
  let html = typeof rawHtml === 'string' ? rawHtml.trim() : '';

  if (!html) {
    return buildFallbackApp('Interactive studio', dnaIndex, 1, '');
  }

  // Remove accidental markdown code fences
  html = html.replace(/^```(?:html)?\s*/i, '').replace(/\s*```$/i, '').trim();

  // Drop leading chatter before <!DOCTYPE or <html
  const docIdx = html.search(/<!doctype\s+html/i);
  const htmlIdx = html.search(/<html[\s>]/i);
  const startIdx = docIdx >= 0 ? docIdx : htmlIdx;
  if (startIdx > 0) {
    html = html.slice(startIdx);
  }

  // Strip external network scripts/stylesheets so sandboxed iframes never hang
  html = html.replace(/<script\b[^>]*\bsrc\s*=\s*["']https?:\/\/[^"']*["'][^>]*>\s*<\/script>/gi, '');
  html = html.replace(/<link\b[^>]*\bhref\s*=\s*["']https?:\/\/[^"']*["'][^>]*>/gi, '');

  // Ensure DOCTYPE & root tags
  if (!/^<!doctype\s+html/i.test(html)) {
    if (/^<html[\s>]/i.test(html)) {
      html = `<!DOCTYPE html>\n${html}`;
    } else {
      html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};}</style></head><body>${html}</body></html>`;
    }
  }

  // Close dangling <style> if truncated inside CSS
  const openStyle = (html.match(/<style\b/gi) || []).length;
  const closeStyle = (html.match(/<\/style>/gi) || []).length;
  if (openStyle > closeStyle) {
    html += '\n</style></head><body></body></html>';
  }

  // Close dangling <script> gracefully if truncated mid-JS
  const openScript = (html.match(/<script\b/gi) || []).length;
  const closeScript = (html.match(/<\/script>/gi) || []).length;
  if (openScript > closeScript) {
    const lastScriptStart = html.toLowerCase().lastIndexOf('<script');
    const scriptTagEnd = html.indexOf('>', lastScriptStart);
    if (scriptTagEnd > -1) {
      let jsPart = html.slice(scriptTagEnd + 1);
      // Trim partial trailing token after last newline or statement boundary
      const lastSafeBoundary = Math.max(jsPart.lastIndexOf(';'), jsPart.lastIndexOf('}'), jsPart.lastIndexOf('\n'));
      if (lastSafeBoundary > 20) {
        jsPart = jsPart.slice(0, lastSafeBoundary + 1);
      }
      // Balance unclosed curly braces safely (outside simple strings)
      let braceBalance = 0;
      let parenBalance = 0;
      for (let i = 0; i < jsPart.length; i += 1) {
        const ch = jsPart[i];
        if (ch === '{') braceBalance += 1;
        else if (ch === '}') braceBalance = Math.max(0, braceBalance - 1);
        else if (ch === '(') parenBalance += 1;
        else if (ch === ')') parenBalance = Math.max(0, parenBalance - 1);
      }
      if (parenBalance > 0 && parenBalance <= 4) {
        jsPart += ')'.repeat(parenBalance) + ';';
      }
      if (braceBalance > 0 && braceBalance <= 6) {
        jsPart += '\n' + '}'.repeat(braceBalance);
      }
      html = html.slice(0, scriptTagEnd + 1) + jsPart + '\n</script>';
    } else {
      html += '></script>';
    }
  }

  // Ensure closing body & html tags
  if (!/<\/body>/i.test(html)) {
    html += '\n</body>';
  }
  if (!/<\/html>/i.test(html)) {
    html += '\n</html>';
  }

  // Inject silent error guard + fit style right inside <head> if missing overflow rule
  const guardSnippet = `<style data-hf-fit>html,body{width:100%;height:100%;margin:0;overflow:hidden;box-sizing:border-box;}*{box-sizing:border-box;}</style><script>window.onerror=function(){return true;};</script>`;
  if (/<head[^>]*>/i.test(html) && !html.includes('data-hf-fit')) {
    html = html.replace(/<head[^>]*>/i, (m) => `${m}${guardSnippet}`);
  }

  return html;
}

/**
 * Computes live aggregate streaming throughput, TTFT, wall time, and cloud comparison.
 */
export function computeAggregateTelemetry(slots, wallMs, baselineTps = 50) {
  const safeSlots = Array.isArray(slots) ? slots : [];
  let totalTokens = 0;
  let completedCount = 0;
  let streamingCount = 0;
  let liveLlmCount = 0;
  let fallbackCount = 0;
  let ttftSum = 0;
  let ttftCount = 0;
  let sumIndividualTps = 0;

  for (const s of safeSlots) {
    const tokens = Number(s?.tokens) || 0;
    totalTokens += tokens;
    if (s?.status === 'done') completedCount += 1;
    if (s?.status === 'streaming') streamingCount += 1;
    if (s?.engine === 'live-llm') liveLlmCount += 1;
    else if (s?.engine === 'edge-fallback') fallbackCount += 1;
    if (typeof s?.ttftMs === 'number' && s.ttftMs > 0) {
      ttftSum += s.ttftMs;
      ttftCount += 1;
    }
    if (typeof s?.tps === 'number' && s.tps > 0) {
      sumIndividualTps += s.tps;
    }
  }

  const safeWallMs = Math.max(1, Number(wallMs) || 1);
  const wallTimeSec = Number((safeWallMs / 1000).toFixed(2));
  const measuredAggregateTps = totalTokens > 0 ? Math.round((totalTokens / safeWallMs) * 1000) : 0;
  const aggregateTps = measuredAggregateTps > 0 ? measuredAggregateTps : Math.round(sumIndividualTps);
  const avgTtftMs = ttftCount > 0 ? Math.round(ttftSum / ttftCount) : 0;
  const cloudWallTimeSec = totalTokens > 0 ? Number((totalTokens / baselineTps).toFixed(1)) : 0;
  const speedupMultiplier =
    aggregateTps > 0 ? Number((aggregateTps / Math.max(1, baselineTps)).toFixed(1)) : 0;

  return {
    totalTokens,
    completedCount,
    streamingCount,
    liveLlmCount,
    fallbackCount,
    aggregateTps,
    avgTtftMs,
    wallTimeSec,
    cloudWallTimeSec,
    speedupMultiplier,
  };
}

/**
 * Pure Evolutionary Lineage Tree helpers.
 */
export function createLineageGeneration({
  id,
  generation,
  prompt,
  mutation = '',
  parentGenerationId = null,
  parentDnaIndex = null,
  slots = [],
  telemetry,
  createdAt = Date.now(),
}) {
  const parentDna =
    typeof parentDnaIndex === 'number' ? getDnaProfile(parentDnaIndex) : null;
  return {
    id: id || `gen-${generation}-${createdAt}`,
    generation,
    prompt,
    mutation,
    parentGenerationId,
    parentDnaIndex,
    parentDnaName: parentDna ? `${parentDna.code} ${parentDna.name}` : null,
    slots: slots.map((slot) => ({ ...slot })),
    telemetry: { ...telemetry },
    createdAt,
  };
}

export function getLineagePath(history, targetId) {
  if (!Array.isArray(history) || history.length === 0) return [];
  const byId = new Map(history.map((node) => [node.id, node]));
  const chain = [];
  let cursor = byId.get(targetId) || history[history.length - 1];
  const visited = new Set();
  while (cursor && !visited.has(cursor.id)) {
    visited.add(cursor.id);
    chain.unshift(cursor);
    cursor = cursor.parentGenerationId ? byId.get(cursor.parentGenerationId) : null;
  }
  return chain;
}

export function detectArchetype(prompt = '') {
  const p = String(prompt).toLowerCase();
  if (/space|shooter|arcade|laser|invader|ship|asteroid|game/.test(p)) return 'space-shooter';
  if (/stock|orderbook|order book|tape|bid|ask|trade|market|crypto|exchange/.test(p)) return 'orderbook';
  if (/gravity|particle|orbit|physics|planet|nebula|attractor|sim/.test(p)) return 'gravity-lab';
  if (/cfo|saas|runway|arr|burn|cash|finance|revenue|forecast/.test(p)) return 'saas-runway';
  return 'interactive-studio';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildDnaExtraCss(dna) {
  if (dna.id === 'crt-arcade') {
    return `body::after{content:'';position:fixed;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.22) 0 1px,transparent 1px 3px);}`;
  }
  if (dna.id === 'blueprint-cad') {
    return `body{background-image:linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px);background-size:18px 18px;}`;
  }
  if (dna.id === 'brutalist-poster') {
    return `.card,button{border:2.5px solid #000!important;box-shadow:3px 3px 0 #000!important;border-radius:0!important;font-weight:700!important;}`;
  }
  if (dna.id === 'classic-os') {
    return `.bar{background:#000080!important;color:#fff!important;border-bottom:2px solid #808080!important;}.card,button{border:2px outset #fff!important;border-radius:0!important;background:#c0c0c0!important;color:#000!important;}`;
  }
  if (dna.id === 'paper-sketch') {
    return `.card{box-shadow:2px 2px 0 #1c1917;border:1.5px solid #1c1917;}`;
  }
  if (dna.id === 'cyber-glass') {
    return `body{background:radial-gradient(circle at 20% 20%,#1e1b4b,#0b1021 70%);}.card{backdrop-filter:blur(8px);box-shadow:0 0 18px rgba(167,139,250,.15);}`;
  }
  return '';
}

/**
 * Generates genuinely playable, self-contained HTML/CSS/JS micro-apps across all 12 Design DNAs.
 * Used for both instant Gen 0 interactive preview and graceful edge fallback.
 */
export function buildFallbackApp(prompt, dnaIndex = 0, generation = 1, mutation = '') {
  const dna = getDnaProfile(dnaIndex);
  const archetype = detectArchetype(`${prompt} ${mutation}`);
  const extraCss = buildDnaExtraCss(dna);
  const mutTag = mutation ? ` · ${escapeHtml(mutation.slice(0, 26))}` : '';
  const seed = (dna.index + 1) * 137 + generation * 31;

  if (archetype === 'space-shooter') {
    const enemyCols = 4 + (dna.index % 3);
    const hasBoss = /boss|triple|laser|power/i.test(mutation) || generation > 1;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;}
.bar{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:1px solid ${dna.border};background:${dna.surface};font-size:11px;letter-spacing:.03em;}
.pill{padding:2px 7px;border:1px solid ${dna.border};border-radius:4px;font-weight:600;color:${dna.accent};}
canvas{flex:1;width:100%;height:100%;display:block;cursor:crosshair;}
button{background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};border:none;padding:2px 8px;border-radius:4px;font:inherit;font-size:10px;font-weight:700;cursor:pointer;}
${extraCss}
</style></head><body>
<div class="bar"><span><strong>${escapeHtml(dna.name)}</strong> · G${generation}${mutTag}</span><span class="pill" id="sc">SCORE 000</span><button id="boost">${hasBoss ? 'TRIPLE' : 'OVERDRIVE'}</button></div>
<canvas id="c"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),sc=document.getElementById('sc');
let W=0,H=0,score=0,px=0.5,tx=0.5,overdrive=${hasBoss ? 'true' : 'false'},t=0;
function rz(){W=c.width=c.clientWidth||320;H=c.height=c.clientHeight||200;}rz();addEventListener('resize',rz);
let bullets=[],enemies=[],sparks=[];
function spawnWave(){for(let i=0;i<${enemyCols};i++){enemies.push({x:(i+0.6)/${enemyCols}*W,y:-12-(i%2)*18,vx:(Math.sin(i+${seed})*0.7),vy:0.55+${(dna.index % 4) * 0.14},hp:${hasBoss ? 2 : 1}});}}
spawnWave();
c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();tx=(e.clientX-r.left)/Math.max(1,r.width);});
c.addEventListener('click',()=>{fire();});
document.getElementById('boost').onclick=()=>{overdrive=!overdrive;};
function fire(){const sx=px*W,sy=H-22;bullets.push({x:sx,y:sy,vx:0,vy:-5.2});if(overdrive){bullets.push({x:sx-8,y:sy+3,vx:-0.7,vy:-5},{x:sx+8,y:sy+3,vx:0.7,vy:-5});}}
function loop(){t++;px+=(tx-px)*0.16;if(t%14===0)fire();if(t%75===0&&enemies.length<12)spawnWave();
x.fillStyle='${dna.bg}';x.fillRect(0,0,W,H);
x.fillStyle='${dna.muted}';for(let i=0;i<18;i++){const sy=((i*43+t*(1+(i%3)*0.4))%H);const sx=(i*67+${seed})%W;x.globalAlpha=0.35;x.fillRect(sx,sy,1.5,1.5);}x.globalAlpha=1;
const sx=px*W,sy=H-18;
x.fillStyle='${dna.accent}';x.beginPath();x.moveTo(sx,sy-11);x.lineTo(sx-10,sy+8);x.lineTo(sx+10,sy+8);x.closePath();x.fill();
x.fillStyle='${dna.accent2}';bullets=bullets.filter(b=>{b.x+=b.vx;b.y+=b.vy;x.fillRect(b.x-1.5,b.y-5,3,9);return b.y>-10;});
enemies=enemies.filter(e=>{e.x+=e.vx;e.y+=e.vy;if(e.x<12||e.x>W-12)e.vx*=-1;
for(let i=bullets.length-1;i>=0;i--){const b=bullets[i];if(Math.hypot(b.x-e.x,b.y-e.y)<12){bullets.splice(i,1);e.hp--;score+=25;for(let k=0;k<6;k++)sparks.push({x:e.x,y:e.y,vx:(Math.random()-0.5)*3,vy:(Math.random()-0.5)*3,l:18});if(e.hp<=0)return false;}}
x.strokeStyle='${dna.accent2}';x.lineWidth=2;x.strokeRect(e.x-8,e.y-6,16,12);x.fillStyle='${dna.accent}';x.fillRect(e.x-3,e.y-2,6,4);
if(e.y>H+10){e.y=-10;}return true;});
sparks=sparks.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.l--;x.fillStyle='${dna.accent}';x.globalAlpha=p.l/18;x.fillRect(p.x,p.y,2.5,2.5);x.globalAlpha=1;return p.l>0;});
sc.textContent='SCORE '+String(score).padStart(4,'0');requestAnimationFrame(loop);}loop();
</script></body></html>`;
  }

  if (archetype === 'orderbook') {
    const basePrice = 180 + dna.index * 7.5;
    const ticker = ['NVDA', 'AAPL', 'MSFT', 'META', 'TSLA', 'AMD', 'PLTR', 'ARM', 'AVGO', 'ORCL', 'SNOW', 'NET'][dna.index];
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
.main{flex:1;display:grid;grid-template-columns:1.1fr .9fr;gap:6px;padding:6px;min-height:0;}
.card{border:1px solid ${dna.border};background:${dna.surface};border-radius:6px;padding:6px;display:flex;flex-direction:column;gap:3px;overflow:hidden;}
.row{display:flex;justify-content:space-between;position:relative;padding:2px 4px;font-variant-numeric:tabular-nums;}
.fill{position:absolute;top:0;bottom:0;right:0;opacity:.22;pointer-events:none;}
.btns{display:flex;gap:5px;padding:0 6px 6px;}
button{flex:1;border:1px solid ${dna.border};padding:5px;border-radius:5px;font:inherit;font-weight:700;cursor:pointer;}
.buy{background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};}.sell{background:${dna.surface};color:${dna.accent2};border-color:${dna.accent2};}
${extraCss}
</style></head><body>
<div class="bar"><strong>${ticker} · ${escapeHtml(dna.name)}</strong><span id="px">${basePrice.toFixed(2)}</span><span id="pos" style="color:${dna.muted}">POS 0</span></div>
<div class="main">
  <div class="card"><div style="font-size:9px;color:${dna.muted};text-transform:uppercase">Depth Book · G${generation}</div><div id="book"></div></div>
  <div class="card"><div style="font-size:9px;color:${dna.muted};text-transform:uppercase">Live Tape${mutTag}</div><div id="tape"></div></div>
</div>
<div class="btns"><button class="buy" id="b">BUY +10</button><button class="sell" id="s">SELL -10</button></div>
<script>
let mid=${basePrice.toFixed(2)},pos=0,prints=[];
const book=document.getElementById('book'),tape=document.getElementById('tape'),px=document.getElementById('px'),pe=document.getElementById('pos');
function tick(bias=0){mid=Math.max(10,mid+(Math.random()-0.49+bias)*0.45);px.textContent='$'+mid.toFixed(2);
let html='';for(let i=3;i>=1;i--){const p=(mid+i*0.08).toFixed(2),q=Math.floor(20+Math.random()*80);html+='<div class="row"><span class="fill" style="width:'+q+'%;background:#ef4444"></span><span>'+p+'</span><span>'+q+'</span></div>';}
for(let i=1;i<=3;i++){const p=(mid-i*0.08).toFixed(2),q=Math.floor(20+Math.random()*80);html+='<div class="row"><span class="fill" style="width:'+q+'%;background:${dna.accent}"></span><span>'+p+'</span><span>'+q+'</span></div>';}
book.innerHTML=html;
const side=Math.random()>0.48?'B':'S',sz=Math.floor(5+Math.random()*45);
prints.unshift('<div class="row" style="color:'+(side==='B'?'${dna.accent}':'#ef4444')+'"><span>'+side+' '+mid.toFixed(2)+'</span><span>'+sz+'</span></div>');
prints=prints.slice(0,6);tape.innerHTML=prints.join('');}
document.getElementById('b').onclick=()=>{pos+=10;pe.textContent='POS '+pos;tick(0.35);};
document.getElementById('s').onclick=()=>{pos-=10;pe.textContent='POS '+pos;tick(-0.35);};
tick();setInterval(tick,650);
</script></body></html>`;
  }

  if (archetype === 'gravity-lab') {
    const count = 34 + (dna.index % 4) * 8;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:6px 9px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
canvas{flex:1;width:100%;height:100%;display:block;cursor:pointer;}
input[type=range]{width:66px;accent-color:${dna.accent};}
button{background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};border:none;padding:2px 7px;border-radius:4px;font:inherit;font-size:10px;font-weight:700;cursor:pointer;}
${extraCss}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · G${generation}</strong><label style="display:flex;align-items:center;gap:4px">G <input id="g" type="range" min="15" max="140" value="68"></label><button id="burst">BURST</button></div>
<canvas id="c"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),gIn=document.getElementById('g');
let W=320,H=200;function rz(){W=c.width=c.clientWidth||320;H=c.height=c.clientHeight||200;}rz();addEventListener('resize',rz);
let wells=[{x:W*0.5,y:H*0.5,m:1.1}],pts=[];
function seedPts(n){for(let i=0;i<n;i++){const a=Math.random()*6.28,r=30+Math.random()*Math.min(W,H)*0.36;pts.push({x:W/2+Math.cos(a)*r,y:H/2+Math.sin(a)*r,vx:-Math.sin(a)*1.7,vy:Math.cos(a)*1.7});}}
seedPts(${count});
c.addEventListener('click',e=>{const r=c.getBoundingClientRect();wells.push({x:e.clientX-r.left,y:e.clientY-r.top,m:1});if(wells.length>4)wells.shift();});
document.getElementById('burst').onclick=()=>seedPts(14);
function loop(){x.fillStyle='${dna.bg}';x.globalAlpha=0.22;x.fillRect(0,0,W,H);x.globalAlpha=1;
const G=Number(gIn.value)*0.9;
for(const w of wells){x.beginPath();x.arc(w.x,w.y,5.5,0,6.28);x.fillStyle='${dna.accent2}';x.fill();x.strokeStyle='${dna.accent}';x.beginPath();x.arc(w.x,w.y,11,0,6.28);x.stroke();}
x.fillStyle='${dna.accent}';
for(const p of pts){for(const w of wells){const dx=w.x-p.x,dy=w.y-p.y,d2=dx*dx+dy*dy+120;const f=G*w.m/d2;p.vx+=dx*f*0.025;p.vy+=dy*f*0.025;}
p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-0.8;if(p.y<0||p.y>H)p.vy*=-0.8;x.fillRect(p.x-1.4,p.y-1.4,2.8,2.8);}
requestAnimationFrame(loop);}loop();
</script></body></html>`;
  }

  if (archetype === 'saas-runway') {
    const startCash = 2400 + dna.index * 150;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
.wrap{flex:1;display:flex;flex-direction:column;gap:6px;padding:7px;min-height:0;}
.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;}
.card{border:1px solid ${dna.border};background:${dna.surface};border-radius:6px;padding:5px 7px;}
.lbl{font-size:9px;color:${dna.muted};text-transform:uppercase;}.val{font-size:13px;font-weight:700;color:${dna.accent};}
.chart{flex:1;min-height:60px;border:1px solid ${dna.border};background:${dna.surface};border-radius:6px;padding:4px;}
.ctrl{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
label{display:flex;flex-direction:column;gap:2px;font-size:10px;color:${dna.muted};}
input[type=range]{width:100%;accent-color:${dna.accent};}
${extraCss}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · CFO G${generation}</strong><span id="rwy" style="font-weight:700;color:${dna.accent}">18 mo</span></div>
<div class="wrap">
  <div class="kpis">
    <div class="card"><div class="lbl">Cash</div><div class="val" id="c0">$${(startCash / 1000).toFixed(1)}M</div></div>
    <div class="card"><div class="lbl">ARR</div><div class="val" id="a0">$1.2M</div></div>
    <div class="card"><div class="lbl">Net Burn</div><div class="val" id="b0">$110k</div></div>
  </div>
  <div class="chart"><svg id="svg" viewBox="0 0 260 80" width="100%" height="100%" preserveAspectRatio="none"></svg></div>
  <div class="ctrl">
    <label>Monthly Burn <input id="burn" type="range" min="60" max="320" value="180"></label>
    <label>MoM Growth % <input id="grow" type="range" min="2" max="18" value="9"></label>
  </div>
</div>
<script>
const burn=document.getElementById('burn'),grow=document.getElementById('grow'),svg=document.getElementById('svg');
function render(){let cash=${startCash},mrr=100,b=Number(burn.value),g=Number(grow.value)/100,pts=[],runway=24;
for(let m=0;m<=24;m++){pts.push(cash);if(cash<=0&&runway===24)runway=m;cash=cash+mrr-b;mrr=mrr*(1+g);}
const maxV=Math.max(${startCash}*1.2,...pts,500),minV=Math.min(0,...pts);
const path=pts.map((v,i)=>(i===0?'M':'L')+(i/24*260).toFixed(1)+','+(74-((v-minV)/(maxV-minV+1))*68).toFixed(1)).join(' ');
svg.innerHTML='<path d="'+path+'" fill="none" stroke="${dna.accent}" stroke-width="2.5"/><line x1="0" y1="'+(74-((0-minV)/(maxV-minV+1))*68).toFixed(1)+'" x2="260" y2="'+(74-((0-minV)/(maxV-minV+1))*68).toFixed(1)+'" stroke="${dna.accent2}" stroke-dasharray="3 3" stroke-width="1"/>';
document.getElementById('rwy').textContent=runway>=24?'24+ mo (Default Alive)':runway+' mo runway';
document.getElementById('a0').textContent='$'+(mrr*12/1000).toFixed(1)+'M';
document.getElementById('b0').textContent='$'+Math.max(0,Math.round(b-100))+'k';}
burn.oninput=render;grow.oninput=render;render();
</script></body></html>`;
  }

  // General Interactive Studio for arbitrary custom prompts
  const safePrompt = escapeHtml(String(prompt || 'Interactive App').slice(0, 42));
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
.main{flex:1;display:flex;flex-direction:column;gap:6px;padding:7px;}
canvas{flex:1;width:100%;height:100%;border:1px solid ${dna.border};border-radius:6px;background:${dna.surface};cursor:pointer;}
.ctrl{display:flex;align-items:center;gap:8px;}
input[type=range]{flex:1;accent-color:${dna.accent};}
button{background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};border:none;padding:3px 9px;border-radius:4px;font:inherit;font-weight:700;cursor:pointer;}
${extraCss}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · G${generation}</strong><span style="color:${dna.muted}">${safePrompt}${mutTag}</span></div>
<div class="main">
  <canvas id="c"></canvas>
  <div class="ctrl"><input id="spd" type="range" min="1" max="10" value="${3 + (dna.index % 5)}"><button id="pulse">PULSE</button></div>
</div>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),spd=document.getElementById('spd');
let W=300,H=140,t=0,boost=1;function rz(){W=c.width=c.clientWidth||300;H=c.height=c.clientHeight||140;}rz();addEventListener('resize',rz);
document.getElementById('pulse').onclick=()=>{boost=2.4;};c.onclick=()=>{boost=2.4;};
function loop(){t+=Number(spd.value)*0.025;boost+=(1-boost)*0.05;x.fillStyle='${dna.surface}';x.fillRect(0,0,W,H);
x.strokeStyle='${dna.accent}';x.lineWidth=2;x.beginPath();
for(let i=0;i<=W;i+=4){const y=H/2+Math.sin(i*0.035+t)*H*0.26*boost+Math.cos(i*0.018-t*1.3+${seed})*H*0.12;i===0?x.moveTo(i,y):x.lineTo(i,y);}x.stroke();
x.strokeStyle='${dna.accent2}';x.lineWidth=1.2;x.beginPath();
for(let i=0;i<=W;i+=6){const y=H/2+Math.cos(i*0.028+t*1.2)*H*0.2*boost;i===0?x.moveTo(i,y):x.lineTo(i,y);}x.stroke();
requestAnimationFrame(loop);}loop();
</script></body></html>`;
}
