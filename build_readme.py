"""Generate README.md (awesome-mmsearch table style) from data/papers_classified.json.

Run: python3 build_readme.py
- Lists all survey-cited papers (360) directly in clean Markdown tables with
  color-coded venue badges and PDF/Code/Project links (staying well under
  GitHub's 512 KB README rendering limit).
- Keeps the full corpus (1,173 papers) synced to website/assets/data.js for
  the interactive Project Page explorer.
"""
import json
import re
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent
P = json.loads((ROOT / 'data/papers_classified.json').read_text(encoding='utf-8'))
CITED = [p for p in P if p.get('cited')]

PAGES_URL = 'https://dmmm1997.github.io/awesome-multimodal-perception/'
GUIDE_URL = PAGES_URL + 'survey_guide.html'
EXPLORER_URL = PAGES_URL + '#papers'

SECTIONS = [
    ('🧱 Base Models', [('S', 'Specialist & Foundation Models', 'Pre-LLM and non-LLM grounding models, promptable segmenters and open-set detectors.')]),
    ('🔗 Output Interfaces (Link)', [
        ('A', 'A · Emit: Geometry as Tokens', 'Coordinates, points, polygons or mask codebook tokens written by the language model.'),
        ('B', 'B · Project: Latent into a Dense Decoder', '[SEG]-style bridge tokens and query decoders that drive SAM-like decoders.'),
        ('C', 'C · Read: Decoder-Free Readout', 'Geometry read from attention maps or patch features, with no external decoder.'),
        ('D', 'D · Delegate: Tool Orchestration', 'The language model plans and calls segmenters, trackers, detectors or search.'),
    ]),
    ('🎯 Training & Inference (Learn, Loop)', [('R', 'Reward Training & Active Perception', 'RL with verifiable geometric rewards; zoom, seek and look-again policies.')]),
    ('📊 Evaluation', [('E', 'Datasets & Benchmarks', 'Datasets, benchmarks, evaluation studies and surveys.')]),
]

SCENES = [
    ('image', 'Image'), ('video', 'Video'), ('3d', '3D'), ('audio', 'Audio–Visual'),
    ('gui', 'GUI'), ('remote', 'Remote Sensing'), ('medical', 'Medical'),
    ('embodied', 'Embodied'), ('general', 'General'),
]

VENUE_LEGEND = (
    '> **Venue Legend:**&nbsp; '
    '<img src="https://img.shields.io/badge/ML-NeurIPS%20%C2%B7%20ICLR%20%C2%B7%20ICML-1F3A5F?style=flat-square&labelColor=334155" height="17" alt="ML">&nbsp;'
    '<img src="https://img.shields.io/badge/CV-CVPR%20%C2%B7%20ICCV%20%C2%B7%20ECCV-2A6F4E?style=flat-square&labelColor=334155" height="17" alt="CV">&nbsp;'
    '<img src="https://img.shields.io/badge/NLP-ACL%20%C2%B7%20EMNLP%20%C2%B7%20NAACL-7A3E65?style=flat-square&labelColor=334155" height="17" alt="NLP">&nbsp;'
    '<img src="https://img.shields.io/badge/AI%20%C2%B7%20MM%20%C2%B7%20Journals-AAAI%20%C2%B7%20MM%20%C2%B7%20TPAMI%20%C2%B7%20IJCV-8A5E2B?style=flat-square&labelColor=334155" height="17" alt="AI/MM/Journals">&nbsp;'
    '<img src="https://img.shields.io/badge/Preprint-arXiv-64748B?style=flat-square&labelColor=475569" height="17" alt="Preprint">'
)


def _shield_escape(s: str) -> str:
    return urllib.parse.quote(s.replace('-', '--').replace('_', '__').replace(' ', '_'), safe='_')


def venue_color(name: str) -> str:
    n = name.upper()
    if 'NEURIPS' in n or 'TMLR' in n:
        return '1F3A5F'
    if 'ICLR' in n:
        return '3B4E8A'
    if 'ICML' in n:
        return '1D6A77'
    if any(k in n for k in ('CVPR', 'ICCV', 'ECCV', 'WACV', '3DV', 'SIGGRAPH', 'MICCAI', 'BMVC')):
        return '2A6F4E'
    if 'FINDINGS' in n:
        return '965D82'
    if any(k in n for k in ('ACL', 'EMNLP', 'NAACL', 'EACL', 'COLING')):
        return '7A3E65'
    return '8A5E2B'


