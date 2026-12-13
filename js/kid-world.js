// js/kid-world.js — the child's world: scene backdrop, falling/rising shapes, buddies.
// Drawn entirely in SVG + CSS (no images, no third parties). Styles: css/kid-world.css.
// Motion rules (Abhi, 13 Dec 2026): the chosen theme stays on every kid screen; shapes slow down and
// thin out while a question is on screen ("calm"); everything stops under prefers-reduced-motion.

  const MAPLE = 'M50 4 L57 24 L67 16 L65 36 L84 29 L75 46 L95 50 L77 58 L84 71 L62 66 L58 81 L52 73 L52 96 L48 96 L48 73 L42 81 L38 66 L16 71 L23 58 L5 50 L25 46 L16 29 L35 36 L33 16 L43 24 Z';
  const leaf = c => `<svg viewBox="0 0 100 100"><path d="${MAPLE}" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 92 V30 M50 62 L28 48 M50 62 L72 48 M50 46 L36 30 M50 46 L64 30" stroke="${c[1]}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
  const LEAF_COLOURS = [['#E8590C','#A33A05'],['#F59F00','#B06A00'],['#D9480F','#8F2D07'],['#C92A2A','#7F1A1A'],['#FAB005','#B07A00']];
  const arm = 'M0 0 V-44 M0 -18 L-12 -29 M0 -18 L12 -29 M0 -31 L-8 -39 M0 -31 L8 -39';
  const flake = () => `<svg viewBox="-50 -50 100 100">${[0,60,120,180,240,300].map(r=>`<g transform="rotate(${r})"><path d="${arm}" stroke="#5E9BD6" stroke-width="8" stroke-linecap="round" fill="none"/><path d="${arm}" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>`).join('')}<circle r="6" fill="#fff" stroke="#5E9BD6" stroke-width="2.5"/></svg>`;
  const blossom = (c = ['#FFC2D1','#F48FB1','#FF8FAB']) => `<svg viewBox="-50 -50 100 100">${[0,72,144,216,288].map(r=>`<ellipse rx="15" ry="24" cy="-22" transform="rotate(${r})" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.5"/>`).join('')}<circle r="10" fill="${c[2]}"/><circle r="4" fill="#FFE066"/></svg>`;
  const daisy = () => `<svg viewBox="-50 -50 100 100">${Array.from({length:12},(_,i)=>`<ellipse rx="7" ry="22" cy="-24" transform="rotate(${i*30})" fill="#FFFFFF" stroke="#D6CFC4" stroke-width="2"/>`).join('')}<circle r="13" fill="#FFC23D" stroke="#E09B00" stroke-width="2.5"/></svg>`;
  const tulip = (c) => `<svg viewBox="-50 -50 100 100"><path d="M0 46 V8" stroke="#5FA84B" stroke-width="5" stroke-linecap="round"/><path d="M0 30 q-18 -4 -22 -18 q14 2 22 12" fill="#7CC36A"/><path d="M-22 -26 q2 34 22 36 q20 -2 22 -36 l-11 12 l-11 -16 l-11 16 z" fill="${c[0]}" stroke="${c[1]}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  const forgetme = () => `<svg viewBox="-50 -50 100 100">${[0,72,144,216,288].map(r=>`<circle cy="-22" r="17" transform="rotate(${r})" fill="#8EC5FF" stroke="#4F8FD6" stroke-width="2.5"/>`).join('')}<circle r="9" fill="#FFF3B0" stroke="#F5B700" stroke-width="2"/></svg>`;
  const petal = (c) => `<svg viewBox="0 0 100 100"><path d="M50 8 C78 24 82 64 50 92 C18 64 22 24 50 8 Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="3"/><path d="M50 22 V78" stroke="${c[1]}" stroke-width="2" opacity=".5"/></svg>`;
  const FLOWERS = [
    () => blossom(),                                        // pink cherry blossom
    () => daisy(),                                          // white daisy
    () => tulip(['#FF6B6B','#C92A2A']),                     // red tulip
    () => forgetme(),                                       // blue forget-me-not
    () => blossom(['#E5D4FF','#A78BDA','#B794F4']),         // lilac blossom
    () => tulip(['#FFD43B','#E0A800']),                     // yellow tulip
    () => petal(['#FFC2D1','#F48FB1']),                     // loose pink petal
    () => blossom(['#FFD8A8','#F59F00','#FFA94D']),         // peach blossom
    () => tulip(['#F783AC','#C2255C']),                     // pink tulip
    () => petal(['#E5D4FF','#A78BDA']),                     // loose lilac petal
  ];
  const bubble = () => `<svg viewBox="0 0 100 100"><defs><radialGradient id="bg" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="#E3F4FF" stop-opacity=".35"/><stop offset="1" stop-color="#9AD3FF" stop-opacity=".45"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#bg)" stroke="#fff" stroke-width="3"/><path d="M26 36 A28 28 0 0 1 44 20" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/></svg>`;
  const pollen = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FFE066"/><circle cx="50" cy="50" r="40" fill="none" stroke="#F5B700" stroke-width="6" stroke-dasharray="6 9"/><circle cx="38" cy="38" r="10" fill="#FFF6C4"/></svg>`;
  const drop = () => `<svg viewBox="0 0 20 60"><path d="M10 0 C10 0 18 34 18 44 A8 8 0 0 1 2 44 C2 34 10 0 10 0Z" fill="#6FA8DC" opacity=".75"/></svg>`;

  const r = (a,b) => a + Math.random()*(b-a);
  // size ranges are px at "near"; far layer is scaled down, slower and softer
  const SCENES = {
    leaves:  { n:18, anim:'fall', size:[38,70], dur:[9,15],  amp:[30,70], tilt:[20,45], turn:[-360,360], spd:[6,12], svg:i=>leaf(LEAF_COLOURS[i%LEAF_COLOURS.length]) },
    snow:    { n:22, anim:'fall', size:[36,72], dur:[11,19], amp:[15,35], tilt:[0,10],  turn:[-180,180], spd:[10,20], svg:flake },
    petals:  { n:22, anim:'fall', size:[40,64], dur:[10,16], amp:[30,60], tilt:[15,40], turn:[-300,300], spd:[7,12], svg:i=>FLOWERS[i % FLOWERS.length]() },
    bubbles: { n:12, anim:'rise', size:[34,90], dur:[10,16], amp:[15,35], tilt:[0,0],   turn:[0,0],      spd:[10,10], svg:bubble },
    pollen:  { n:16, anim:'fall', size:[12,22], dur:[14,22], amp:[20,50], tilt:[0,0],   turn:[-90,90],   spd:[8,14], svg:pollen },
    rain:    { n:45, anim:'fall', size:[10,16], dur:[1.1,1.7], amp:[0,0], tilt:[0,0],   turn:[0,0],      spd:[1,1], svg:drop },
  };
  const AUTO = () => { const m = new Date().getMonth(); return m===11||m<=1 ? 'snow' : m<=4 ? 'petals' : m<=7 ? 'bubbles' : 'leaves'; };

