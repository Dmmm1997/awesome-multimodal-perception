(function(){
const P = window.MGP_PAPERS || [];
const TAX = window.MGP_TAX || [];
const $ = s => document.querySelector(s);
const el = (t,c,h) => { const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const FAM = {
  A:['A · Emit','#2563EB','Output interface (Link)'],
  B:['B · Project','#0D9488','Output interface (Link)'],
  C:['C · Read','#7C3AED','Output interface (Link)'],
  D:['D · Delegate','#D97706','Output interface (Link)'],
  R:['Reward & active','#E05A2B','Learn & Loop'],
  S:['Specialist & foundation','#475569','Base models'],
  E:['Datasets & benchmarks','#DB2777','Evaluation']
};
const SCENE = {
  image:'Image', video:'Video', '3d':'3D', audio:'Audio–visual',
  gui:'GUI', remote:'Remote sensing', medical:'Medical', embodied:'Embodied', general:'General'
};

/* animated counters */
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  io.unobserve(e.target);
  const t = e.target, n = +t.dataset.count, st = performance.now();
  const f = now => {
    const k = Math.min(1, (now - st) / 950);
    t.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString();
    if(k < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}), {threshold:.5});
document.querySelectorAll('[data-count]').forEach(x => io.observe(x));

/* modal */
const open = html => { $('#modalBody').innerHTML = html; $('#modal').classList.add('on'); };
$('#modalX').onclick = () => $('#modal').classList.remove('on');
$('#modal').onclick = e => { if(e.target.id === 'modal') $('#modal').classList.remove('on'); };
document.addEventListener('keydown', e => { if(e.key === 'Escape') $('#modal').classList.remove('on'); });

function openPaper(p){
  const f = FAM[p.family] || ['Other','#5B6577','Survey'];
  open(`<p class="venue" style="color:${f[1]}">${esc(f[2])} · ${esc(f[0])}</p>
    <h3>${esc(p.short)}</h3>
    <p class="t">${esc(p.title)}</p>
    <dl>
      <dt>Key idea</dt><dd>${esc(p.idea)}</dd>
      <dt>Date</dt><dd>${esc(p.date)}</dd>
      <dt>Setting</dt><dd>${esc(SCENE[p.scene] || p.scene)}</dd>
      <dt>Venue</dt><dd>${esc(p.venue)}</dd>
    </dl>
    <div class="acts">
      <a class="pill dark" target="_blank" rel="noopener" href="${esc(p.url)}">Paper ↗</a>
      ${p.code ? `<a class="pill" target="_blank" rel="noopener" href="${esc(p.code)}">Code ↗</a>` : ''}
    </div>`);
}

/* zoom on inline figures */
document.querySelectorAll('figure.fig').forEach(fig => {
  fig.addEventListener('click', () => {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    if(!img) return;
    open(`<img class="big" src="${img.getAttribute('src')}" alt="${esc(img.alt)}"/>${cap ? `<p class="cap">${cap.innerHTML}</p>` : ''}`);
  });
});

/* four stage cards */
const ST = [
  ['Look','§3','Geometry-preserving encoding','Native dynamic resolution over tiling, semantic + spatial dual encoders, video/3D/audio tokenization, and visual prompts as input geometry.','#1D4ED8','locus_sense'],
  ['Link','§4','Semantic-to-geometric interfaces','Four placements of the which/where cut for a single answer: Emit tokens (A), Project into a dense decoder (B), Read off backbone attention/patches (C), or Delegate via symbolic tools (D).','#0F766E','locus_unified'],
  ['Learn','§5','Supervision and optimization','Data engines & hard negatives, SFT and the understanding–grounding tradeoff, verifiable geometric RLVR (and why Link choice gates RL), plus training-free test-time steering.','#B45309','locus_rl'],
  ['Loop','§6','Remember · Look again · Verify','Three orthogonal loops beyond single-pass inference: Temporal State Memory (记), Active Observation Zoom/Seek/Viewpoint (看), and Verification & Iterative Refinement (改).','#BE185D','locus_video']
];
ST.forEach(s => {
  const d = el('div', 'stage', `<img src="assets/mascot/${s[5]}.png" alt="${s[0]} pose"/><div><h3>${s[0]} <small>${s[1]}</small></h3><p class="st">${s[2]}</p><p>${s[3]}</p></div>`);
  d.style.setProperty('--c', s[4]);
  $('#stageCards').appendChild(d);
});

/* 6-design Link matrix (Table 3) */
const LINKS = [
  {fam:'A', f:'A · Emit', d:'A1 Text coordinates / points', out:'box, point', multi:'✓', rl:'✓', dec:'optional', gen:'high', rep:'Shikra, UI-TARS, Seg-Zero'},
  {fam:'A', f:'A · Emit', d:'A2 Discrete mask tokens', out:'mask', multi:'✓', rl:'✓', dec:'✗', gen:'high', rep:'SAMTok, Text4Seg, HiMTok'},
  {fam:'B', f:'B · Project', d:'B1 [SEG] bridge token', out:'mask', multi:'△', rl:'✗*', dec:'✓', gen:'reduced', rep:'LISA, Sa2VA, VideoSEG-O3*'},
  {fam:'B', f:'B · Project', d:'B2 Query-based decoder', out:'multi-mask', multi:'✓', rl:'✗', dec:'✓', gen:'moderate', rep:'PSALM, HyperSeg'},
  {fam:'C', f:'C · Read', d:'C1 Decoder-free readout', out:'mask, point', multi:'△', rl:'△', dec:'✗', gen:'preserved', rep:'F-LMM, GUI-Actor, UFO, Youtu-VL'},
  {fam:'D', f:'D · Delegate', d:'D1 Symbolic tool call (single-step)', out:'any', multi:'✓', rl:'△', dec:'✓ (tool)', gen:'preserved', rep:'SoM, GroundHog, SAM 3'}
];
const symCls = v => v.startsWith('✓') ? 'badge-ok' : v.startsWith('△') ? 'badge-mid' : 'badge-no';
$('#linkTbl').innerHTML = `<thead><tr><th>Family</th><th>Design</th><th>Output</th><th>Multi / ∅</th><th>RL-ready</th><th>Ext. decoder</th><th>General VQA</th><th>Representatives</th></tr></thead><tbody>` +
  LINKS.map(r => `<tr data-fam="${r.fam}">
    <td><span class="tag b" style="background:${FAM[r.fam][1]}">${r.f}</span></td>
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
  render();
  $('#papers').scrollIntoView({behavior:'smooth'});
}));

/* reading list (collapsible by Family -> Setting) */
const rlist = $('#rlist');
TAX.forEach((sec, idx) => {
  const ps = P.filter(p => p.family === sec.family);
  const det = el('details', 'rl-branch');
  if(idx === 0) det.open = true;
  det.appendChild(el('summary', '', `<span>${idx+1}. ${esc(sec.title)}</span><small>${ps.length} works</small>`));
  det.appendChild(el('p', 'rl-desc', esc(sec.desc)));
  Object.entries(SCENE).forEach(([sk, sn]) => {
    const grp = ps.filter(p => p.scene === sk).sort((a,b) => b.date.localeCompare(a.date));
    if(!grp.length) return;
    const sdet = el('details', 'rl-scene');
    if(idx === 0 && sk === 'image') sdet.open = true;
    sdet.appendChild(el('summary', '', `${sn} (${grp.length})`));
    const ul = el('ul', 'rl-list');
    grp.forEach(p => {
      const li = el('li', '', `<b>${esc(p.short)}</b> <code>${esc(p.venue)}</code> — ${esc(p.idea.replace(/\.$/,''))}. <a href="${esc(p.url)}" target="_blank" rel="noopener">[paper]</a>${p.code ? ` <a href="${esc(p.code)}" target="_blank" rel="noopener">[code]</a>` : ''}`);
      ul.appendChild(li);
    });
    sdet.appendChild(ul);
    det.appendChild(sdet);
  });
  rlist.appendChild(det);
});

/* paper explorer */
Object.entries(FAM).forEach(([k,v]) => $('#famSel').insertAdjacentHTML('beforeend', `<option value="${k}">${v[0]} (${P.filter(p=>p.family===k).length})</option>`));
Object.entries(SCENE).forEach(([k,v]) => $('#sceneSel').insertAdjacentHTML('beforeend', `<option value="${k}">${v} (${P.filter(p=>p.scene===k).length})</option>`));

let shown = 25;
function rows(){
  const q = $('#q').value.trim().toLowerCase();
  const f = $('#famSel').value;
  const sc = $('#sceneSel').value;
  const era = $('#eraSel').value;
  const code = $('#codeSel').value;
  let r = P.filter(p =>
    (!f || p.family === f) &&
    (!sc || p.scene === sc) &&
    (!era || (era === 'llm' ? p.year >= 2023 : p.year < 2023)) &&
    (!code || Boolean(p.code))
  );
  if(q) r = r.filter(p => (p.short + ' ' + p.title + ' ' + p.idea + ' ' + p.venue + ' ' + p.scene).toLowerCase().includes(q));
  const s = $('#sortSel').value;
  r.sort((a,b) => s === 'new' ? b.date.localeCompare(a.date) : s === 'old' ? a.date.localeCompare(b.date) : a.short.localeCompare(b.short));
  return r;
}
function render(){
  const r = rows(), tb = $('#plist tbody');
  tb.innerHTML = '';
  $('#count').textContent = `${r.length.toLocaleString()} / ${P.length.toLocaleString()} papers`;
  r.slice(0, shown).forEach(p => {
    const f = FAM[p.family] || ['Other','#5B6577'];
    const tr = el('tr', '', `
      <td class="d">${esc(p.date.slice(0,7))}</td>
      <td class="n">${esc(p.short)}<small>${esc(p.title)}</small></td>
      <td class="o">${esc(p.idea)}</td>
      <td><span class="tag b" style="background:${f[1]}">${esc(f[0])}</span></td>
      <td><span class="tag">${esc(SCENE[p.scene] || p.scene)}</span></td>
      <td class="v">${esc(p.venue)}${p.code ? ' · <span class="tag">code</span>' : ''}</td>`);
    tr.onclick = () => openPaper(p);
    tb.appendChild(tr);
  });
  $('#moreBtn').style.display = r.length > shown ? 'block' : 'none';
}
['#q','#famSel','#sceneSel','#eraSel','#codeSel','#sortSel'].forEach(s => $(s).addEventListener('input', () => { shown = 25; render(); }));
$('#moreBtn').onclick = () => { shown += 40; render(); };
render();

/* gallery (13 figures) */
const G = [
  ['hero','Cover · One query, one catch'],
  ['concept','Fig. 1 · The field in one picture'],
  ['atlas','Fig. 2 · Representative works atlas'],
  ['organization','Fig. 3 · Survey organization'],
  ['workflow','Fig. 4 · Four stages on one forward pass'],
  ['checklist','Fig. 5 · Six-field reporting checklist'],
  ['trends','Fig. 6 · Literature trends (2019–2026)'],
  ['look','Fig. 7 · Look: geometry-preserving encoding'],
  ['link','Fig. 8 · Link: six semantic-to-geometric interfaces'],
  ['learn','Fig. 9 · Learn: RLVR & test-time steering'],
  ['loop','Fig. 10 · Loop: temporal memory & active perception'],
  ['benchmarks','Fig. 11 · Benchmark map'],
  ['grounding_checks','Fig. 12 · Verification checks & failures']
];
G.forEach(g => {
  const img = `assets/fig/${g[0]}.jpg`;
  const d = el('div', 'gi', `<img src="${img}" alt="${esc(g[1])}" loading="lazy"/><div><span>${esc(g[1])}</span><span class="zoom-hint">Zoom ↗</span></div>`);
  d.onclick = () => open(`<img class="big" src="${img}" alt="${esc(g[1])}"/><p class="cap">${esc(g[1])}</p>`);
  $('#gallery').appendChild(d);
});

/* Locus mascot gallery */
const MS = [
  ['locus_sense','Look','Native resolution & geometry'],
  ['locus_unified','Link','Semantics → exact mask/box'],
  ['locus_rl','Learn','Verifiable geometric rewards'],
  ['locus_video','Loop','Memory & look-again control'],
  ['locus_ground','Catch','One query, one grounded target'],
  ['locus_wave','Hello','Welcome to the living survey']
];
MS.forEach(m => $('#mascots').appendChild(el('figure', '', `<img src="assets/mascot/${m[0]}.png" alt="Locus ${m[1]}" loading="lazy"/><figcaption><b>${m[1]}</b>${m[2]}</figcaption>`)));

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