def venue_badge(p: dict) -> str:
    v = (p.get('venue') or '').strip()
    if not v or v.lower().startswith('arxiv'):
        # Prefer YY.MM from date (YYYY-MM-DD) or arXiv id (YYMM.xxxxx)
        ym = ''
        d = p.get('date') or ''
        m = re.match(r'^20(\d{2})-(\d{2})', d)
        if m:
            ym = f'{m.group(1)}.{m.group(2)}'
            alt = f'arXiv 20{m.group(1)}.{m.group(2)}'
        else:
            m2 = re.match(r'^(\d{2})(\d{2})\.', str(p.get('id', '')))
            if m2:
                ym = f'{m2.group(1)}.{m2.group(2)}'
                alt = f'arXiv 20{m2.group(1)}.{m2.group(2)}'
            else:
                ym = str(p.get('year') or 'preprint')
                alt = f'arXiv {ym}'
        return (
            f'<img src="https://img.shields.io/badge/arXiv-{_shield_escape(ym)}-64748B'
            f'?style=flat-square&labelColor=475569" height="18" alt="{alt}">'
        )

    m = re.match(r'^(.+?)\s+(20\d{2})$', v)
    if m:
        vname, vyr = m.group(1).strip(), m.group(2)
        col = venue_color(vname)
        return (
            f'<img src="https://img.shields.io/badge/{_shield_escape(vname)}-{vyr}-{col}'
            f'?style=flat-square&labelColor=334155" height="18" alt="{v}">'
        )
    col = venue_color(v)
    return (
        f'<img src="https://img.shields.io/badge/{_shield_escape(v)}-{col}'
        f'?style=flat-square" height="18" alt="{v}">'
    )


def links_cell(p: dict) -> str:
    parts = []
    url = (p.get('url') or '').strip()
    m_arx = re.search(r'arxiv\.org/abs/(\d{4}\.\d{4,5})', url)
    if m_arx:
        pdf_url = f'https://arxiv.org/pdf/{m_arx.group(1)}'
        parts.append(
            f'<a href="{pdf_url}"><img src="https://img.shields.io/badge/PDF-B31B1B'
            f'?style=flat-square&logo=arxiv&logoColor=white" height="18" alt="PDF"></a>'
        )
    elif url:
        parts.append(
            f'<a href="{url}"><img src="https://img.shields.io/badge/Paper-1F3A5F'
            f'?style=flat-square" height="18" alt="Paper"></a>'
        )

    code = (p.get('code') or '').strip()
    if code:
        if 'github.com' in code.lower():
            parts.append(
                f'<a href="{code}"><img src="https://img.shields.io/badge/Code-24292F'
                f'?style=flat-square&logo=github&logoColor=white" height="18" alt="Code"></a>'
            )
        elif 'huggingface.co' in code.lower():
            parts.append(
                f'<a href="{code}"><img src="https://img.shields.io/badge/Data-C4831D'
                f'?style=flat-square&logo=huggingface&logoColor=white" height="18" alt="HF"></a>'
            )
        else:
            parts.append(
                f'<a href="{code}"><img src="https://img.shields.io/badge/Project-2E7D74'
                f'?style=flat-square" height="18" alt="Project"></a>'
            )
    return '&nbsp;'.join(parts)


def paper_cell(p: dict) -> str:
    short = (p.get('short') or '').strip().replace('|', '\\|')
    title = (p.get('title') or '').strip().replace('|', '\\|')
    url = (p.get('url') or '').strip()
    # Format identically to awesome-mmsearch:
    # [**Short**](url): Rest   if title starts with "Short:"
    # [**Short**](url)         if title == Short
    # [**Short**](url) — Title otherwise
    if title.lower().startswith(short.lower() + ':'):
        rest = title[len(short) + 1:].strip()
        return f'[**{short}**]({url}): {rest}'
    if title.lower() == short.lower():
        return f'[**{short}**]({url})'
    return f'[**{short}**]({url}) — {title}'


def anchor(s: str) -> str:
    s = s.lower()
    s = re.sub(r'[^\w\s-]', '', s)
    return s.replace(' ', '-')


def table_row(p: dict) -> str:
    return f'| {paper_cell(p)} | {venue_badge(p)} | {links_cell(p)} |'


toc, body = [], []
for title, fams in SECTIONS:
    toc.append(f'  - [{title}](#{anchor(title)})')
    body.append(f'### {title}\n')
    for code, sub, desc in fams:
        ps = [p for p in CITED if p['family'] == code]
        toc.append(f'    - [{sub}](#{anchor(sub)})')
        body.append(f'#### {sub}\n*{desc}*\n')
        for sk, sn in SCENES:
            grp = sorted([p for p in ps if p['scene'] == sk], key=lambda x: x.get('date', ''), reverse=True)
            if not grp:
                continue
            body.append(f'##### {sn} ({len(grp)})\n')
            body.append('| Paper | Venue | Links |')
            body.append('| :--- | :---: | :--- |')
            body.extend(table_row(p) for p in grp)
            body.append('')

