export const config = {
  runtime: 'edge',
};

interface DnaSpec {
  index: number;
  name: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accent2: string;
  border: string;
  font: string;
  isDark: boolean;
  cue: string;
}

const DNA_SPECS: DnaSpec[] = [
  {
    index: 0,
    name: 'Geist Minimal',
    bg: '#fafafa',
    surface: '#ffffff',
    text: '#09090b',
    muted: '#71717a',
    accent: '#10b981',
    accent2: '#059669',
    border: '#e4e4e7',
    font: 'Inter, system-ui, sans-serif',
    isDark: false,
    cue: 'clean #fafafa light bg, #fff cards, 1px #e4e4e7 borders, monochrome ink + #10b981 emerald accent',
  },
  {
    index: 1,
    name: '1998 Bloomberg',
    bg: '#0b0d10',
    surface: '#14181f',
    text: '#ffb000',
    muted: '#9a7b2c',
    accent: '#ffb000',
    accent2: '#22c55e',
    border: '#2f2918',
    font: 'ui-monospace, Menlo, monospace',
    isDark: true,
    cue: 'deep charcoal #0b0d10, glowing amber #ffb000 + terminal green #22c55e, dense monospace tabular HUD',
  },
  {
    index: 2,
    name: 'CRT Arcade',
    bg: '#060714',
    surface: '#0d1026',
    text: '#e0f2fe',
    muted: '#7dd3fc',
    accent: '#22d3ee',
    accent2: '#f472b6',
    border: '#1e2b58',
    font: 'ui-monospace, Menlo, monospace',
    isDark: true,
    cue: 'midnight #060714 CRT with subtle scanlines, glowing phosphor cyan #22d3ee and magenta #f472b6 canvas',
  },
  {
    index: 3,
    name: 'Swiss Editorial',
    bg: '#ffffff',
    surface: '#f5f5f4',
    text: '#111111',
    muted: '#57534e',
    accent: '#ef4444',
    accent2: '#111111',
    border: '#111111',
    font: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    isDark: false,
    cue: 'stark white #ffffff grid, heavy Helvetica typography, sharp 1.5px black rules, signal red #ef4444 accent',
  },
  {
    index: 4,
    name: 'NASA Flight Deck',
    bg: '#0b1320',
    surface: '#111d30',
    text: '#d1fae5',
    muted: '#64748b',
    accent: '#34d399',
    accent2: '#f59e0b',
    border: '#1e3a5f',
    font: 'ui-monospace, Menlo, monospace',
    isDark: true,
    cue: 'aerospace slate #0b1320 cockpit, telemetry green #34d399 + caution amber #f59e0b gauges and LEDs',
  },
  {
    index: 5,
    name: 'Blueprint CAD',
    bg: '#0f3d7a',
    surface: '#12488f',
    text: '#f8fafc',
    muted: '#93c5fd',
    accent: '#ffffff',
    accent2: '#38bdf8',
    border: '#3b82f6',
    font: 'ui-monospace, Menlo, monospace',
    isDark: true,
    cue: 'technical cobalt #0f3d7a drafting grid, crisp white vector lines, CAD callouts and tick marks',
  },
  {
    index: 6,
    name: 'Paper Sketch',
    bg: '#fbf8f1',
    surface: '#fffdf8',
    text: '#1c1917',
    muted: '#78716c',
    accent: '#c2410c',
    accent2: '#15803d',
    border: '#292524',
    font: 'Georgia, serif',
    isDark: false,
    cue: 'warm cream #fbf8f1 archival stock, deep ink #1c1917 borders with 2px offset shadows, terracotta highlights',
  },
  {
    index: 7,
    name: 'Cyber Glass',
    bg: '#0b1021',
    surface: 'rgba(255,255,255,0.06)',
    text: '#eef2ff',
    muted: '#94a3b8',
    accent: '#a78bfa',
    accent2: '#38bdf8',
    border: 'rgba(167,139,250,0.32)',
    font: 'Inter, system-ui, sans-serif',
    isDark: true,
    cue: 'deep indigo #0b1021, translucent frosted glass cards, luminous electric violet #a78bfa and sky glow',
  },
  {
    index: 8,
    name: 'Brutalist Poster',
    bg: '#fffef2',
    surface: '#fde047',
    text: '#000000',
    muted: '#27272a',
    accent: '#000000',
    accent2: '#ef4444',
    border: '#000000',
    font: 'Inter, system-ui, sans-serif',
    isDark: false,
    cue: 'thick 3px solid #000 borders, hard 3px 3px 0 #000 shadows, acid yellow #fde047 blocks, bold uppercase',
  },
  {
    index: 9,
    name: 'Bio Lab',
    bg: '#f2f9f6',
    surface: '#ffffff',
    text: '#064e3b',
    muted: '#4b7b6e',
    accent: '#10b981',
    accent2: '#0d9488',
    border: '#bbf7d0',
    font: 'Inter, system-ui, sans-serif',
    isDark: false,
    cue: 'clinical pearl #f2f9f6 monitor, sterile white cards, crisp mint #10b981 and teal #0d9488 waveforms',
  },
  {
    index: 10,
    name: 'Classic OS',
    bg: '#008080',
    surface: '#c0c0c0',
    text: '#000000',
    muted: '#404040',
    accent: '#000080',
    accent2: '#008000',
    border: '#ffffff',
    font: 'Tahoma, system-ui, sans-serif',
    isDark: false,
    cue: '1995 desktop beveled #c0c0c0 chrome, royal navy #000080 title bar with white text, outset pixel buttons',
  },
  {
    index: 11,
    name: 'Solar Warm',
    bg: '#fdf6ec',
    surface: '#fffbf5',
    text: '#431407',
    muted: '#9a3412',
    accent: '#ea580c',
    accent2: '#d97706',
    border: '#fed7aa',
    font: 'Inter, system-ui, sans-serif',
    isDark: false,
    cue: 'warm sand #fdf6ec editorial canvas, terracotta #ea580c and sunlit amber #d97706 curves and soft cards',
  },
];

