(function(){
const P = window.MGP_PAPERS || [];
const TAX = window.MGP_TAX || [];
const $ = s => document.querySelector(s);
const el = (t,c,h) => { const e=document.createElement(t); if(c) e.className=c; if(h!==undefined) e.innerHTML=h; return e; };
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Restrained, low-saturation dot colors for editorial tables */
const FAM = {
  A:['A · Emit','#2E5A88','Output interface (Link)'],
  B:['B · Project','#2A6F68','Output interface (Link)'],
  C:['C · Read','#5B4E8A','Output interface (Link)'],
  D:['D · Delegate','#8A6230','Output interface (Link)'],
  R:['Reward & active','#8E4B3E','Learn & Loop'],
  S:['Base models','#475569','Specialist & foundation'],
  E:['Evaluation','#7A3E65','Datasets & benchmarks']
};
const SCENE = {
  image:'Image', video:'Video', '3d':'3D', audio:'Audio–visual',
  gui:'GUI', remote:'Remote sensing', medical:'Medical', embodied:'Embodied', general:'General'
};

/* Live corpus count in header metadata strip */
const citedCount = P.filter(p => p.cited).length;
if($('#metaCorpus') && P.length){
  $('#metaCorpus').textContent = `${P.length.toLocaleString()} indexed` + (citedCount ? ` · ${citedCount} cited` : '');
}

/* Modal */
const open = html => { $('#modalBody').innerHTML = html; $('#modal').classList.add('on'); };
$('#modalX').onclick = () => $('#modal').classList.remove('on');
$('#modal').onclick = e => { if(e.target.id === 'modal') $('#modal').classList.remove('on'); };
document.addEventListener('keydown', e => { if(e.key === 'Escape') $('#modal').classList.remove('on'); });

function openPaper(p){
  const f = FAM[p.family] || ['Other','#64748B','Survey'];
  open(`<p class="eyebrow">${esc(f[2])} · ${esc(f[0])}</p>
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

/* Zoom on inline figures */
document.querySelectorAll('figure.fig').forEach(fig => {
  fig.addEventListener('click', () => {
    const img = fig.querySelector('img');
    const cap = fig.querySelector('figcaption');
    if(!img) return;
    open(`<img class="big" src="${img.getAttribute('src')}" alt="${esc(img.alt)}"/>${cap ? `<p class="cap">${cap.innerHTML}</p>` : ''}`);
  });
});

/* Four stage cards */
const ST = [
  ['Look','§3','Geometry-preserving encoding','Dynamic native-resolution encoders, dual semantic–spatial pathways, video/3D/audio tokenization, and visual prompts as geometric input.','locus_sense'],
  ['Link','§4','Semantic-to-geometric interfaces','Four ways to map hidden states to geometry for a single prediction: Emit tokens (A), Project to a dense decoder (B), Read backbone attention or patches (C), and Delegate to external tools (D).','locus_unified'],
  ['Learn','§5','Supervision and optimization','Synthetic data engines and hard negatives, supervised fine-tuning under the understanding–grounding tradeoff, verifiable geometric RL (RLVR), and test-time steering.','locus_rl'],
  ['Loop','§6','Memory, re-observation, and verification','Mechanisms beyond a single forward pass: temporal object memory across frames, active zooming or frame seeking, and iterative verification against the input.','locus_video']
];
ST.forEach(s => {
  const d = el('div', 'stage', `<img src="assets/mascot/${s[4]}.png" alt="${s[0]} illustration"/><div><h3>${s[0]}<small>${s[1]}</small></h3><p class="st">${s[2]}</p><p>${s[3]}</p></div>`);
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
const famPill = fam => {
  const f = FAM[fam] || ['Other','#64748B'];
  return `<span class="tag fam"><i class="dot" style="background:${f[1]}"></i>${esc(f[0])}</span>`;
};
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
  render();
  $('#papers').scrollIntoView({behavior:'smooth'});
}));

/* Structured reading list (collapsible by Family -> Setting) */
const rlist = $('#rlist');
TAX.forEach((sec, idx) => {
  const ps = P.filter(p => p.family === sec.family);
  const det = el('details', 'rl-branch');
  if(idx === 0) det.open = true;
  det.appendChild(el('summary', '', `<span>${idx+1}. ${esc(sec.title)}</span><small>${ps.length} papers</small>`));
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

/* Paper index */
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
['#q','#famSel','#sceneSel','#eraSel','#codeSel','#sortSel'].forEach(s => $(s).addEventListener('input', () => { shown = 25; render(); }));
$('#moreBtn').onclick = () => { shown += 40; render(); };
render();

/* Gallery (13 figures) */
const G = [
  ['hero','Cover · Overview of grounded perception'],
  ['concept','Fig. 1 · Problem landscape'],
  ['atlas','Fig. 2 · Representative works atlas'],
  ['organization','Fig. 3 · Survey organization'],
  ['workflow','Fig. 4 · Four stages on one forward pass'],
  ['checklist','Fig. 5 · Six-field reporting checklist'],
  ['trends','Fig. 6 · Literature trends (2019–2026)'],
  ['look','Fig. 7 · Look: geometry-preserving encoding'],
  ['link','Fig. 8 · Link: six semantic-to-geometric interfaces'],
  ['learn','Fig. 9 · Learn: RLVR and test-time steering'],
  ['loop','Fig. 10 · Loop: temporal memory and active perception'],
  ['benchmarks','Fig. 11 · Benchmark map'],
  ['grounding_checks','Fig. 12 · Verification checks and failure modes']
];
G.forEach(g => {
  const img = `assets/fig/${g[0]}.jpg`;
  const d = el('div', 'gi', `<img src="${img}" alt="${esc(g[1])}" loading="lazy"/><div><span>${esc(g[1])}</span><span class="zoom-hint">Enlarge</span></div>`);
  d.onclick = () => open(`<img class="big" src="${img}" alt="${esc(g[1])}"/><p class="cap">${esc(g[1])}</p>`);
  $('#gallery').appendChild(d);
});

$('#copyBib').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('#bib').textContent);
    $('#copyBib').textContent = 'Copied';
  } catch {
    $('#copyBib').textContent = 'Copy manually';
  }
  setTimeout(() => $('#copyBib').textContent = 'Copy BibTeX', 1500);
};
})();
