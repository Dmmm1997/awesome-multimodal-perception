"""Generate README.md from data/papers_classified.json (run: python build_readme.py)."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent
P = json.load(open(ROOT / 'data/papers_classified.json'))

SECTIONS = [
    ('🧱 Base Models', 'base-models', [('S', 'Specialist & Foundation Models', 'Pre-LLM and non-LLM grounding models, promptable segmenters and open-set detectors.')]),
    ('🔗 Output Interfaces (Link)', 'output-interfaces-link', [
        ('A', 'A · Emit: Geometry as Tokens', 'Coordinates, points, polygons or mask codebook tokens written by the language model.'),
        ('B', 'B · Project: Latent into a Dense Decoder', '[SEG]-style bridge tokens and query decoders that drive SAM-like decoders.'),
        ('C', 'C · Read: Decoder-Free Readout', 'Geometry read from attention maps or patch features, with no external decoder.'),
        ('D', 'D · Delegate: Tool Orchestration', 'The language model plans and calls segmenters, trackers, detectors or search.')]),
    ('🎯 Training & Inference (Learn, Loop)', 'training--inference-learn-loop', [('R', 'Reward Training & Active Perception', 'RL with verifiable geometric rewards; zoom, seek and look-again policies.')]),
    ('📊 Evaluation', 'evaluation', [('E', 'Datasets & Benchmarks', 'Datasets, benchmarks, evaluation studies and surveys.')]),
]
SCENES = [('image', 'Image'), ('video', 'Video'), ('3d', '3D'), ('audio', 'Audio–Visual'), ('gui', 'GUI'),
          ('remote', 'Remote Sensing'), ('medical', 'Medical'), ('embodied', 'Embodied'), ('general', 'General')]


def badge(v):
    t = v.replace('-', '--').replace(' ', '_')
    col = 'lightgrey' if v.lower().startswith('arxiv') else '1F3A5F'
    return f'![{v}](https://img.shields.io/badge/{t}-{col})'


def anchor(s):
    s = s.lower()
    s = re.sub(r'[^\w\s-]', '', s)
    return s.replace(' ', '-')


def item(p):
    code = f' [[code]]({p["code"]})' if p.get('code') else ''
    return f'- **{p["short"]}**: [{p["title"]}]({p["url"]}) {badge(p["venue"])}{code}'


toc, body = [], []
for title, anc, fams in SECTIONS:
    toc.append(f'  - [{title}](#{anchor(title)})')
    body.append(f'### {title}\n')
    for code, sub, desc in fams:
        ps = [p for p in P if p['family'] == code]
        toc.append(f'    - [{sub}](#{anchor(sub)})')
        body.append(f'#### {sub}\n*{desc}*\n')
        for sk, sn in SCENES:
            grp = sorted([p for p in ps if p['scene'] == sk], key=lambda p: p['date'], reverse=True)
            if not grp:
                continue
            body.append(f'<details{" open" if sk in ("image", "video") else ""}><summary><b>{sn}</b> ({len(grp)})</summary>\n')
            body += [item(p) for p in grp]
            body.append('\n</details>\n')

README = f'''<div align="center">

<img src="assets/logo.png" width="96" alt="logo"/>

# From Semantics to Geometry: A Survey of LLM-Driven Multimodal Grounded Perception

**Ming Dai**

[![Paper](https://img.shields.io/badge/📄_Paper-PDF-1F3A5F?style=flat-square)](Multimodal_Grounded_Perception_Survey.pdf)
[![Project Page](https://img.shields.io/badge/🌐_Project_Page-Website-2D6CB5?style=flat-square)](https://dmmm1997.github.io/awesome-multimodal-perception/)
[![Interactive Guide](https://img.shields.io/badge/📖_Interactive_Guide-EN%2F中文-7B5CC4?style=flat-square)](https://dmmm1997.github.io/awesome-multimodal-perception/survey_guide.html)
[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)
![Updated](https://img.shields.io/badge/Updated-2026.12-2E7D74?style=flat-square)

</div>

This repository accompanies our survey on **multimodal grounded perception**: answering a language or multimodal query with geometry—a point, a box, a pixel mask, a spatio-temporal tube or a 3D region—across images, video, 3D scenes, audio–visual streams and GUIs. We organize the field by a four-stage taxonomy (**Look**, **Link**, **Learn**, **Loop**), collect and categorize the papers discussed in the survey, and will keep both the paper and this list up to date. Suggestions and pull requests are welcome.

## 📢 News

- **2026.12**: We release the survey, the curated paper list, the [project page](https://dmmm1997.github.io/awesome-multimodal-perception/), and the [interactive bilingual guide (EN/中文)](https://dmmm1997.github.io/awesome-multimodal-perception/survey_guide.html).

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

Papers are organized by the survey taxonomy and, within each family, by setting, newest first. Each work is placed under its primary contribution. Venue badges refer to the published version where one exists; otherwise the arXiv preprint is listed. The full machine-readable list is in [`data/papers_classified.json`](data/papers_classified.json).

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
(ROOT / 'README.md').write_text(README)
print('README lines', README.count('\n'))

# keep the website data in sync (sibling ../website/assets/data.js if present)
for target in (ROOT / 'website/assets/data.js', ROOT.parent / 'website/assets/data.js'):
    if target.parent.exists():
        target.write_text('window.MGP_PAPERS = ' + json.dumps(P, ensure_ascii=False) + ';\n')
        print('website data synced:', target)