function buildHtmlPrefill(dna: DnaSpec): string {
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column}*{box-sizing:border-box}</style></head><body>`;
}

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 48;
const rateBuckets = new Map<string, number[]>();

export function resetRateLimiterForTests(): void {
  rateBuckets.clear();
}

function getClientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) {
    const first = fwd.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.headers.get('x-real-ip')?.trim() || 'anonymous';
}

function isRateLimited(ip: string, now = Date.now()): boolean {
  const cutoff = now - RATE_WINDOW_MS;
  const existing = (rateBuckets.get(ip) || []).filter((ts) => ts > cutoff);
  if (existing.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, existing);
    return true;
  }
  existing.push(now);
  rateBuckets.set(ip, existing);
  if (rateBuckets.size > 2000) {
    for (const [key, list] of rateBuckets.entries()) {
      const kept = list.filter((ts) => ts > cutoff);
      if (kept.length === 0) rateBuckets.delete(key);
      else rateBuckets.set(key, kept);
    }
  }
  return false;
}

export function isAllowedOrigin(req: Request): boolean {
  if (process.env.VERCEL !== '1') {
    return true;
  }
  const secFetchSite = (req.headers.get('sec-fetch-site') || '').toLowerCase();
  if (secFetchSite === 'same-origin') {
    return true;
  }
  const candidate = req.headers.get('origin') || req.headers.get('referer') || '';
  if (!candidate) {
    return false;
  }
  try {
    const host = new URL(candidate).hostname.toLowerCase();
    return (
      host === 'darwin-hyperforge.vercel.app' ||
      /^darwin-hyperforge-[a-z0-9-]+\.vercel\.app$/.test(host) ||
      host === 'localhost' ||
      host === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildEdgeFallbackHtml(prompt: string, dna: DnaSpec, generation: number, mutation: string): string {
  const p = `${prompt} ${mutation}`.toLowerCase();
  const mutLabel = mutation ? ` · ${escapeHtml(mutation.slice(0, 24))}` : '';
  const seed = (dna.index + 1) * 97 + generation * 29;

  if (/space|shooter|arcade|laser|invader|ship|game/.test(p)) {
    const cols = 4 + (dna.index % 3);
    const triple = /boss|triple|laser|power/i.test(mutation) || generation > 1;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;}
.bar{display:flex;justify-content:space-between;align-items:center;padding:5px 9px;border-bottom:1px solid ${dna.border};background:${dna.surface};font-size:11px;}
canvas{flex:1;width:100%;height:100%;display:block;cursor:crosshair;}
button{background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};border:none;padding:2px 7px;border-radius:4px;font:inherit;font-size:10px;font-weight:700;cursor:pointer;}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · G${generation}${mutLabel}</strong><span id="sc">SCORE 0000</span><button id="m">${triple ? 'TRIPLE' : 'BOOST'}</button></div>
<canvas id="c"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d'),sc=document.getElementById('sc');
let W=320,H=200,px=0.5,tx=0.5,score=0,t=0,tri=${triple ? 'true' : 'false'};
function rz(){W=c.width=c.clientWidth||320;H=c.height=c.clientHeight||200;}rz();addEventListener('resize',rz);
let bs=[],es=[];
function wave(){for(let i=0;i<${cols};i++)es.push({x:(i+0.6)/${cols}*W,y:-10-(i%2)*16,vx:Math.sin(i+${seed})*0.7,vy:0.65+${(dna.index % 4) * 0.12}});}
wave();
c.onmousemove=e=>{const r=c.getBoundingClientRect();tx=(e.clientX-r.left)/Math.max(1,r.width);};
document.getElementById('m').onclick=()=>{tri=!tri;};
function fire(){const sx=px*W,sy=H-20;bs.push({x:sx,y:sy,vx:0,vy:-5.4});if(tri){bs.push({x:sx-7,y:sy,vx:-0.7,vy:-5.1},{x:sx+7,y:sy,vx:0.7,vy:-5.1});}}
function loop(){t++;px+=(tx-px)*0.16;if(t%14===0)fire();if(t%70===0&&es.length<12)wave();
x.fillStyle='${dna.bg}';x.fillRect(0,0,W,H);
const sx=px*W,sy=H-16;x.fillStyle='${dna.accent}';x.beginPath();x.moveTo(sx,sy-10);x.lineTo(sx-9,sy+7);x.lineTo(sx+9,sy+7);x.closePath();x.fill();
x.fillStyle='${dna.accent2}';bs=bs.filter(b=>{b.x+=b.vx;b.y+=b.vy;x.fillRect(b.x-1.5,b.y-4,3,8);return b.y>-8;});
es=es.filter(e=>{e.x+=e.vx;e.y+=e.vy;if(e.x<10||e.x>W-10)e.vx*=-1;for(let i=bs.length-1;i>=0;i--){if(Math.hypot(bs[i].x-e.x,bs[i].y-e.y)<12){bs.splice(i,1);score+=25;return false;}}x.strokeStyle='${dna.accent2}';x.lineWidth=2;x.strokeRect(e.x-7,e.y-5,14,10);if(e.y>H+10)e.y=-10;return true;});
sc.textContent='SCORE '+String(score).padStart(4,'0');requestAnimationFrame(loop);}loop();
</script></body></html>`;
  }

  if (/stock|orderbook|order book|tape|bid|ask|trade|market/.test(p)) {
    const base = 175 + dna.index * 8.2;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;padding:5px 9px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
.g{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:5px;padding:6px;min-height:0;}
.c{border:1px solid ${dna.border};background:${dna.surface};border-radius:5px;padding:5px;overflow:hidden;}
.r{display:flex;justify-content:space-between;padding:2px 3px;font-variant-numeric:tabular-nums;}
.btns{display:flex;gap:5px;padding:0 6px 6px;}
button{flex:1;padding:4px;border-radius:4px;border:1px solid ${dna.border};font:inherit;font-weight:700;cursor:pointer;background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · G${generation}</strong><span id="px">$${base.toFixed(2)}</span><span id="ps">POS 0</span></div>
<div class="g"><div class="c" id="bk"></div><div class="c" id="tp"></div></div>
<div class="btns"><button id="b">BUY +10</button><button id="s" style="background:${dna.surface};color:${dna.accent2}">SELL -10</button></div>
<script>
let mid=${base.toFixed(2)},pos=0,tp=[];
function tick(d=0){mid=Math.max(10,mid+(Math.random()-0.49+d)*0.5);document.getElementById('px').textContent='$'+mid.toFixed(2);
let h='';for(let i=3;i>=1;i--)h+='<div class="r" style="color:#ef4444"><span>'+(mid+i*0.09).toFixed(2)+'</span><span>'+Math.floor(20+Math.random()*70)+'</span></div>';
for(let i=1;i<=3;i++)h+='<div class="r" style="color:${dna.accent}"><span>'+(mid-i*0.09).toFixed(2)+'</span><span>'+Math.floor(20+Math.random()*70)+'</span></div>';
document.getElementById('bk').innerHTML=h;
tp.unshift('<div class="r"><span>'+(Math.random()>0.5?'B':'S')+' '+mid.toFixed(2)+'</span><span>'+Math.floor(5+Math.random()*40)+'</span></div>');
tp=tp.slice(0,6);document.getElementById('tp').innerHTML=tp.join('');}
document.getElementById('b').onclick=()=>{pos+=10;document.getElementById('ps').textContent='POS '+pos;tick(0.35);};
document.getElementById('s').onclick=()=>{pos-=10;document.getElementById('ps').textContent='POS '+pos;tick(-0.35);};
tick();setInterval(tick,650);
</script></body></html>`;
  }

  if (/cfo|saas|runway|arr|burn|cash|finance/.test(p)) {
    const startCash = 2400 + dna.index * 150;
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;padding:5px 9px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
.w{flex:1;display:flex;flex-direction:column;gap:6px;padding:7px;}
.box{flex:1;border:1px solid ${dna.border};background:${dna.surface};border-radius:5px;padding:4px;}
.ct{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
input{width:100%;accent-color:${dna.accent};}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · CFO G${generation}</strong><span id="rw" style="color:${dna.accent};font-weight:700">18 mo</span></div>
<div class="w"><div class="box"><svg id="sv" viewBox="0 0 240 90" width="100%" height="100%" preserveAspectRatio="none"></svg></div>
<div class="ct"><label>Burn <input id="bn" type="range" min="60" max="320" value="180"></label><label>Growth% <input id="gr" type="range" min="2" max="18" value="9"></label></div></div>
<script>
const bn=document.getElementById('bn'),gr=document.getElementById('gr'),sv=document.getElementById('sv');
function draw(){let c=${startCash},m=100,b=+bn.value,g=+gr.value/100,pts=[],rw=24;for(let i=0;i<=24;i++){pts.push(c);if(c<=0&&rw===24)rw=i;c=c+m-b;m*=(1+g);}
const hi=Math.max(${startCash}*1.2,...pts,400),lo=Math.min(0,...pts);
const d=pts.map((v,i)=>(i?'L':'M')+(i/24*240).toFixed(1)+','+(84-((v-lo)/(hi-lo+1))*76).toFixed(1)).join(' ');
sv.innerHTML='<path d="'+d+'" fill="none" stroke="${dna.accent}" stroke-width="2.5"/>';
document.getElementById('rw').textContent=rw>=24?'24+ mo':rw+' mo';}
bn.oninput=draw;gr.oninput=draw;draw();
</script></body></html>`;
  }

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>
html,body{width:100%;height:100%;margin:0;overflow:hidden;background:${dna.bg};color:${dna.text};font-family:${dna.font};display:flex;flex-direction:column;font-size:11px;}
.bar{display:flex;justify-content:space-between;align-items:center;padding:5px 9px;border-bottom:1px solid ${dna.border};background:${dna.surface};}
canvas{flex:1;width:100%;height:100%;display:block;cursor:pointer;}
button{background:${dna.accent};color:${dna.isDark ? '#09090b' : '#fff'};border:none;padding:2px 7px;border-radius:4px;font:inherit;font-size:10px;font-weight:700;cursor:pointer;}
</style></head><body>
<div class="bar"><strong>${escapeHtml(dna.name)} · G${generation}${mutLabel}</strong><button id="b">SPAWN</button></div>
<canvas id="c"></canvas>
<script>
const c=document.getElementById('c'),x=c.getContext('2d');let W=320,H=200;function rz(){W=c.width=c.clientWidth||320;H=c.height=c.clientHeight||200;}rz();addEventListener('resize',rz);
let wells=[{x:W/2,y:H/2}],pts=[];function add(n){for(let i=0;i<n;i++){const a=Math.random()*6.28,r=30+Math.random()*70;pts.push({x:W/2+Math.cos(a)*r,y:H/2+Math.sin(a)*r,vx:-Math.sin(a)*1.6,vy:Math.cos(a)*1.6});}}
add(38);c.onclick=e=>{const r=c.getBoundingClientRect();wells.push({x:e.clientX-r.left,y:e.clientY-r.top});if(wells.length>4)wells.shift();};document.getElementById('b').onclick=()=>add(14);
function loop(){x.fillStyle='${dna.bg}';x.globalAlpha=0.24;x.fillRect(0,0,W,H);x.globalAlpha=1;
for(const w of wells){x.fillStyle='${dna.accent2}';x.beginPath();x.arc(w.x,w.y,5,0,6.28);x.fill();}
x.fillStyle='${dna.accent}';for(const p of pts){for(const w of wells){const dx=w.x-p.x,dy=w.y-p.y,d2=dx*dx+dy*dy+120;p.vx+=dx*1.4/d2;p.vy+=dy*1.4/d2;}p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-0.8;if(p.y<0||p.y>H)p.vy*=-0.8;x.fillRect(p.x-1.3,p.y-1.3,2.6,2.6);}
requestAnimationFrame(loop);}loop();
</script></body></html>`;
}

function buildSystemPrompt(dna: DnaSpec): string {
  return [
    'You generate ONE compact, complete, immediately playable single-file HTML5 app.',
    `Design DNA: ${dna.name} (${dna.cue}).`,
    `Palette: bg=${dna.bg}, surface=${dna.surface}, text=${dna.text}, accent=${dna.accent}, accent2=${dna.accent2}, border=${dna.border}.`,
    'Hard rules:',
    '1. Output ONLY raw HTML ending with </script></body></html>. No markdown fences, no commentary.',
    '2. Zero external scripts, fonts, CSS, or images. Pure inline styles + vanilla JS / HTML5 <canvas> / inline <svg>.',
    '3. Keep styling super compact (inline styles or <=4 lines of <style>) and focus on working interactive HTML + JavaScript.',
    '4. Must be immediately alive on load (running requestAnimationFrame/setInterval animation, clickable buttons, sliders, mouse/keyboard controls).',
    '5. Keep total output concise (~450-650 tokens) so </script></body></html> ALWAYS closes cleanly.',
  ].join('\n');
}

function buildUserPrompt(
  prompt: string,
  dna: DnaSpec,
  generation: number,
  parentCode: string,
  mutation: string
): string {
  if (generation > 1 && parentCode) {
    return [
      `Generation ${generation} evolution of app: "${prompt}".`,
      `Apply Design DNA #${dna.index + 1} (${dna.name}) with a fresh layout variation.`,
      mutation ? `Required mutation to add: ${mutation}.` : 'Enhance interactivity, visual polish, and controls.',
      'Parent HTML excerpt for reference (evolve and improve it cleanly):',
      parentCode,
    ].join('\n');
  }
  return `Build an immediately interactive app for: "${prompt}". Style strictly in Design DNA #${dna.index + 1}: ${dna.name}. Keep code compact and complete.`;
}