const SCENE_NAMES = Object.keys(SCENES);
export const autoScene = AUTO;
export const isScene = (n) => SCENE_NAMES.includes(n);

  const rnd = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(7);
  const cloud = (x, y, k, c='#FFFFFF', o=1) => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"><ellipse cx="0" cy="20" rx="70" ry="22" fill="${c}"/><circle cx="-30" cy="8" r="28" fill="${c}"/><circle cx="8" cy="-4" r="38" fill="${c}"/><circle cx="44" cy="10" r="26" fill="${c}"/></g>`;
  const sun = (x, y) => `<g class="glow"><circle cx="${x}" cy="${y}" r="70" fill="#FFE58A" opacity=".45"/><circle cx="${x}" cy="${y}" r="44" fill="#FFD54F"/></g>`;
  const roundTree = (x, y, k, leaf, dots='') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="sway"><rect x="-9" y="-70" width="18" height="74" rx="6" fill="#8B5A2B"/><circle cx="-34" cy="-92" r="38" fill="${leaf[0]}"/><circle cx="30" cy="-96" r="40" fill="${leaf[1]}"/><circle cx="0" cy="-130" r="44" fill="${leaf[2]}"/>${dots}</g></g>`;
  const blossomDots = () => Array.from({length:22}, () => `<circle cx="${(rnd()*130-65)|0}" cy="${(-rnd()*90-70)|0}" r="${(4+rnd()*4)|0}" fill="${['#FFFFFF','#FF8FAB','#FFD1DC'][(rnd()*3)|0]}"/>`).join('');
  const appleDots = () => Array.from({length:8}, () => `<circle cx="${(rnd()*110-55)|0}" cy="${(-rnd()*80-75)|0}" r="6" fill="#E8590C"/>`).join('');
  const pine = (x, y, k, snow) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="sway"><rect x="-7" y="-20" width="14" height="24" fill="#7A4E2A"/>${[0,1,2].map(i=>{const w=60-i*14, t=-20-i*38; return `<path d="M${-w} ${t} L0 ${t-62} L${w} ${t} Z" fill="#2F7D4A"/>${snow?`<path d="M${-w*0.55} ${t-28} Q${-w*0.2} ${t-20} 0 ${t-30} Q${w*0.25} ${t-20} ${w*0.55} ${t-28} L0 ${t-62} Z" fill="#FFFFFF"/>`:''}`}).join('')}</g></g>`;
  const flowersOn = (y0, y1, n, cols) => Array.from({length:n}, () => { const x=(rnd()*1200)|0, y=(y0+rnd()*(y1-y0))|0, c=cols[(rnd()*cols.length)|0], r=(5+rnd()*5)|0; return `<g transform="translate(${x} ${y})"><path d="M0 0 V${r*2}" stroke="#4E9A3E" stroke-width="2"/>${[0,72,144,216,288].map(a=>`<circle cx="0" cy="${-r*0.7}" r="${r*0.55}" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="${r*0.4}" fill="#FFE066"/></g>`; }).join('');
  const hills = (c1, c2, c3) => `<path d="M0 150 Q200 70 420 140 T860 120 T1200 110 V320 H0 Z" fill="${c1}"/><path d="M0 210 Q260 140 560 200 T1200 180 V320 H0 Z" fill="${c2}"/><path d="M0 260 Q300 220 640 255 T1200 245 V320 H0 Z" fill="${c3}"/>`;
  const hive = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-60 -150 Q0 -170 70 -150" stroke="#8B5A2B" stroke-width="10" fill="none"/><path d="M0 -150 V-130" stroke="#6B4423" stroke-width="3"/><ellipse cx="0" cy="-100" rx="26" ry="32" fill="#F5B841"/><path d="M-24 -110 H24 M-26 -96 H26 M-22 -82 H22" stroke="#C98A1B" stroke-width="3"/><ellipse cx="0" cy="-88" rx="6" ry="5" fill="#5B3A10"/></g>`;
  const snowman = (x, y) => `<g transform="translate(${x} ${y})"><circle cy="-30" r="34" fill="#fff" stroke="#BFD3E6" stroke-width="3"/><circle cy="-88" r="24" fill="#fff" stroke="#BFD3E6" stroke-width="3"/><circle cx="-8" cy="-94" r="3" fill="#2B2111"/><circle cx="8" cy="-94" r="3" fill="#2B2111"/><path d="M0 -88 L18 -84 L0 -82 Z" fill="#F08C00"/><path d="M-22 -66 Q0 -58 22 -66 L24 -58 Q0 -50 -24 -58 Z" fill="#E64980"/><path d="M14 -60 v22 h8 v-22" fill="#E64980"/><circle cy="-40" r="3.5" fill="#2B2111"/><circle cy="-26" r="3.5" fill="#2B2111"/></g>`;
  const cabin = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-55" y="-70" width="110" height="70" fill="#B5651D"/><path d="M-70 -66 L0 -122 L70 -66 Z" fill="#8B3A1A"/><path d="M-74 -64 Q-40 -76 0 -124 Q40 -76 74 -64 L70 -58 Q0 -40 -70 -58 Z" fill="#fff"/><rect class="glow" x="-34" y="-50" width="26" height="24" rx="3" fill="#FFD54F"/><rect x="10" y="-44" width="24" height="44" rx="3" fill="#6B3410"/></g>`;
  const pond = () => `<ellipse cx="760" cy="282" rx="300" ry="46" fill="#7CC8F2"/><ellipse cx="760" cy="276" rx="270" ry="34" fill="#A9DEFF"/>${[[640,280],[760,292],[880,276],[700,266]].map(([x,y])=>`<path d="M${x} ${y} m-22 0 a22 10 0 1 0 44 0 l-22 -2 z" fill="#5DB24A"/>`).join('')}<circle cx="760" cy="284" r="6" fill="#FF8FAB"/>${[560,590,950,980].map(x=>`<path d="M${x} 300 q4 -60 -6 -90" stroke="#4E9A3E" stroke-width="5" fill="none"/><ellipse cx="${x-6}" cy="214" rx="5" ry="14" fill="#8B5A2B"/>`).join('')}`;
  const puddles = () => [[260,290,70],[640,300,90],[980,284,60]].map(([x,y,w])=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="10" fill="#9DB9D3" opacity=".8"/><ellipse cx="${x-10}" cy="${y-2}" rx="${w*0.5}" ry="4" fill="#C9DCEC"/>`).join('');
  const rainbow = () => `<g opacity=".35" fill="none" stroke-width="14">${['#FF6B6B','#FFA94D','#FFD43B','#69DB7C','#4DABF7','#9775FA'].map((c,i)=>`<path d="M80 320 A${520-i*14} ${300-i*14} 0 0 1 ${1120} 320" stroke="${c}"/>`).join('')}</g>`;

  const SCENERY = {
    pollen:  { sky: sun(1080, 70) + cloud(220, 60, .8, '#fff', .9),
               ground: hills('#A8E08F','#8ED476','#79C862') + flowersOn(215, 300, 26, ['#FFFFFF','#FFD43B','#FF8FAB']) + roundTree(90, 300, 1, ['#6CC04A','#5DB24A','#7FD06B']) + hive(1110, 300) },
    bubbles: { sky: sun(1080, 70),
               ground: hills('#9FDDF5','#8ED476','#79C862') + pond() },
    petals:  { sky: sun(1080, 70) + cloud(300, 70, .7, '#fff', .85),
               ground: hills('#B9E6A2','#A3DC88','#8ED476') + flowersOn(160, 310, 90, ['#FF8FAB','#C3A8F0','#FFD43B','#FFFFFF','#8EC5FF','#FF6B6B','#FFB37A']) + roundTree(120, 300, 1.05, ['#FFC2D1','#FFB0C4','#FFD1DC'], blossomDots()) + roundTree(1090, 290, .85, ['#FFC2D1','#FFB0C4','#FFD1DC'], blossomDots()) },
    leaves:  { sky: sun(1080, 80) + cloud(260, 70, .7, '#FFF7EC', .9),
               ground: hills('#F2C68A','#E9A960','#D98E46') + roundTree(110, 300, 1.15, ['#E8590C','#F08C00','#D9480F'], appleDots()) + roundTree(1080, 300, 1, ['#C92A2A','#E8590C','#F59F00']) + roundTree(940, 290, .7, ['#FAB005','#F08C00','#E67700']) + `<g fill="#C2410C">${Array.from({length:30},()=>`<ellipse cx="${(rnd()*1200)|0}" cy="${(270+rnd()*45)|0}" rx="7" ry="4" transform="rotate(${(rnd()*180)|0} 0 0)"/>`).join('')}</g>` + `<g stroke="#8B5A2B" stroke-width="6">${[300,360,420,480,540].map(x=>`<path d="M${x} 300 V250"/>`).join('')}<path d="M290 262 H550 M290 284 H550"/></g>` },
    rain:    { sky: `<g class="drift">${cloud(180, 70, 1.3, '#9FB4C7')}${cloud(620, 50, 1.6, '#8FA6BB')}</g><g class="drift2">${cloud(420, 110, 1, '#B4C5D4')}${cloud(1000, 80, 1.4, '#9FB4C7')}</g>`,
               ground: rainbow() + hills('#9CCB8A','#86BC74','#74AE62') + puddles() + `<g transform="translate(860 300)"><path d="M0 0 V-70" stroke="#6B3410" stroke-width="5"/><path d="M-48 -64 Q0 -120 48 -64 Q36 -72 24 -64 Q12 -72 0 -64 Q-12 -72 -24 -64 Q-36 -72 -48 -64Z" fill="#FF6B6B"/><path d="M0 0 q8 6 14 -2" stroke="#6B3410" stroke-width="5" fill="none"/></g>` },
    snow:    { sky: `<g class="drift">${cloud(250, 60, 1, '#F1F6FC', .95)}${cloud(900, 50, 1.2, '#F1F6FC', .9)}</g>`,
               ground: hills('#F4F8FC','#E9F1FA','#FFFFFF') + pine(80, 300, 1.15, true) + pine(190, 290, .8, true) + pine(1100, 300, 1.2, true) + pine(990, 290, .75, true) + cabin(820, 290) + snowman(380, 300) },
  };


/** Paint scenery + particles into a host element (position:relative; overflow:hidden). */
export function mountWorld(host, name, { calm = false } = {}) {
  if (!isScene(name)) name = AUTO();
  host.classList.add('kw-host');
  host.dataset.scene = name;
  let scen = host.querySelector(':scope > .kw-scenery'), fx = host.querySelector(':scope > .kw-fx');
  if (!scen) { scen = document.createElement('div'); scen.className = 'kw-scenery'; scen.setAttribute('aria-hidden', 'true'); host.prepend(scen); }
  if (!fx)   { fx = document.createElement('div'); fx.className = 'kw-fx'; fx.setAttribute('aria-hidden', 'true'); scen.after(fx); }
  const sc = SCENERY[name];
  scen.innerHTML = sc ? `<svg class="sky" viewBox="0 0 1200 190" preserveAspectRatio="xMidYMin slice">${sc.sky}</svg><svg class="ground" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice">${sc.ground}</svg>` : '';
  const p = SCENES[name];
  const W = host.clientWidth || window.innerWidth;
  host.style.setProperty('--h', ((host.clientHeight || window.innerHeight) + 60) + 'px');
  const n = Math.round(p.n * (W < 600 ? 0.6 : 1));
  let html = '';
  for (let i = 0; i < n; i++) {
    const near = Math.random() < 0.45, k = near ? 1 : 0.6;
    const size = r(p.size[0], p.size[1]) * k * (W < 600 ? 0.8 : 1);
    const dur = r(p.dur[0], p.dur[1]) / (near ? 1 : 0.75);
    const x0 = r(-40, W), x1 = x0 + r(-120, 120);
    const style = `--anim:${p.anim};--dur:${dur.toFixed(1)}s;--delay:${(-r(0, dur)).toFixed(1)}s;--x0:${x0 | 0}px;--x1:${x1 | 0}px;` +
      `--size:${size | 0}px;--amp:${r(p.amp[0], p.amp[1]) | 0}px;--tilt:${r(p.tilt[0], p.tilt[1]) | 0}deg;--swd:${r(2.5, 4.5).toFixed(1)}s;` +
      `--turn:${r(p.turn[0], p.turn[1]) | 0}deg;--spd:${r(p.spd[0], p.spd[1]).toFixed(1)}s;opacity:${near ? 1 : .7};` +
      (near ? '' : '--f:blur(.6px);') + `z-index:${near ? 2 : 1}` + (i % 3 ? '' : ';--keep:1');
    html += `<span class="p${i % 3 ? '' : ' keep'}" style="${style}"><span class="sy">${p.svg(i)}</span></span>`;
  }
  fx.innerHTML = html;
  setCalm(host, calm);
  if (!host.__kwVis) { host.__kwVis = true; document.addEventListener('visibilitychange', () => { fx.style.display = document.hidden ? 'none' : ''; }); }
  return name;
}

/** Calm: while a question is on screen, only every third shape keeps drifting, slowly. */
export function setCalm(host, on) { host.classList.toggle('kw-calm', !!on); }

/** A short theme burst for celebrations (2.5 s), using the scene's own shapes. */
export function burst(host) {
  const name = host.dataset.scene; const p = SCENES[name]; if (!p || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div'); layer.className = 'kw-burst'; layer.setAttribute('aria-hidden', 'true');
  let html = '';
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2, d = r(140, 320);
    html += `<span style="--bx:${(Math.cos(a) * d) | 0}px;--by:${(Math.sin(a) * d) | 0}px;--size:${r(34, 60) | 0}px;--turn:${r(-360, 360) | 0}deg;animation-delay:${r(0, .15).toFixed(2)}s">${p.svg(i)}</span>`;
  }
  layer.innerHTML = html; host.appendChild(layer); setTimeout(() => layer.remove(), 2600);
}

// ── Buddies ──────────────────────────────────────────────────────
  const eye = (cx, cy, fur) => `<circle cx="${cx}" cy="${cy}" r="7" fill="#2B2111"/><circle cx="${cx+2.5}" cy="${cy-2.5}" r="2.2" fill="#fff"/><ellipse class="part lid" cx="${cx}" cy="${cy}" rx="8.5" ry="8.5" fill="${fur}"/>`;
  const PETS = [
    { name:'Biscuit', kind:'puppy', svg:() => { const f='#D9A066', d='#A86B32';
      return `<svg viewBox="0 0 200 180"><g class="part body-all">
        <path class="part tail-dog" d="M150 112 q22 -14 26 -40" stroke="${d}" stroke-width="12" stroke-linecap="round" fill="none"/>
        <ellipse cx="112" cy="122" rx="46" ry="32" fill="${f}"/><ellipse cx="108" cy="132" rx="26" ry="16" fill="#F4D7B0"/>
        <rect x="76" y="138" width="14" height="28" rx="7" fill="${f}"/><rect x="128" y="138" width="14" height="28" rx="7" fill="${f}"/>
        <circle cx="78" cy="78" r="38" fill="${f}"/>
        <ellipse class="part ear-l" cx="46" cy="76" rx="13" ry="26" fill="${d}"/><ellipse class="part ear-r" cx="110" cy="76" rx="13" ry="26" fill="${d}"/>
        <ellipse cx="78" cy="94" rx="20" ry="14" fill="#F4D7B0"/>${eye(64,72,f)}${eye(92,72,f)}
        <ellipse class="part nose" cx="78" cy="88" rx="7" ry="5" fill="#2B2111"/><path d="M70 98 q8 8 16 0" stroke="#2B2111" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M76 101 q2 9 6 0" fill="#FF8FAB"/>
      </g></svg>`; } },
    { name:'Mittens', kind:'kitten', svg:() => { const f='#F2A65A', d='#C9782E';
      return `<svg viewBox="0 0 200 180"><g class="part body-all">
        <path class="part tail-cat" d="M148 130 q34 -6 30 -48 q-2 -14 -12 -14" stroke="${d}" stroke-width="11" stroke-linecap="round" fill="none"/>
        <ellipse cx="112" cy="126" rx="42" ry="30" fill="${f}"/><path d="M96 104 l10 10 M112 100 l6 12 M128 104 l2 12" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
        <rect x="80" y="140" width="13" height="26" rx="6.5" fill="${f}"/><rect x="126" y="140" width="13" height="26" rx="6.5" fill="${f}"/>
        <path class="part ear-l" d="M48 62 L54 26 L76 50 Z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path class="part ear-r" d="M108 62 L102 26 L80 50 Z" fill="${f}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="78" cy="80" r="34" fill="${f}"/>${eye(65,76,f)}${eye(91,76,f)}
        <path class="part nose" d="M73 90 h10 l-5 6 z" fill="#FF8FAB"/><path d="M78 96 q-6 6 -11 2 M78 96 q6 6 11 2" stroke="#2B2111" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <path d="M58 92 h-20 M58 97 l-18 5 M98 92 h20 M98 97 l18 5" stroke="#6B5A3A" stroke-width="2" stroke-linecap="round"/>
      </g></svg>`; } },
    { name:'Clover', kind:'bunny', svg:() => { const f='#EDE6DF', d='#C9BBAE';
      return `<svg viewBox="0 0 200 180"><g class="part body-all">
        <circle class="part tail-bun" cx="152" cy="124" r="13" fill="#fff" stroke="${d}" stroke-width="2"/>
        <ellipse cx="114" cy="128" rx="42" ry="30" fill="${f}"/>
        <ellipse cx="86" cy="160" rx="16" ry="8" fill="${f}"/><ellipse cx="134" cy="160" rx="16" ry="8" fill="${f}"/>
        <g class="part ear-l"><ellipse cx="64" cy="34" rx="11" ry="32" fill="${f}" stroke="${d}" stroke-width="2"/><ellipse cx="64" cy="36" rx="5" ry="24" fill="#FFC2D1"/></g>
        <g class="part ear-r"><ellipse cx="94" cy="34" rx="11" ry="32" fill="${f}" stroke="${d}" stroke-width="2"/><ellipse cx="94" cy="36" rx="5" ry="24" fill="#FFC2D1"/></g>
        <circle cx="79" cy="86" r="32" fill="${f}"/>${eye(67,82,f)}${eye(91,82,f)}
        <ellipse class="part nose" cx="79" cy="96" rx="5" ry="4" fill="#FF8FAB"/><path d="M79 100 v5 M79 105 q-5 4 -9 0 M79 105 q5 4 9 0" stroke="#2B2111" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="60" cy="96" r="5" fill="#FFC2D1" opacity=".7"/><circle cx="98" cy="96" r="5" fill="#FFC2D1" opacity=".7"/>
      </g></svg>`; } },
    { name:'Puddles', kind:'duckling', svg:() => { const f='#FFD84D', d='#E0A800';
      return `<svg viewBox="0 0 200 180"><g class="part body-all">
        <ellipse cx="112" cy="128" rx="44" ry="32" fill="${f}"/>
        <ellipse class="part tail-cat" cx="128" cy="118" rx="22" ry="13" fill="${d}" transform="rotate(-20 128 118)"/>
        <path d="M92 160 l-8 10 h16 z M126 160 l-8 10 h16 z" fill="#F59F00"/>
        <circle cx="80" cy="84" r="32" fill="${f}"/>
        <path class="part ear-l" d="M78 54 q-4 -16 6 -20 q-2 10 4 14" fill="${d}"/>
        ${eye(68,80,f)}${eye(92,80,f)}
        <path class="part nose" d="M66 94 q14 -8 28 0 q-14 12 -28 0z" fill="#F59F00" stroke="#C77700" stroke-width="2"/>
        <circle cx="60" cy="94" r="5" fill="#FF9AAE" opacity=".6"/><circle cx="100" cy="94" r="5" fill="#FF9AAE" opacity=".6"/>
      </g></svg>`; } },
    { name:'Bamboo', kind:'panda', svg:() => { const w='#FFFFFF', o='#D8D2C8', k='#2B2B2B';
      const peye=(cx,cy,rot)=>`<ellipse cx="${cx}" cy="${cy}" rx="11" ry="14" fill="${k}" transform="rotate(${rot} ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/><circle cx="${cx+1}" cy="${cy+1}" r="3.5" fill="#2B2111"/><ellipse class="part lid" cx="${cx}" cy="${cy}" rx="7" ry="7" fill="${k}"/>`;
      return `<svg viewBox="0 0 200 180"><g class="part body-all">
        <circle class="part tail-bun" cx="154" cy="122" r="9" fill="${w}" stroke="${o}" stroke-width="2"/>
        <ellipse cx="112" cy="126" rx="44" ry="33" fill="${w}" stroke="${o}" stroke-width="2"/>
        <path d="M84 100 q22 -6 34 4 q-6 22 -2 40 h-18 q-6 -22 -14 -44z" fill="${k}"/>
        <rect x="80" y="138" width="16" height="28" rx="8" fill="${k}"/><rect x="126" y="138" width="16" height="28" rx="8" fill="${k}"/>
        
        <circle class="part ear-l" cx="50" cy="52" r="14" fill="${k}"/><circle class="part ear-r" cx="106" cy="52" r="14" fill="${k}"/>
        <circle cx="78" cy="82" r="36" fill="${w}" stroke="${o}" stroke-width="2"/>
        ${peye(64,80,25)}${peye(92,80,-25)}
        <ellipse class="part nose" cx="78" cy="96" rx="6" ry="4" fill="${k}"/><path d="M70 103 q8 7 16 0" stroke="${k}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="56" cy="98" r="5" fill="#FFC2D1" opacity=".7"/><circle cx="100" cy="98" r="5" fill="#FFC2D1" opacity=".7"/>
        <path d="M126 160 l6 -64" stroke="#6BB46F" stroke-width="6" stroke-linecap="round"/><path d="M127 146 l1.2 -1 M129 124 l1.2 -1" stroke="#3E8A44" stroke-width="3"/><ellipse cx="140" cy="100" rx="10" ry="4" fill="#9ED89F" transform="rotate(-30 140 100)"/><ellipse cx="122" cy="94" rx="9" ry="3.5" fill="#9ED89F" transform="rotate(30 122 94)"/>
        <ellipse cx="124" cy="128" rx="9" ry="11" fill="${k}"/>
      </g></svg>`; } },
    { name:'Coco', kind:'monkey', svg:() => { const f='#8D5A3B', d='#6B3F26', sk='#F4C9A0';
      return `<svg viewBox="0 0 200 180"><g class="part body-all">
        <path class="part tail-cat" d="M146 132 q36 4 30 -34 q-4 -18 -18 -10 q-8 6 2 12" stroke="${d}" stroke-width="9" stroke-linecap="round" fill="none"/>
        <ellipse cx="112" cy="128" rx="38" ry="32" fill="${f}"/><ellipse cx="110" cy="134" rx="22" ry="20" fill="${sk}"/>
        <rect x="84" y="144" width="13" height="24" rx="6.5" fill="${f}"/><rect x="124" y="144" width="13" height="24" rx="6.5" fill="${f}"/>
        <circle class="part ear-l" cx="44" cy="80" r="14" fill="${f}" stroke="${sk}" stroke-width="5"/><circle class="part ear-r" cx="112" cy="80" r="14" fill="${f}" stroke="${sk}" stroke-width="5"/>
        <circle cx="78" cy="80" r="34" fill="${f}"/>
        <path d="M54 82 q0 -22 24 -18 q24 -4 24 18 q4 26 -24 28 q-28 -2 -24 -28z" fill="${sk}"/>
        ${eye(68,78,sk)}${eye(88,78,sk)}
        <ellipse class="part nose" cx="78" cy="92" rx="5" ry="3" fill="${d}"/><path d="M68 98 q10 10 20 0" stroke="#2B2111" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g></svg>`; } },
  ];
  const VOICE = {
    Biscuit:{style:'bouncy and excited', line:"Woof woof! You found the letter B! Let's find another one!", pitch:1.35, rate:1.1},
    Mittens:{style:'calm and gentle', line:"Purr... well done. B is for butterfly. Shall we try the next one?", pitch:1.5, rate:0.9},
    Clover:{style:'soft and encouraging', line:"Ooh, nearly! Let's look again together. You can do it!", pitch:1.65, rate:0.85},
    Puddles:{style:'silly and giggly', line:"Quack quack! Hee hee! B is for... BOUNCY duck!", pitch:1.85, rate:1.15},
    Bamboo:{style:'cosy storyteller', line:"Once upon a time, a little bee buzzed past a big blue flower...", pitch:1.1, rate:0.8},
    Coco:{style:'straight-talking and playful', line:"Right! That's B. Easy peasy. Next one, go!", pitch:1.2, rate:1.2},
  };

export const BUDDIES = PETS.map(p => ({ name: p.name, kind: p.kind, style: VOICE[p.name].style }));
export function buddySVG(name) { return (PETS.find(p => p.name === name) || PETS[0]).svg(); }
export function buddyByName(name) { return PETS.find(p => p.name === name) ? name : PETS[0].name; }

/** Speak as a buddy with the device voice (free; per-buddy pitch and speed). */
export function speakAs(name, text) {
  try {
    if (!('speechSynthesis' in window) || !text) return;
    const v = VOICE[buddyByName(name)];
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.pitch = v.pitch; u.rate = v.rate;
    speechSynthesis.speak(u);
  } catch (e) {}
}

/** Hop + hearts on the buddy element (a wrapper around buddySVG). */
export function cheer(el) {
  el.classList.remove('jump'); void el.offsetWidth; el.classList.add('jump');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let k = 0; k < 3; k++) {
    const h = document.createElement('span'); h.className = 'kw-heart'; h.textContent = '\u{1F49B}';
    h.style.left = (35 + Math.random() * 30) + '%'; h.style.top = '30%';
    h.style.setProperty('--hx', ((Math.random() - .5) * 60) + 'px'); h.style.animationDelay = (k * .12) + 's';
    el.appendChild(h); setTimeout(() => h.remove(), 1400);
  }
}