README = f'''<div align="center">

<img src="assets/logo.png" width="96" alt="logo"/>

# From Semantics to Geometry: A Survey of LLM-Driven Multimodal Grounded Perception

**Ming Dai**

[![Paper](https://img.shields.io/badge/📄_Paper-PDF-1F3A5F?style=flat-square)](Multimodal_Grounded_Perception_Survey.pdf)
[![Project Page](https://img.shields.io/badge/🌐_Project_Page-Website-2D6CB5?style=flat-square)]({PAGES_URL})
[![Interactive Guide](https://img.shields.io/badge/📖_Interactive_Guide-EN%2F中文-7B5CC4?style=flat-square)]({GUIDE_URL})
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
![Updated](https://img.shields.io/badge/Updated-2026.12-2E7D74?style=flat-square)

</div>

This repository accompanies our survey on **multimodal grounded perception**: answering a language or multimodal query with geometry—a point, a box, a pixel mask, a spatio-temporal tube or a 3D region—across images, video, 3D scenes, audio–visual streams and GUIs. We organize the field by a four-stage taxonomy (**Look**, **Link**, **Learn**, **Loop**), collect and categorize the papers discussed in the survey, and will keep both the paper and this list up to date. Suggestions and pull requests are welcome.

## 📢 News

- **2026.12**: We release the survey, the curated paper list, the [project page]({PAGES_URL}), and the [interactive bilingual guide (EN/中文)]({GUIDE_URL}).

## 📑 Contents

- [🔎 Overview](#-overview)
- [📝 Abstract](#-abstract)
- [🌿 Taxonomy](#-taxonomy)
- [📄 Paper List](#-paper-list)
{chr(10).join(toc)}
- [🤝 Contributing](#-contributing)
- [📌 Citation](#-citation)

## 🔎 Overview

<p align="center"><img src="assets/hero.jpg" width="88%" alt="Overview"/></p>

A grounding system answers four design questions: it **looks** at the input without losing geometry, **links** a semantic hidden state to geometry, **learns** that link from data, supervision and geometric rewards, and **loops**—remembering objects over time and deciding to look again.

<p align="center"><img src="assets/workflow.jpg" width="92%" alt="Workflow"/></p>

## 📝 Abstract

Grounded perception asks a model to answer a language or multimodal query with geometry—a point, box, mask, spatio-temporal tube, or 3D region that can be checked against the scene. Referring segmentation, visual grounding, video object grounding, 3D grounding, audio-visual segmentation, and GUI grounding were long studied as separate problems with task-specific architectures. Multimodal large language models have recast them as one problem: a model that reasons over tokens must still produce dense, metrically precise outputs, and every design is a decision about where semantic reasoning ends and geometric estimation begins. This survey proposes a four-stage taxonomy that decomposes any grounding system into the design decisions it must make: how the input is encoded without discarding geometry (*Look*); how a semantic hidden state is converted into geometry—by emitting symbols, projecting into a dense decoder, reading positions from the backbone, or delegating to tools (*Link*); which supervision shapes that conversion (*Learn*); and how systems keep object identity over time and decide to look again (*Loop*). Along these axes we argue three positions: progress has come from relocating the boundary between *which* object is meant and *where* it is; the verifiability of geometric outputs is the field's main structural advantage but also hides answers that are right for the wrong reasons; and many failures attributed to reasoning are failures of perception at the input.

## 🌿 Taxonomy

<p align="center"><img src="assets/organization.jpg" width="85%" alt="Taxonomy"/></p>

<p align="center"><img src="assets/atlas.jpg" width="95%" alt="Representative works"/></p>

<p align="center"><img src="assets/link.jpg" width="92%" alt="Link designs"/></p>

<p align="center"><img src="assets/look.jpg" width="92%" alt="Look: geometry-preserving encoding"/> <img src="assets/loop.jpg" width="92%" alt="Loop: temporal memory and active perception"/></p>

## 📄 Paper List

Below are all **{len(CITED)} papers cited in the survey**, organized by taxonomy and scene, newest first. Each work is placed under its primary contribution. Venue badges refer to the published version where one exists; otherwise the arXiv preprint is listed. For the full **{len(P):,}-paper corpus** with live search and filtering, browse the [interactive paper explorer]({EXPLORER_URL}) or [`data/papers_classified.json`](data/papers_classified.json).

{VENUE_LEGEND}

{chr(10).join(body)}
## 🤝 Contributing

We welcome additions and corrections. Please open an issue or a pull request with the paper title, a link (arXiv, OpenReview or DOI), the published venue if any, and the family and setting under which it should appear.

## 📌 Citation

If you find this survey or repository useful, please cite:

```bibtex
@article{{dai2026grounded,
  title  = {{From Semantics to Geometry: A Survey of LLM-Driven Multimodal Grounded Perception}},
  author = {{Dai, Ming}},
  year   = {{2026}},
  url    = {{https://github.com/Dmmm1997/awesome-multimodal-perception}}
}}
```
'''

readme_path = ROOT / 'README.md'
readme_path.write_text(README, encoding='utf-8')
print(f'README written: {README.count(chr(10))} lines, {len(README.encode("utf-8")):,} bytes ({len(CITED)} cited papers listed)')

# Keep website data in sync (full corpus)
for target in (ROOT / 'website/assets/data.js', ROOT.parent / 'website/assets/data.js'):
    if target.parent.exists():
        target.write_text('window.MGP_PAPERS = ' + json.dumps(P, ensure_ascii=False) + ';\n', encoding='utf-8')
        print('website data synced:', target)