function sseLine(payload: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);
}

function streamFallbackSse(
  prompt: string,
  dna: DnaSpec,
  generation: number,
  mutation: string,
  startedAt: number
): Response {
  const html = buildEdgeFallbackHtml(prompt, dna, generation, mutation);
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const ttftMs = Math.max(8, Date.now() - startedAt);
      controller.enqueue(sseLine({ type: 'meta', ttftMs, engine: 'edge-fallback' }));
      const chunkSize = 180;
      for (let i = 0; i < html.length; i += chunkSize) {
        const delta = html.slice(i, i + chunkSize);
        controller.enqueue(sseLine({ type: 'chunk', delta }));
        await new Promise((resolve) => setTimeout(resolve, 14));
      }
      const tokens = Math.max(64, Math.round(html.length / 3.8));
      const elapsedMs = Math.max(40, Date.now() - startedAt);
      const tps = Number(((tokens / elapsedMs) * 1000).toFixed(1));
      controller.enqueue(
        sseLine({ type: 'done', tokens, elapsedMs, tps, engine: 'edge-fallback' })
      );
      controller.close();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}

export default async function handler(req: Request): Promise<Response> {
  const startedAt = Date.now();

  if (req.method === 'OPTIONS') {
    if (!isAllowedOrigin(req)) {
      return new Response(JSON.stringify({ error: 'Forbidden origin.' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(null, { status: 204 });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed. Use POST.' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!isAllowedOrigin(req)) {
    return new Response(JSON.stringify({ error: 'Forbidden origin.' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON request body.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const rawPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  if (!rawPrompt) {
    return new Response(JSON.stringify({ error: 'A non-empty prompt is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const prompt = rawPrompt.slice(0, 400);
  const rawIndex = Number(body.dnaIndex ?? 0);
  const dnaIndex = Number.isFinite(rawIndex)
    ? Math.max(0, Math.min(DNA_SPECS.length - 1, Math.floor(rawIndex)))
    : 0;
  const dna = DNA_SPECS[dnaIndex];
  const rawGen = Number(body.generation ?? 1);
  const generation = Number.isFinite(rawGen) && rawGen >= 1 ? Math.floor(rawGen) : 1;
  const mutation =
    typeof body.mutation === 'string' ? body.mutation.trim().slice(0, 240) : '';
  const parentCode =
    typeof body.parentCode === 'string'
      ? body.parentCode.replace(/\s+/g, ' ').trim().slice(0, 1800)
      : '';

  const ip = getClientIp(req);
  const baseUrl = (process.env.LLM_BASE_URL || process.env.GPU_LLM_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const model = (process.env.LLM_MODEL || process.env.GPU_LLM_MODEL || '').trim();
  const apiKey = (process.env.LLM_API_KEY || process.env.GPU_LLM_API_KEY || '').trim();
  const usePrefill = (process.env.LLM_JSON_PREFILL || '').trim() === '1';

  if (!baseUrl || !model || isRateLimited(ip, startedAt)) {
    return streamFallbackSse(prompt, dna, generation, mutation, startedAt);
  }

  const messages: Array<{ role: string; content: string }> = [
    { role: 'system', content: buildSystemPrompt(dna) },
    { role: 'user', content: buildUserPrompt(prompt, dna, generation, parentCode, mutation) },
  ];

  const htmlPrefill = buildHtmlPrefill(dna);

  const payload: Record<string, unknown> = {
    model,
    messages,
    stream: true,
    stream_options: { include_usage: true },
    max_tokens: 760,
    temperature: Number((0.46 + (dnaIndex % 6) * 0.04).toFixed(2)),
  };

  if (usePrefill) {
    messages.push({ role: 'assistant', content: htmlPrefill });
    payload.continue_final_message = true;
    payload.add_generation_prompt = false;
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'text/event-stream',
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const abortController = new AbortController();
  const timeoutId = setTimeout(() => abortController.abort(), 16_000);

  let upstream: Response;
  try {
    upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: abortController.signal,
    });
  } catch {
    clearTimeout(timeoutId);
    return streamFallbackSse(prompt, dna, generation, mutation, startedAt);
  }

  if (!upstream.ok || !upstream.body) {
    clearTimeout(timeoutId);
    return streamFallbackSse(prompt, dna, generation, mutation, startedAt);
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = '';
      let sentMeta = false;
      let totalChars = 0;
      let usageCompletionTokens: number | null = null;

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          let newlineIndex = buffer.indexOf('\n');
          while (newlineIndex !== -1) {
            const line = buffer.slice(0, newlineIndex).trim();
            buffer = buffer.slice(newlineIndex + 1);
            newlineIndex = buffer.indexOf('\n');

            if (!line.startsWith('data:')) continue;
            const dataStr = line.slice(5).trim();
            if (!dataStr || dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr) as {
                choices?: Array<{ delta?: { content?: string } }>;
                usage?: { completion_tokens?: number };
              };

              if (typeof parsed.usage?.completion_tokens === 'number') {
                usageCompletionTokens = parsed.usage.completion_tokens;
              }

              const delta = parsed.choices?.[0]?.delta?.content;
              if (typeof delta === 'string' && delta.length > 0) {
                if (!sentMeta) {
                  sentMeta = true;
                  const ttftMs = Math.max(1, Date.now() - startedAt);
                  controller.enqueue(sseLine({ type: 'meta', ttftMs, engine: 'live-llm' }));
                  if (usePrefill) {
                    totalChars += htmlPrefill.length;
                    controller.enqueue(sseLine({ type: 'chunk', delta: htmlPrefill }));
                  }
                }
                totalChars += delta.length;
                controller.enqueue(sseLine({ type: 'chunk', delta }));
              }
            } catch {
              // Ignore partial or malformed keep-alive SSE fragments
            }
          }
        }

        if (!sentMeta) {
          // Upstream closed without emitting tokens: emit fallback cleanly
          const fallbackHtml = buildEdgeFallbackHtml(prompt, dna, generation, mutation);
          controller.enqueue(
            sseLine({ type: 'meta', ttftMs: Math.max(1, Date.now() - startedAt), engine: 'edge-fallback' })
          );
          controller.enqueue(sseLine({ type: 'chunk', delta: fallbackHtml }));
          const fbTokens = Math.max(64, Math.round(fallbackHtml.length / 3.8));
          const elapsedMs = Math.max(1, Date.now() - startedAt);
          controller.enqueue(
            sseLine({
              type: 'done',
              tokens: fbTokens,
              elapsedMs,
              tps: Number(((fbTokens / elapsedMs) * 1000).toFixed(1)),
              engine: 'edge-fallback',
            })
          );
        } else {
          const finalTokens =
            usageCompletionTokens && usageCompletionTokens > 0
              ? usageCompletionTokens
              : Math.max(1, Math.round(totalChars / 3.8));
          const elapsedMs = Math.max(1, Date.now() - startedAt);
          const tps = Number(((finalTokens / elapsedMs) * 1000).toFixed(1));
          controller.enqueue(
            sseLine({
              type: 'done',
              tokens: finalTokens,
              elapsedMs,
              tps,
              engine: 'live-llm',
            })
          );
        }
      } catch {
        if (!sentMeta) {
          const fallbackHtml = buildEdgeFallbackHtml(prompt, dna, generation, mutation);
          controller.enqueue(
            sseLine({ type: 'meta', ttftMs: Math.max(1, Date.now() - startedAt), engine: 'edge-fallback' })
          );
          controller.enqueue(sseLine({ type: 'chunk', delta: fallbackHtml }));
          const fbTokens = Math.max(64, Math.round(fallbackHtml.length / 3.8));
          const elapsedMs = Math.max(1, Date.now() - startedAt);
          controller.enqueue(
            sseLine({
              type: 'done',
              tokens: fbTokens,
              elapsedMs,
              tps: Number(((fbTokens / elapsedMs) * 1000).toFixed(1)),
              engine: 'edge-fallback',
            })
          );
        } else {
          const finalTokens = Math.max(1, Math.round(totalChars / 3.8));
          const elapsedMs = Math.max(1, Date.now() - startedAt);
          controller.enqueue(
            sseLine({
              type: 'done',
              tokens: finalTokens,
              elapsedMs,
              tps: Number(((finalTokens / elapsedMs) * 1000).toFixed(1)),
              engine: 'live-llm',
            })
          );
        }
      } finally {
        clearTimeout(timeoutId);
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
