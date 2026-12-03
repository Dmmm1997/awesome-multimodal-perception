(function(){
const P = window.MGP_PAPERS || [];
const $ = s => document.querySelector(s);
const el = (t,c,h) => { const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Theme toggle with localStorage persistence */
const root = document.documentElement;
const saved = localStorage.getItem('mgp-theme');
if(saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
$('#themeBtn').onclick = () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('mgp-theme', next);
};

/* Scroll progress bar */
window.addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  $('#progressBar').style.width = h > 0 ? Math.min(100, (window.scrollY / h) * 100) + '%' : '0%';
}, {passive:true});

/* Category styling */
const FAM = {
  A:['A · Emit','#2563EB','Output interface (Link)'],
  B:['B · Project','#0D9488','Output interface (Link)'],
  C:['C · Read','#7C3AED','Output interface (Link)'],
  D:['D · Delegate','#D97706','Output interface (Link)'],
  R:['Reward & active','#C2410C','Learn & Loop'],
  S:['Base models','#475569','Specialist & foundation'],
  E:['Evaluation','#BE185D','Datasets & benchmarks']
};
const SCENE = {
  image:'Image', video:'Video', '3d':'3D', audio:'Audio–visual',
  gui:'GUI', remote:'Remote sensing', medical:'Medical', embodied:'Embodied', general:'General'
};
const famPill = fam => {
  const f = FAM[fam] || ['Other','#64748B'];
  return `<span class="tag fam"><i class="dot" style="background:${f[1]}"></i>${esc(f[0])}</span>`;
};

/* Lightbox + Paper Modal */
let lbItems = [], lbIdx = -1;
const openModal = html => { $('#modalBody').innerHTML = html; $('#modal').classList.add('on'); };
const closeModal = () => { $('#modal').classList.remove('on'); lbItems = []; lbIdx = -1; };
$('#modalX').onclick = closeModal;
$('#modal').onclick = e => { if(e.target.id === 'modal') closeModal(); };
document.addEventListener('keydown', e => {
  if(!$('#modal').classList.contains('on')) return;
  if(e.key === 'Escape') closeModal();
  if(lbItems.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')){
    lbIdx = (lbIdx + (e.key === 'ArrowRight' ? 1 : -1) + lbItems.length) % lbItems.length;
    renderLightbox();
  }
});

function renderLightbox(){
  const it = lbItems[lbIdx];
  openModal(`<img class="big" src="${esc(it.img)}" alt="${esc(it.cap)}"/>
    <div class="lb-foot">
      <p class="cap"><b>${esc(it.num)}</b> — ${esc(it.cap)}</p>
      ${lbItems.length > 1 ? `<div class="lb-nav"><button type="button" id="lbPrev">← Prev</button><button type="button" id="lbNext">Next →</button></div>` : ''}
    </div>`);
  if(lbItems.length > 1){
    $('#lbPrev').onclick = () => { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; renderLightbox(); };
    $('#lbNext').onclick = () => { lbIdx = (lbIdx + 1) % lbItems.length; renderLightbox(); };
  }
}
function openLightbox(items, idx){ lbItems = items; lbIdx = idx; renderLightbox(); }

function openPaper(p){
  lbItems = []; lbIdx = -1;
  const f = FAM[p.family] || ['Other','#64748B','Survey'];
  openModal(`<span class="sec-label">${esc(f[2])} · ${esc(f[0])}</span>
    <h3>${esc(p.short)}</h3>
    <p class="t">${esc(p.title)}</p>
    <dl>
      <dt>Summary</dt><dd>${esc(p.idea)}</dd>
      <dt>Date</dt><dd>${esc(p.date)}</dd>
      <dt>Setting</dt><dd>${esc(SCENE[p.scene] || p.scene)}</dd>
      <dt>Venue</dt><dd>${esc(p.venue)}</dd>
    </dl>
    <div class="acts">
      <a class="btn primary" target="_blank" rel="noopener" href="${esc(p.url)}">Paper ↗</a>
      ${p.code ? `<a class="btn" target="_blank" rel="noopener" href="${esc(p.code)}">Code ↗</a>` : ''}
    </div>`);
}

/* =========================================================================
   1. Interactive Four-Stage Framework Showcase
   ========================================================================= */
const STAGES = [
  {
    id:'overview', label:'Overview', sec:'Cover', num:'Overview',
    title:'One Query, One Catch',
    img:'assets/fig/hero.jpg',
    desc:'Every grounded perception system answers four coupled design questions: encoding visual detail without losing small targets (Look), translating hidden states into pixel or box geometry (Link), shaping that mapping with supervision or geometric rewards (Learn), and maintaining identity or looking again across time (Loop).',
    chips:['Look (§3)', 'Link (§4)', 'Learn (§5)', 'Loop (§6)']
  },
  {
    id:'workflow', label:'Pipeline', sec:'§2', num:'Figure 4',
    title:'Four Stages on a Single Forward Pass',
    img:'assets/fig/workflow.jpg',
    desc:'A unified pipeline decomposes multimodal grounding into encoding Look(X, P), policy reasoning with temporal memory, geometric transduction Link, and closed-loop verification or active re-observation when confidence falls below threshold.',
    chips:['G_t = Link(LLM(Look(X_t, P), M_t))', 'Memory update', 'Active zoom & seek']
  },
  {
    id:'look', label:'Look', sec:'§3', num:'Figure 7',
    title:'Geometry-Preserving Input Encoding',
    img:'assets/fig/look.jpg',
    desc:'Many errors attributed to weak reasoning originate at the input. Native dynamic resolution avoids tile boundary splits, dual encoders combine semantic and fine-grained spatial features, and 3D, video, audio, and visual prompts inject spatial priors before language reasoning begins.',
    chips:['Dynamic native resolution', 'Dual semantic–spatial encoders', 'Visual prompts', '3D & video tokenization']
  },
  {
    id:'link', label:'Link', sec:'§4', num:'Figure 8',
    title:'Six Semantic-to-Geometric Interfaces',
    img:'assets/fig/link.jpg',
    desc:'Models convert semantic representations into geometry along four paradigms: emitting text coordinates or discrete mask tokens (A1, A2), projecting bridge or query embeddings into a dense decoder (B1, B2), reading positions directly from backbone attention or patch features (C1), or delegating symbolically to specialist tools (D1).',
    chips:['A · Emit', 'B · Project', 'C · Read', 'D · Delegate']
  },
  {
    id:'learn', label:'Learn', sec:'§5', num:'Figure 9',
    title:'Data Engines, SFT Tradeoffs & Verifiable RL',
    img:'assets/fig/learn.jpg',
    desc:'Because geometric outputs can be scored directly against ground-truth boxes and masks, rule-based reinforcement learning (RLVR) scales rapidly—particularly for Emit interfaces—while test-time steering composes frozen MLLMs with specialist detectors and segmenters.',
    chips:['Hard-negative data engines', 'Understanding–grounding tradeoff', 'RLVR / GRPO', 'Test-time steering']
  },
  {
    id:'loop', label:'Loop', sec:'§6', num:'Figure 10',
    title:'Temporal Memory, Active Observation & Verification',
    img:'assets/fig/loop.jpg',
    desc:'Beyond a single forward pass, systems rely on three complementary loops: persistent object-state memory for video and streaming 3D, active zooming or keyframe seeking for small or brief targets, and multi-turn self-verification to catch hallucinated localizations.',
    chips:['Temporal state memory', 'Active zoom & frame seek', 'Verification & refinement']
  }
];

let curStage = 0;
const tabsEl = $('#stageTabs');
STAGES.forEach((s, i) => {
  const b = el('button', 'stage-tab' + (i === 0 ? ' active' : ''), `${esc(s.label)} <span class="sec">${esc(s.sec)}</span>`);
  b.type = 'button';
  b.setAttribute('role', 'tab');
  b.onclick = () => selectStage(i);
  tabsEl.appendChild(b);
});

function selectStage(i){
  curStage = i;
  const s = STAGES[i];
  tabsEl.querySelectorAll('.stage-tab').forEach((b, j) => b.classList.toggle('active', j === i));
  const img = $('#stageImg');
  img.style.opacity = '0.25';
  setTimeout(() => {
    img.src = s.img;
    img.alt = s.title;
    img.style.opacity = '1';
  }, 85);
  $('#stageSec').textContent = `${s.sec} · ${s.label}`;
  $('#stageTitle').textContent = s.title;
  $('#stageDesc').textContent = s.desc;
  $('#stageChips').innerHTML = s.chips.map(c => `<span class="chip">${esc(c)}</span>`).join('');
}
const openStageLightbox = () => openLightbox(STAGES.map(s => ({img:s.img, num:s.num, cap:s.title})), curStage);
$('#stagePlate').onclick = openStageLightbox;
$('#stageZoom').onclick = openStageLightbox;
selectStage(0);

/* =========================================================================
   2. Six Link Designs Matrix
   ========================================================================= */
const LINKS = [
  {fam:'A', d:'A1 Text coordinates / points', out:'box, point', multi:'✓', rl:'✓', dec:'optional', gen:'high', rep:'Shikra, UI-TARS, Seg-Zero'},
  {fam:'A', d:'A2 Discrete mask tokens', out:'mask', multi:'✓', rl:'✓', dec:'✗', gen:'high', rep:'SAMTok, Text4Seg, HiMTok'},
  {fam:'B', d:'B1 [SEG] bridge token', out:'mask', multi:'△', rl:'✗*', dec:'✓', gen:'reduced', rep:'LISA, Sa2VA, VideoSEG-O3*'},
  {fam:'B', d:'B2 Query-based decoder', out:'multi-mask', multi:'✓', rl:'✗', dec:'✓', gen:'moderate', rep:'PSALM, HyperSeg'},
  {fam:'C', d:'C1 Decoder-free readout', out:'mask, point', multi:'△', rl:'△', dec:'✗', gen:'preserved', rep:'F-LMM, GUI-Actor, UFO, Youtu-VL'},
  {fam:'D', d:'D1 Symbolic tool call (single-step)', out:'any', multi:'✓', rl:'△', dec:'✓ (tool)', gen:'preserved', rep:'SoM, GroundHog, SAM 3'}
];
const symCls = v => v.startsWith('✓') ? 'badge-ok' : v.startsWith('△') ? 'badge-mid' : 'badge-no';
$('#linkTbl').innerHTML = `<thead><tr><th>Family</th><th>Design</th><th>Output</th><th>Multi / ∅</th><th>RL-ready</th><th>Ext. decoder</th><th>General VQA</th><th>Representatives</th></tr></thead><tbody>` +
  LINKS.map(r => `<tr data-fam="${r.fam}">
    <td>${famPill(r.fam)}</td>
    <td><b>${r.d}</b></td>
    <td class="mono">${r.out}</td>
    <td class="mono ${symCls(r.multi)}">${r.multi}</td>
    <td class="mono ${symCls(r.rl)}">${r.rl}</td>
    <td class="mono">${r.dec}</td>
    <td>${r.gen}</td>
    <td>${r.rep}</td>
  </tr>`).join('') + `</tbody>`;
document.querySelectorAll('#linkTbl tbody tr').forEach(tr => tr.addEventListener('click', () => {
  $('#famSel').value = tr.dataset.fam;
  shown = 25;
  renderPapers();
  $('#papers').scrollIntoView({behavior:'smooth'});
}));

/* =========================================================================
   3. Interactive Visual Atlas Deck
   ========================================================================= */
const DECK = [
  {img:'assets/fig/organization.jpg', num:'Figure 3', short:'Organization', cap:'Survey organization across formulation (§2), design stages (§3–§6), domains, evaluation, and open problems (§7).'},
  {img:'assets/fig/atlas.jpg', num:'Figure 2', short:'Method Atlas', cap:'Representative works by family and year across base models (S), Link families (A–D), reward/active methods (R), and benchmarks (E).'},
  {img:'assets/fig/concept.jpg', num:'Figure 1', short:'Landscape', cap:'Unified view of multimodal grounded perception across images, video, 3D, audio-visual streams, and GUIs.'},
  {img:'assets/fig/trends.jpg', num:'Figure 6', short:'Corpus Trends', cap:'Annual LLM share, Link family trajectories, and the shift toward verifiable geometric reward optimization (2019–2026).'},
  {img:'assets/fig/checklist.jpg', num:'Figure 5', short:'Checklist', cap:'Six-field reporting checklist for comparable grounding evaluations: query tier, Look, Link, Learn, Loop, and protocol.'},
  {img:'assets/fig/benchmarks.jpg', num:'Figure 11', short:'Benchmarks', cap:'Map of referring, generalized, reasoning, video, 3D, audio-visual, GUI, remote-sensing, medical, and embodied benchmarks.'},
  {img:'assets/fig/grounding_checks.jpg', num:'Figure 12', short:'Diagnostics', cap:'Grounding verification checks exposing right-answer-wrong-evidence failures and hallucination modes.'}
];
let curDeck = 0;
const stripEl = $('#deckStrip');
DECK.forEach((d, i) => {
  const b = el('button', 'thumb' + (i === 0 ? ' active' : ''), `<img src="${d.img}" alt="${esc(d.short)}" loading="lazy"/><span>${esc(d.short)}</span><small>${esc(d.num)}</small>`);
  b.type = 'button';
  b.onclick = () => selectDeck(i);
  stripEl.appendChild(b);
});
function selectDeck(i){
  curDeck = i;
  const d = DECK[i];
  stripEl.querySelectorAll('.thumb').forEach((b, j) => b.classList.toggle('active', j === i));
  $('#deckImg').src = d.img;
  $('#deckImg').alt = d.cap;
  $('#deckNum').textContent = d.num;
  $('#deckCap').textContent = d.cap;
}
const openDeckLightbox = () => openLightbox(DECK, curDeck);
$('#deckStage').onclick = e => { if(e.target.id !== 'deckZoom') openDeckLightbox(); };
$('#deckZoom').onclick = openDeckLightbox;

/* =========================================================================
   4. Paper Explorer
   ========================================================================= */
const citedTotal = P.filter(p => p.cited).length;
const codeTotal = P.filter(p => p.code).length;
$('#cntAll').textContent = P.length.toLocaleString();
$('#cntCited').textContent = citedTotal.toLocaleString();
$('#cntCode').textContent = codeTotal.toLocaleString();

Object.entries(FAM).forEach(([k,v]) => $('#famSel').insertAdjacentHTML('beforeend', `<option value="${k}">${v[0]} (${P.filter(p=>p.family===k).length})</option>`));
Object.entries(SCENE).forEach(([k,v]) => $('#sceneSel').insertAdjacentHTML('beforeend', `<option value="${k}">${v} (${P.filter(p=>p.scene===k).length})</option>`));

let scope = 'all', shown = 25;
$('#scopeGroup').querySelectorAll('button').forEach(b => b.onclick = () => {
  scope = b.dataset.scope;
  $('#scopeGroup').querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
  shown = 25;
  renderPapers();
});

function filteredRows(){
  const q = $('#q').value.trim().toLowerCase();
  const f = $('#famSel').value;
  const sc = $('#sceneSel').value;
  const era = $('#eraSel').value;
  let r = P.filter(p =>
    (scope === 'all' || (scope === 'cited' ? p.cited : Boolean(p.code))) &&
    (!f || p.family === f) &&
    (!sc || p.scene === sc) &&
    (!era || (era === 'llm' ? p.year >= 2023 : p.year < 2023))
  );
  if(q) r = r.filter(p => (p.short + ' ' + p.title + ' ' + p.idea + ' ' + p.venue + ' ' + p.scene).toLowerCase().includes(q));
  const s = $('#sortSel').value;
  r.sort((a,b) => s === 'new' ? b.date.localeCompare(a.date) : s === 'old' ? a.date.localeCompare(b.date) : a.short.localeCompare(b.short));
  return r;
}

function renderPapers(){
  const r = filteredRows(), tb = $('#plist tbody');
  tb.innerHTML = '';
  $('#count').textContent = `${r.length.toLocaleString()} papers`;
  r.slice(0, shown).forEach(p => {
    const tr = el('tr', '', `
      <td class="d">${esc(p.date.slice(0,7))}</td>
      <td class="n">${esc(p.short)}<small>${esc(p.title)}</small></td>
      <td class="o">${esc(p.idea)}</td>
      <td>${famPill(p.family)}</td>
      <td><span class="tag">${esc(SCENE[p.scene] || p.scene)}</span></td>
      <td class="v">${esc(p.venue)}${p.code ? ' · <span class="tag">code</span>' : ''}</td>`);
    tr.onclick = () => openPaper(p);
    tb.appendChild(tr);
  });
  $('#moreBtn').style.display = r.length > shown ? 'block' : 'none';
}
['#q','#famSel','#sceneSel','#eraSel','#sortSel'].forEach(s => $(s).addEventListener('input', () => { shown = 25; renderPapers(); }));
$('#moreBtn').onclick = () => { shown += 40; renderPapers(); };
renderPapers();

/* Copy BibTeX */
$('#copyBib').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#bib').textContent);
    $('#copyBib').textContent = 'Copied ✓';
  } catch {
    $('#copyBib').textContent = 'Copy manually';
  }
  setTimeout(() => $('#copyBib').textContent = 'Copy BibTeX', 1500);
};
})();
