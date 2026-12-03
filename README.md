<div align="center">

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
  - [🧱 Base Models](#-base-models)
    - [Specialist & Foundation Models](#specialist--foundation-models)
  - [🔗 Output Interfaces (Link)](#-output-interfaces-link)
    - [A · Emit: Geometry as Tokens](#a--emit-geometry-as-tokens)
    - [B · Project: Latent into a Dense Decoder](#b--project-latent-into-a-dense-decoder)
    - [C · Read: Decoder-Free Readout](#c--read-decoder-free-readout)
    - [D · Delegate: Tool Orchestration](#d--delegate-tool-orchestration)
  - [🎯 Training & Inference (Learn, Loop)](#-training--inference-learn-loop)
    - [Reward Training & Active Perception](#reward-training--active-perception)
  - [📊 Evaluation](#-evaluation)
    - [Datasets & Benchmarks](#datasets--benchmarks)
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

### 🧱 Base Models

#### Specialist & Foundation Models
*Pre-LLM and non-LLM grounding models, promptable segmenters and open-set detectors.*

<details open><summary><b>Image</b> (134)</summary>

- **Ref-YOLO-World**: [Ref-YOLO-World: Decoupling Text-Side Computation for Efficient Referring Expression Comprehension on Edge Devices](https://arxiv.org/abs/2611.27756) ![WACV 2027](https://img.shields.io/badge/WACV_2027-1F3A5F) [[code]](https://github.com/sakusaku3939/Ref-YOLO-World)
- **LaMER**: [LaMER: Language-Conditioned Multi-Expert Routing for Weakly Supervised Referring Expression Comprehension](https://arxiv.org/abs/2610.26404) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DeCo**: [DeCo: Efficient Decouple-to-Couple Learning for Multi-Task Visual Grounding](https://arxiv.org/abs/2609.24409) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/xiaoqiang-lu/DeCo)
- **BRL**: [0.5%>100%: Bidirectional Reciprocal Learning for Referring Image Segmentation](https://arxiv.org/abs/2609.24510) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/xiaoqiang-lu/BRL)
- **Referred Region Ambiguity**: [Cost-efficient Active Learning for Referring Image Segmentation and Grounding](https://arxiv.org/abs/2608.30621) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **mACH**: [Scaling Representation Diversity: Modulated Attention and Reconstructive Regularization for Visual Grounding](https://arxiv.org/abs/2608.12748) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SVCR**: [Learning Structured Visual Compositional Representations for Weakly Supervised Referring Expression Comprehension](https://arxiv.org/abs/2607.04638) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **Venice-H1**: [Venice-H1: Failure-Aware Query Re-Ranking with Multi-Scale Grid Signatures for Referring Image Segmentation](https://arxiv.org/abs/2606.22546) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/odaxai/Venice-H1)
- **Channel-Attention KD RIS**: [Channel Attention-Guided Cross-Modal Knowledge Distillation for Referring Image Segmentation](https://arxiv.org/abs/2604.16806) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TALENT**: [TALENT: Target-aware Efficient Tuning for Referring Image Segmentation](https://arxiv.org/abs/2604.00609) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/Kimsure/TALENT)
- **SSP-SAM**: [SSP-SAM: SAM with Semantic-Spatial Prompt for Referring Expression Segmentation](https://arxiv.org/abs/2603.18086) ![TCSVT 2026](https://img.shields.io/badge/TCSVT_2026-1F3A5F) [[code]](https://github.com/WayneTomas/SSP-SAM)
- **MRaCL**: [Towards Motion-aware Referring Image Segmentation](https://arxiv.org/abs/2603.17413) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/snuviplab/MRaCL)
- **SERA**: [Spatio-Semantic Expert Routing Architecture with Mixture-of-Experts for Referring Image Segmentation](https://arxiv.org/abs/2603.12538) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AML**: [AMLRIS: Alignment-aware Masked Learning for Referring Image Segmentation](https://arxiv.org/abs/2602.22740) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://github.com/pipashu1/AMLRIS)
- **CAD-Prompted SAM3**: [CAD-Prompted SAM3: Geometry-Conditioned Instance Segmentation for Industrial Objects](https://arxiv.org/abs/2602.20551) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VIPA**: [VIPA: Visual Informative Part Attention for Referring Image Segmentation](https://arxiv.org/abs/2602.14788) ![TCSVT 2026](https://img.shields.io/badge/TCSVT_2026-1F3A5F)
- **BARE**: [BARE: Towards Bias-Aware and Reasoning-Enhanced One-Tower Visual Grounding](https://arxiv.org/abs/2601.01526) ![TCSVT 2026](https://img.shields.io/badge/TCSVT_2026-1F3A5F) [[code]](https://github.com/Marloweeee/BARE)
- **eSAM**: [eSAM: Editing SAM3 Attention for Training-Free Referring Segmentation](https://neurips.cc/virtual/2026/poster/153788) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **GC3VG**: [GC3VG: Generalized Multi-Task Visual Grounding With Coarse-to-Fine Consistency Constraints](https://doi.org/10.1109/tcsvt.2025.3632245) ![TCSVT 2026](https://img.shields.io/badge/TCSVT_2026-1F3A5F)
- **SAM3-I**: [SAM3-I: Segment Anything with Instructions](https://arxiv.org/abs/2512.04585) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F) [[code]](https://github.com/debby-0527/SAM3-I)
- **SAM 3**: [SAM 3: Segment Anything with Concepts](https://arxiv.org/abs/2511.16719) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RFMNet**: [Referring Camouflaged Object Detection With Multi-Context Overlapped Windows Cross-Attention](https://arxiv.org/abs/2511.13249) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **LIHE**: [LIHE: Linguistic Instance-Split Hyperbolic-Euclidean Framework for Generalized Weakly-Supervised Referring Expression Comprehension](https://arxiv.org/abs/2511.12020) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **FSVG**: [A Simple and Better Baseline for Visual Grounding](https://arxiv.org/abs/2510.10587) ![ICME 2025](https://img.shields.io/badge/ICME_2025-1F3A5F) [[code]](https://github.com/jcwang0602/FSVG)
- **SaFiRe**: [SaFiRe: Saccade-Fixation Reiteration with Mamba for Referring Image Segmentation](https://arxiv.org/abs/2510.10160) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **SOREC/PIZA**: [Referring Expression Comprehension for Small Objects](https://arxiv.org/abs/2510.03701) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **InstanceVG**: [Improving Generalized Visual Grounding with Instance-aware Joint Learning](https://arxiv.org/abs/2509.13747) ![TPAMI 2025](https://img.shields.io/badge/TPAMI_2025-1F3A5F) [[code]](https://github.com/Dmmm1997/InstanceVG)
- **RIS-FUSION**: [RIS-FUSION: Rethinking Text-Driven Infrared and Visible Image Fusion from the Perspective of Referring Image Segmentation](https://arxiv.org/abs/2509.12710) ![ICASSP 2025](https://img.shields.io/badge/ICASSP_2025-1F3A5F) [[code]](https://github.com/SijuMa2003/RIS-FUSION)
- **TFANet**: [TFANet: Three-Stage Image-Text Feature Alignment Network for Robust Referring Image Segmentation](https://arxiv.org/abs/2509.13070) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **PAML**: [Prototype-Aware Multimodal Alignment for Open-Vocabulary Visual Grounding](https://arxiv.org/abs/2509.06291) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/plankXie/PAML)
- **PropVG**: [PropVG: End-to-End Proposal-Driven Visual Grounding with Multi-Granularity Discrimination](https://arxiv.org/abs/2509.04833) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/Dmmm1997/PropVG)
- **Latent Expression**: [Latent Expression Generation for Referring Image Segmentation and Grounding](https://arxiv.org/abs/2508.05123) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **AlignCAT**: [AlignCAT: Visual-Linguistic Alignment of Category and Attribute for Weakly Supervised Visual Grounding](https://arxiv.org/abs/2508.03201) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F) [[code]](https://github.com/I2-Multimedia-Lab/AlignCAT)
- **ReMeREC**: [ReMeREC: Relation-aware and Multi-entity Referring Expression Comprehension](https://arxiv.org/abs/2507.16877) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **DeRIS**: [DeRIS: Decoupling Perception and Cognition for Enhanced Referring Image Segmentation through Loopback Synergy](https://arxiv.org/abs/2507.01738) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/Dmmm1997/DeRIS)
- **SegVLM**: [Deformable Attentive Visual Enhancement for Referring Segmentation Using Vision-Language Model](https://arxiv.org/abs/2505.19242) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **WeakMCN**: [WeakMCN: Multi-task Collaborative Network for Weakly Supervised Referring Expression Comprehension and Segmentation](https://arxiv.org/abs/2505.18686) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/MRUIL/WeakMCN)
- **PLVL**: [Progressive Language-guided Visual Learning for Multi-Task Visual Grounding](https://arxiv.org/abs/2504.16145) ![Pattern Recognition 2025](https://img.shields.io/badge/Pattern_Recognition_2025-1F3A5F) [[code]](https://github.com/jcwang0602/PLVL)
- **ADDP**: [Aligning Generative Denoising with Discriminative Objectives Unleashes Diffusion for Visual Perception](https://arxiv.org/abs/2504.11457) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/ziqipang/ADDP)
- **Hybrid zero-shot RIS**: [Hybrid Global-Local Representation with Augmented Spatial Guidance for Zero-Shot Referring Image Segmentation](https://arxiv.org/abs/2504.00356) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/fhgyuanshen/HybridGL)
- **SwimVG**: [SwimVG: Step-wise Multimodal Fusion and Adaption for Visual Grounding](https://arxiv.org/abs/2502.16786) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F) [[code]](https://github.com/liuting20/SwimVG)
- **DETRIS**: [Densely Connected Parameter-Efficient Tuning for Referring Image Segmentation](https://arxiv.org/abs/2501.08580) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F) [[code]](https://github.com/jiaqihuang01/DETRIS)
- **C3VG**: [Multi-task Visual Grounding with Coarse-to-Fine Consistency Constraints](https://arxiv.org/abs/2501.06710) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F) [[code]](https://github.com/Dmmm1997/C3VG)
- **HieA2G**: [Hierarchical Alignment-enhanced Adaptive Grounding Network for Generalized Referring Expression Comprehension](https://arxiv.org/abs/2501.01416) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **MaskRIS**: [MaskRIS: Semantic Distortion-aware Data Augmentation for Referring Image Segmentation](https://arxiv.org/abs/2411.19067) ![TMLR 2024](https://img.shields.io/badge/TMLR_2024-1F3A5F) [[code]](https://github.com/naver-ai/maskris)
- **InstAlign**: [Phrase-Instance Alignment for Generalized Referring Segmentation](https://arxiv.org/abs/2411.15087) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **NeMo**: [Finding NeMo: Negative-mined Mosaic Augmentation for Referring Image Segmentation](https://arxiv.org/abs/2411.01494) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **OneRef**: [OneRef: Unified One-tower Expression Grounding and Segmentation with Mask Referring Modeling](https://arxiv.org/abs/2410.08021) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/linhuixiao/OneRef)
- **IMAGE**: [Adaptive Masking Enhances Visual Grounding](https://arxiv.org/abs/2410.03161) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/git-lenny/IMAGE)
- **PCNet**: [Boosting Weakly-Supervised Referring Image Segmentation via Progressive Comprehension](https://arxiv.org/abs/2410.01544) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **FAN**: [Fully Aligned Network for Referring Image Segmentation](https://arxiv.org/abs/2409.19569) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **SimVG**: [SimVG: A Simple Framework for Visual Grounding with Decoupled Multi-modal Fusion](https://arxiv.org/abs/2409.17531) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/Dmmm1997/SimVG)
- **MaPPER**: [MaPPER: Multimodal Prior-guided Parameter Efficient Tuning for Referring Expression Comprehension](https://arxiv.org/abs/2409.13609) ![EMNLP 2024](https://img.shields.io/badge/EMNLP_2024-1F3A5F) [[code]](https://github.com/liuting20/MaPPER)
- **DGC+EGR**: [Make Graph-based Referring Expression Comprehension Great Again through Expression-guided Dynamic Gating and Regression](https://arxiv.org/abs/2409.03385) ![TMM 2024](https://img.shields.io/badge/TMM_2024-1F3A5F)
- **Single-encoder RIS**: [A Simple Baseline with Single-encoder for Referring Image Segmentation](https://arxiv.org/abs/2408.15521) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **CrossVLT**: [Cross-aware Early Fusion with Stage-divided Vision and Language Transformer Encoders for Referring Image Segmentation](https://arxiv.org/abs/2408.07539) ![TMM 2024](https://img.shields.io/badge/TMM_2024-1F3A5F)
- **EEVG**: [An Efficient and Effective Transformer Decoder-Based Framework for Multi-Task Visual Grounding](https://arxiv.org/abs/2408.01120) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/chenwei746/EEVG)
- **Pseudo-RIS**: [Pseudo-RIS: Distinctive Pseudo-supervision Generation for Referring Image Segmentation](https://arxiv.org/abs/2407.07412) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **GCAIAC ZS-REC**: [The Solution for the 5th GCAIAC Zero-shot Referring Expression Comprehension Challenge](https://arxiv.org/abs/2407.04998) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **SegVG**: [SegVG: Transferring Object Bounding Box to Segmentation for Visual Grounding](https://arxiv.org/abs/2407.03200) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **AttBalance**: [Visual Grounding with Attention-Driven Constraint Balancing](https://arxiv.org/abs/2407.03243) ![ACM MM 2024](https://img.shields.io/badge/ACM_MM_2024-1F3A5F)
- **ACTRESS**: [ACTRESS: Active Retraining for Semi-supervised Visual Grounding](https://arxiv.org/abs/2407.03251) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **SafaRi**: [SafaRi:Adaptive Sequence Transformer for Weakly Supervised Referring Expression Segmentation](https://arxiv.org/abs/2407.02389) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **M2IST**: [M2IST: Multi-Modal Interactive Side-Tuning for Efficient Referring Expression Comprehension](https://arxiv.org/abs/2407.01131) ![TCSVT 2024](https://img.shields.io/badge/TCSVT_2024-1F3A5F) [[code]](https://github.com/xuyang-liu16/M2IST)
- **EVF-SAM**: [EVF-SAM: Early Vision-Language Fusion for Text-Prompted Segment Anything Model](https://arxiv.org/abs/2406.20076) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/hustvl/EVF-SAM)
- **ScanFormer**: [ScanFormer: Referring Expression Comprehension by Iteratively Scanning](https://arxiv.org/abs/2406.18048) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **SemiRES**: [SAM as the Guide: Mastering Pseudo-Label Refinement in Semi-Supervised Referring Expression Segmentation](https://arxiv.org/abs/2406.01451) ![ICML 2024](https://img.shields.io/badge/ICML_2024-1F3A5F) [[code]](https://github.com/nini0919/SemiRES)
- **CoHD**: [CoHD: A Counting-Aware Hierarchical Decoding Framework for Generalized Referring Expression Segmentation](https://arxiv.org/abs/2405.15658) ![ICCV 2024](https://img.shields.io/badge/ICCV_2024-1F3A5F) [[code]](https://github.com/RobertLuo1/CoHD)
- **MABP**: [Bring Adaptive Binding Prototypes to Generalized Referring Expression Segmentation](https://arxiv.org/abs/2405.15169) ![TMM 2024](https://img.shields.io/badge/TMM_2024-1F3A5F) [[code]](https://github.com/buptLwz/MABP)
- **FCNet**: [Fuse & Calibrate: A bi-directional Vision-Language Guided Framework for Referring Image Segmentation](https://arxiv.org/abs/2405.11205) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **HARIS**: [HARIS: Human-Like Attention for Reference Image Segmentation](https://arxiv.org/abs/2405.10707) ![ICME 2024](https://img.shields.io/badge/ICME_2024-1F3A5F)
- **S2RM**: [Spatial Semantic Recurrent Mining for Referring Image Segmentation](https://arxiv.org/abs/2405.09006) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **DARA**: [DARA: Domain- and Relation-aware Adapters Make Parameter-efficient Tuning for Visual Grounding](https://arxiv.org/abs/2405.06217) ![ICME 2024](https://img.shields.io/badge/ICME_2024-1F3A5F) [[code]](https://github.com/liuting20/DARA)
- **PPT**: [Curriculum Point Prompting for Weakly-Supervised Referring Image Segmentation](https://arxiv.org/abs/2404.11998) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **VATEX**: [Vision-Aware Text Features in Referring Image Segmentation: From Object Understanding to Context Understanding](https://arxiv.org/abs/2404.08590) ![WACV 2024](https://img.shields.io/badge/WACV_2024-1F3A5F)
- **CRFormer**: [Calibration & Reconstruction: Deep Integrated Language for Referring Image Segmentation](https://arxiv.org/abs/2404.08281) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **DIT-SAM**: [Deep Instruction Tuning for Segment Anything Model](https://arxiv.org/abs/2404.00650) ![ACM MM 2024](https://img.shields.io/badge/ACM_MM_2024-1F3A5F) [[code]](https://github.com/wysnzzzz/DIT)
- **ReMamber**: [ReMamber: Referring Image Segmentation with Mamba Twister](https://arxiv.org/abs/2403.17839) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/yyh-rain-song/ReMamber)
- **IECI**: [How to Understand "Support"? An Implicit-enhanced Causal Inference Approach for Weakly-supervised Phrase Grounding](https://arxiv.org/abs/2402.19116) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **RESMatch**: [RESMatch: Referring Expression Segmentation in a Semi-Supervised Manner](https://arxiv.org/abs/2402.05589) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **Grounded SAM**: [Grounded SAM: Assembling Open-World Models for Diverse Visual Tasks](https://arxiv.org/abs/2401.14159) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **CPRN**: [Collaborative Position Reasoning Network for Referring Image Segmentation](https://arxiv.org/abs/2401.11775) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **MagNet**: [Mask Grounding for Referring Image Segmentation](https://arxiv.org/abs/2312.12198) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **TPVC**: [Towards Generalizable Referring Image Segmentation via Target Prompt and Visual Coherence](https://arxiv.org/abs/2312.00452) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **BTMAE**: [Synchronizing Vision and Language: Bidirectional Token-Masking AutoEncoder for Referring Image Segmentation](https://arxiv.org/abs/2311.17952) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **MARIS**: [RISAM: Referring Image Segmentation via Mutual-Aware Attention Features](https://arxiv.org/abs/2311.15727) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **DMM**: [Continual Referring Expression Comprehension via Dual Modular Memorization](https://arxiv.org/abs/2311.14909) ![TIP 2022](https://img.shields.io/badge/TIP_2022-1F3A5F) [[code]](https://github.com/zackschen/DMM)
- **Omni-RES**: [Towards Omni-supervised Referring Expression Segmentation](https://arxiv.org/abs/2311.00397) ![ICME 2023](https://img.shields.io/badge/ICME_2023-1F3A5F)
- **TAS**: [Text Augmented Spatial-aware Zero-shot Referring Image Segmentation](https://arxiv.org/abs/2310.18049) ![EMNLP 2023](https://img.shields.io/badge/EMNLP_2023-1F3A5F)
- **S+S+C**: [Segment, Select, Correct: A Framework for Weakly-Supervised Referring Segmentation](https://arxiv.org/abs/2310.13479) ![ECCV 2023](https://img.shields.io/badge/ECCV_2023-1F3A5F) [[code]](https://github.com/fgirbal/segment-select-correct)
- **CGFormer**: [Contrastive Grouping with Transformer for Referring Image Segmentation](https://arxiv.org/abs/2309.01017) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **Shatter and Gather**: [Shatter and Gather: Learning Referring Image Segmentation with Text Supervision](https://arxiv.org/abs/2308.15512) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **TRIS**: [Referring Image Segmentation Using Text Supervision](https://arxiv.org/abs/2308.14575) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/fawnliu/TRIS)
- **EAVL**: [EAVL: Explicitly Align Vision and Language for Referring Image Segmentation](https://arxiv.org/abs/2308.09779) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **ETRIS**: [Bridging Vision and Language Encoders: Parameter-Efficient Tuning for Referring Image Segmentation](https://arxiv.org/abs/2307.11545) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/kkakkkka/ETRIS)
- **WiCo**: [WiCo: Win-win Cooperation of Bottom-up and Top-down Referring Image Segmentation](https://arxiv.org/abs/2306.10750) ![IJCAI 2023](https://img.shields.io/badge/IJCAI_2023-1F3A5F)
- **RISCLIP**: [Extending CLIP's Image-Text Alignment to Referring Image Segmentation](https://arxiv.org/abs/2306.08498) ![ACL 2023](https://img.shields.io/badge/ACL_2023-1F3A5F)
- **VG-LAW**: [Language Adaptive Weight Generation for Multi-task Visual Grounding](https://arxiv.org/abs/2306.04652) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **LADS**: [Referring Expression Comprehension Using Language Adaptive Inference](https://arxiv.org/abs/2306.04451) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F)
- **Mutual Attention RIS**: [Multi-Modal Mutual Attention and Iterative Interaction for Referring Image Segmentation](https://arxiv.org/abs/2305.15302) ![TIP 2023](https://img.shields.io/badge/TIP_2023-1F3A5F)
- **MMNet**: [MMNet: Multi-Mask Network for Referring Image Segmentation](https://arxiv.org/abs/2305.14969) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **CM-MaskSD**: [CM-MaskSD: Cross-Modality Masked Self-Distillation for Referring Image Segmentation](https://arxiv.org/abs/2305.11481) ![TMM 2023](https://img.shields.io/badge/TMM_2023-1F3A5F)
- **TreePrompt**: [TreePrompt: Learning to Compose Tree Prompts for Explainable Visual Grounding](https://arxiv.org/abs/2305.11497) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **MCRES**: [Meta Compositional Referring Expression Segmentation](https://arxiv.org/abs/2304.04415) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **Global-Local CLIP**: [Zero-shot Referring Image Segmentation with Global-Local Context Features](https://arxiv.org/abs/2303.17811) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/Seonghoon-Yu/Zero-shot-RIS)
- **PVD**: [Parallel Vertex Diffusion for Unified Visual Grounding](https://arxiv.org/abs/2303.07216) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F)
- **SADLR**: [Semantics-Aware Dynamic Localization and Refinement for Referring Image Segmentation](https://arxiv.org/abs/2303.06345) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F)
- **Grounding DINO**: [Grounding DINO: Marrying DINO with Grounded Pre-Training for Open-Set Object Detection](https://arxiv.org/abs/2303.05499) ![ECCV 2023](https://img.shields.io/badge/ECCV_2023-1F3A5F)
- **CK-Transformer**: [CK-Transformer: Commonsense Knowledge Enhanced Transformers for Referring Expression Comprehension](https://arxiv.org/abs/2302.09027) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **PolyFormer**: [PolyFormer: Referring Image Segmentation as Sequential Polygon Generation](https://arxiv.org/abs/2302.07387) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **LQMG**: [Linguistic Query-Guided Mask Generation for Referring Image Segmentation](https://arxiv.org/abs/2301.06429) ![Pattern Recognition 2023](https://img.shields.io/badge/Pattern_Recognition_2023-1F3A5F)
- **PCAN**: [Position-Aware Contrastive Alignment for Referring Image Segmentation](https://arxiv.org/abs/2212.13419) ![arXiv 2022](https://img.shields.io/badge/arXiv_2022-lightgrey)
- **PKS**: [Fully and Weakly Supervised Referring Expression Segmentation with End-to-End Learning](https://arxiv.org/abs/2212.10278) ![TCSVT 2022](https://img.shields.io/badge/TCSVT_2022-1F3A5F)
- **R-RIS**: [Towards Robust Referring Image Segmentation](https://arxiv.org/abs/2209.09554) ![arXiv 2022](https://img.shields.io/badge/arXiv_2022-lightgrey) [[code]](https://github.com/jianzongwu/robust-ref-seg)
- **TSEG**: [Weakly-supervised segmentation of referring expressions](https://arxiv.org/abs/2205.04725) ![arXiv 2022](https://img.shields.io/badge/arXiv_2022-lightgrey)
- **SeqTR**: [SeqTR: A Simple yet Universal Network for Visual Grounding](https://arxiv.org/abs/2203.16265) ![ECCV 2022](https://img.shields.io/badge/ECCV_2022-1F3A5F) [[code]](https://github.com/sean-zhuh/SeqTR)
- **TransVG**: [TransVG: End-to-End Visual Grounding with Transformers](https://arxiv.org/abs/2104.08541) ![ICCV 2021](https://img.shields.io/badge/ICCV_2021-1F3A5F)
- **ReSTR**: [ReSTR: Convolution-Free Referring Image Segmentation Using Transformers](https://openaccess.thecvf.com/content/CVPR2022/html/Kim_ReSTR_Convolution-Free_Referring_Image_Segmentation_Using_Transformers_CVPR_2022_paper.html) ![CVPR 2022](https://img.shields.io/badge/CVPR_2022-1F3A5F)
- **CLIPSeg**: [Image Segmentation Using Text and Image Prompts](https://arxiv.org/abs/2112.10003) ![CVPR 2021](https://img.shields.io/badge/CVPR_2021-1F3A5F)
- **GLIP**: [Grounded Language-Image Pre-training](https://arxiv.org/abs/2112.03857) ![CVPR 2021](https://img.shields.io/badge/CVPR_2021-1F3A5F)
- **LAVT**: [LAVT: Language-Aware Vision Transformer for Referring Image Segmentation](https://arxiv.org/abs/2112.02244) ![CVPR 2021](https://img.shields.io/badge/CVPR_2021-1F3A5F)
- **CRIS**: [CRIS: CLIP-Driven Referring Image Segmentation](https://arxiv.org/abs/2111.15174) ![CVPR 2021](https://img.shields.io/badge/CVPR_2021-1F3A5F)
- **MaIL**: [MaIL: A Unified Mask-Image-Language Trimodal Network for Referring Image Segmentation](https://arxiv.org/abs/2111.10747) ![arXiv 2021](https://img.shields.io/badge/arXiv_2021-lightgrey)
- **CMPC**: [Cross-Modal Progressive Comprehension for Referring Segmentation](https://arxiv.org/abs/2105.07175) ![TPAMI 2021](https://img.shields.io/badge/TPAMI_2021-1F3A5F)
- **MDETR**: [MDETR -- Modulated Detection for End-to-End Multi-Modal Understanding](https://arxiv.org/abs/2104.12763) ![ICCV 2021](https://img.shields.io/badge/ICCV_2021-1F3A5F) [[code]](https://github.com/ashkamath/mdetr)
- **SFM+HCAM**: [Comprehensive Multi-Modal Interactions for Referring Image Segmentation](https://arxiv.org/abs/2104.10412) ![ACL 2022](https://img.shields.io/badge/ACL_2022-1F3A5F)
- **DF-WSG**: [Detector-Free Weakly Supervised Grounding by Separation](https://arxiv.org/abs/2104.09829) ![ICCV 2021](https://img.shields.io/badge/ICCV_2021-1F3A5F)
- **Language-conditional filters**: [Modulating Bottom-Up and Top-Down Visual Processing via Language-Conditional Filters](https://arxiv.org/abs/2003.12739) ![CVPR 2020](https://img.shields.io/badge/CVPR_2020-1F3A5F) [[code]](https://github.com/ilkerkesen/bvpr)
- **lang2seg**: [Referring Expression Object Segmentation with Caption-Aware Consistency](https://arxiv.org/abs/1910.04748) ![BMVC 2019](https://img.shields.io/badge/BMVC_2019-1F3A5F) [[code]](https://github.com/wenz116/lang2seg)
- **MAttNet**: [MAttNet: Modular Attention Network for Referring Expression Comprehension](https://arxiv.org/abs/1801.08186) ![CVPR 2018](https://img.shields.io/badge/CVPR_2018-1F3A5F)
- **RMI**: [Recurrent Multimodal Interaction for Referring Image Segmentation](https://openaccess.thecvf.com/content_iccv_2017/html/Liu_Recurrent_Multimodal_Interaction_ICCV_2017_paper.html) ![ICCV 2017](https://img.shields.io/badge/ICCV_2017-1F3A5F)
- **CMN**: [Modeling Relationships in Referential Expressions with Compositional Modular Networks](https://arxiv.org/abs/1611.09978) ![CVPR 2016](https://img.shields.io/badge/CVPR_2016-1F3A5F)
- **Visdif context REC**: [Modeling Context in Referring Expressions](https://arxiv.org/abs/1608.00272) ![ECCV 2016](https://img.shields.io/badge/ECCV_2016-1F3A5F)
- **RNN+FCN RES**: [Segmentation from Natural Language Expressions](https://arxiv.org/abs/1603.06180) ![ECCV 2016](https://img.shields.io/badge/ECCV_2016-1F3A5F)

</details>

<details open><summary><b>Video</b> (76)</summary>

- **RMOT Global Motion Compensation**: [Referring Multi-Object Tracking in Moving-Camera Videos via Global Motion Compensation](https://arxiv.org/abs/2610.04185) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Pocket-STVG**: [Pocket-STVG: lightweight architecture for Spatio-Temporal Video Grounding](https://arxiv.org/abs/2609.31135) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **LVTrack**: [Efficient Language-to-Vision Feature Injection for Referring Single-Object Tracking](https://arxiv.org/abs/2608.29126) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **EMC**: [Unlocking Motion in Expressions: Temporal Calibration for Referring Video Object Segmentation](https://arxiv.org/abs/2608.16332) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F) [[code]](https://github.com/Jeven7/EMC)
- **ScanFocus**: [ScanFocus: A Coarse-to-Fine Framework for Spatio-Temporal Video Grounding](https://arxiv.org/abs/2607.13421) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/TenMinutes209/ScanFocus)
- **GeoLaV**: [Boosting Text-Driven Video Segmentation via Geometry-Aware Distillation](https://arxiv.org/abs/2606.24464) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/Tony1882880/GeoLaV)
- **NST**: [Knowledge-Preserved Model Tuning in Null-Space for Robust Spatio-Temporal Video Grounding](https://arxiv.org/abs/2606.03539) ![ICME 2026](https://img.shields.io/badge/ICME_2026-1F3A5F)
- **COAL**: [COAL: Counterfactual and Observation-Enhanced Alignment Learning for Discriminative Referring Multi-Object Tracking](https://arxiv.org/abs/2605.14795) ![IJCAI 2026](https://img.shields.io/badge/IJCAI_2026-1F3A5F)
- **ViewSAM**: [ViewSAM: Learning View-aware Cross-modal Semantics for Weakly Supervised Cross-view Referring Multi-Object Tracking](https://arxiv.org/abs/2605.02638) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WSRVOS**: [Weakly-Supervised Referring Video Object Segmentation through Text Supervision](https://arxiv.org/abs/2604.17797) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/viscom-tongji/WSRVOS)
- **ART-STVG**: [Towards Long-Form Spatio-Temporal Video Grounding](https://arxiv.org/abs/2602.23294) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/HengLan/ART-STVG)
- **DeRVOS**: [DeRVOS: Decoupling Consistent Trajectory Generation and Multimodal Understanding for Referring Video Object Segmentation](https://openaccess.thecvf.com/content/CVPR2026/html/Cheng_DeRVOS_Decoupling_Consistent_Trajectory_Generation_and_Multimodal_Understanding_for_Referring_CVPR_2026_paper.html) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **QST-SAM**: [QST-SAM: Leveraging Cross-modal Instructions for Few-shot Referring Video Object Segmentation](https://eccv.ecva.net/virtual/2026/poster/4775) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **CERES**: [Robust Egocentric Referring Video Object Segmentation via Dual-Modal Causal Intervention](https://arxiv.org/abs/2512.24323) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **ProxyFormer**: [Referring Video Object Segmentation with Cross-Modality Proxy Queries](https://arxiv.org/abs/2511.21139) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F)
- **VMRMOT**: [Motion-Aware Vision-Reference Alignment for Referring Multi-Object Tracking](https://arxiv.org/abs/2511.17681) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F) [[code]](https://github.com/Kroery/VMRMOT)
- **TubeRMC**: [TubeRMC: Tube-conditioned Reconstruction with Mutual Constraints for Weakly-supervised Spatio-Temporal Video Grounding](https://arxiv.org/abs/2511.10241) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **LTCA**: [LTCA: Long-range Temporal Context Attention for Referring Video Object Segmentation](https://arxiv.org/abs/2510.08305) ![TCSVT 2025](https://img.shields.io/badge/TCSVT_2025-1F3A5F)
- **Tenet**: [Temporal Prompting Matters: Rethinking Referring Video Object Segmentation](https://arxiv.org/abs/2510.07319) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **FlowRVS**: [Deforming Videos to Masks: Flow Matching for Referring Video Segmentation](https://arxiv.org/abs/2510.06139) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F)
- **TQF**: [Mitigating Query Selection Bias in Referring Video Object Segmentation](https://arxiv.org/abs/2509.13722) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **VoCap**: [VoCap: Video Object Captioning and Segmentation from Any Prompt](https://arxiv.org/abs/2508.21809) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/google-deepmind/vocap)
- **TCD-RVOS**: [Temporal-Conditional Referring Video Object Segmentation with Noise-Free Text-to-Video Diffusion Model](https://arxiv.org/abs/2508.13584) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **TGL/MeViS-M**: [Temporal Grounding as a Learning Signal for Referring Video Object Segmentation](https://arxiv.org/abs/2508.11955) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **EventRR**: [EventRR: Event Referential Reasoning for Referring Video Object Segmentation](https://arxiv.org/abs/2508.07171) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/bio-mlhui/EventRR)
- **Planner-Refiner**: [Planner-Refiner: Dynamic Space-Time Refinement for Vision-Language Alignment in Videos](https://arxiv.org/abs/2508.07330) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ReferDINO-Plus**: [ReferDINO-Plus: 2nd Solution for 4th PVUW MeViS Challenge at CVPR 2025](https://arxiv.org/abs/2503.23509) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/iSEE-Laboratory/ReferDINO-Plus)
- **CDRMT**: [Cognitive Disentanglement for Referring Multi-Object Tracking](https://arxiv.org/abs/2503.11496) ![Information Fusion 2025](https://img.shields.io/badge/Information_Fusion_2025-1F3A5F)
- **FlexHook**: [Rethinking Two-Stage Referring-by-Tracking in Referring Multi-Object Tracking: Make it Strong Again](https://arxiv.org/abs/2503.07516) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/buptLwz/FlexHook)
- **FindTrack**: [Find First, Track Next: Decoupling Identification and Propagation in Referring Video Object Segmentation](https://arxiv.org/abs/2503.03492) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **MEX**: [MEX: Memory-efficient Approach to Referring Multi-Object Tracking](https://arxiv.org/abs/2502.13875) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **TA-STVG**: [Knowing Your Target: Target-Aware Transformer Makes Better Spatio-Temporal Video Grounding](https://arxiv.org/abs/2502.11168) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F)
- **CoSPaL**: [Contextual Self-paced Learning for Weakly Supervised Spatio-Temporal Video Grounding](https://arxiv.org/abs/2501.17053) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F)
- **ReferDINO**: [ReferDINO: Referring Video Object Segmentation with Visual Grounding Foundations](https://arxiv.org/abs/2501.14607) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **MPG-SAM 2**: [MPG-SAM 2: Adapting SAM 2 with Mask Priors and Global Context for Referring Video Object Segmentation](https://arxiv.org/abs/2501.13667) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/rongfu-dsb/MPG-SAM2)
- **MTCM**: [Multi-Context Temporal Consistent Modeling for Referring Video Object Segmentation](https://arxiv.org/abs/2501.04939) ![ICASSP 2025](https://img.shields.io/badge/ICASSP_2025-1F3A5F) [[code]](https://github.com/Choi58/MTCM)
- **SSA**: [Semantic and Sequential Alignment for Referring Video Object Segmentation](https://openaccess.thecvf.com/content/CVPR2025/html/Pan_Semantic_and_Sequential_Alignment_for_Referring_Video_Object_Segmentation_CVPR_2025_paper.html) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **Tell Me What to Track**: [Tell Me What to Track: Infusing Robust Language Guidance for Enhanced Referring Multi-Object Tracking](https://arxiv.org/abs/2412.12561) ![ICASSP 2024](https://img.shields.io/badge/ICASSP_2024-1F3A5F)
- **SOLA**: [Referring Video Object Segmentation via Language-aligned Track Selection](https://arxiv.org/abs/2412.01136) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **SAMWISE**: [SAMWISE: Infusing Wisdom in SAM2 for Text-Driven Video Segmentation](https://arxiv.org/abs/2411.17646) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/ClaudiaCuttano/SAMWISE)
- **REM**: [ReferEverything: Towards Segmenting Everything We Can Speak of in Videos](https://arxiv.org/abs/2410.23287) ![ICCV 2024](https://img.shields.io/badge/ICCV_2024-1F3A5F)
- **TenRMOT**: [Temporal-Enhanced Multimodal Transformer for Referring Multi-Object Tracking and Segmentation](https://arxiv.org/abs/2410.13437) ![TCSVT 2024](https://img.shields.io/badge/TCSVT_2024-1F3A5F)
- **ActionVOS**: [ActionVOS: Actions as Prompts for Video Object Segmentation](https://arxiv.org/abs/2407.07402) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/ut-vision/ActionVOS)
- **GroPrompt**: [GroPrompt: Efficient Grounded Prompting and Adaptation for Referring Video Object Segmentation](https://arxiv.org/abs/2406.12834) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **VLP-RVOS**: [Harnessing Vision-Language Pretrained Models with Temporal-Aware Adaptation for Referring Video Object Segmentation](https://arxiv.org/abs/2405.10610) ![TCSVT 2024](https://img.shields.io/badge/TCSVT_2024-1F3A5F)
- **DsHmp**: [Decoupling Static and Hierarchical Motion Perception for Referring Video Segmentation](https://arxiv.org/abs/2404.03645) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/heshuting555/DsHmp)
- **QueryNLT**: [Context-Aware Integration of Language and Visual References for Natural Language Tracking](https://arxiv.org/abs/2403.19975) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **HTR**: [Temporally Consistent Referring Video Object Segmentation with Hybrid Memory](https://arxiv.org/abs/2403.19407) ![TCSVT 2024](https://img.shields.io/badge/TCSVT_2024-1F3A5F) [[code]](https://github.com/bo-miao/HTR)
- **VD-IT**: [Exploring Pre-trained Text-to-Video Diffusion Models for Referring Video Object Segmentation](https://arxiv.org/abs/2403.12042) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/buxiangzhiren/VD-IT)
- **UniVS**: [UniVS: Unified and Universal Video Segmentation with Prompts as Queries](https://arxiv.org/abs/2402.18115) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/MinghanLi/UniVS)
- **CG-STVG**: [Context-Guided Spatio-Temporal Video Grounding](https://arxiv.org/abs/2401.01578) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/HengLan/CGSTVG)
- **LSVOS RVOS 1st**: [1st Place Solution for 5th LSVOS Challenge: Referring Video Object Segmentation](https://arxiv.org/abs/2401.00663) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/RobertLuo1/iccv2023_RVOS_Challenge)
- **Video-GroundingDINO**: [Video-GroundingDINO: Towards Open-Vocabulary Spatio-Temporal Video Grounding](https://arxiv.org/abs/2401.00901) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **ContFormer**: [Video Referring Expression Comprehension via Transformer with Content-conditioned Query](https://arxiv.org/abs/2310.16402) ![ACM MM 2023](https://img.shields.io/badge/ACM_MM_2023-1F3A5F)
- **FTEA**: [Fully Transformer-Equipped Architecture for End-to-End Referring Video Object Segmentation](https://arxiv.org/abs/2309.11933) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **TempCD**: [Temporal Collection and Distribution for Referring Video Object Segmentation](https://arxiv.org/abs/2309.03473) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **CMA**: [Learning Cross-Modal Affinity for Referring Video Object Segmentation Targeting Limited Samples](https://arxiv.org/abs/2309.02041) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/hengliusky/Few_shot_RVOS)
- **EPCFormer**: [Expression Prompt Collaboration Transformer for Universal Referring Video Object Segmentation](https://arxiv.org/abs/2308.04162) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/lab206/EPCFormer)
- **SimRVOS**: [Learning Referring Video Object Segmentation from Weak Annotation](https://arxiv.org/abs/2308.02162) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **SgMg**: [Spectrum-guided Multi-granularity Referring Video Object Segmentation](https://arxiv.org/abs/2307.13537) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/bo-miao/SgMg)
- **OnlineRefer**: [OnlineRefer: A Simple Online Baseline for Referring Video Object Segmentation](https://arxiv.org/abs/2307.09356) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/wudongming97/OnlineRefer)
- **RefSAM**: [RefSAM: Efficiently Adapting Segmenting Anything Model for Referring Video Object Segmentation](https://arxiv.org/abs/2307.00997) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **BIFIT**: [Bidirectional Correlation-Driven Inter-Frame Interaction Transformer for Referring Video Object Segmentation](https://arxiv.org/abs/2307.00536) ![Pattern Recognition 2023](https://img.shields.io/badge/Pattern_Recognition_2023-1F3A5F)
- **LoSh**: [LoSh: Long-Short Text Joint Prediction Network for Referring Video Object Segmentation](https://arxiv.org/abs/2306.08736) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/LinfengYuan1997/Losh)
- **SOC**: [SOC: Semantic-Assisted Object Cluster for Referring Video Object Segmentation](https://arxiv.org/abs/2305.17011) ![NeurIPS 2023](https://img.shields.io/badge/NeurIPS_2023-1F3A5F)
- **MUTR**: [Referred by Multi-Modality: A Unified Temporal Transformer for Video Object Segmentation](https://arxiv.org/abs/2305.16318) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F) [[code]](https://github.com/OpenGVLab/MUTR)
- **R2-VOS**: [Robust Referring Video Object Segmentation with Cyclic Structural Consensus](https://openaccess.thecvf.com/content/ICCV2023/html/Li_Robust_Referring_Video_Object_Segmentation_with_Cyclic_Structural_Consensus_ICCV_2023_paper.html) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **HTML**: [HTML: Hybrid Temporal-scale Multimodal Learning Framework for Referring Video Object Segmentation](https://doi.org/10.1109/iccv51070.2023.01234) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **LGFormer**: [Local-Global Context Aware Transformer for Language-Guided Video Segmentation](https://doi.org/10.1109/tpami.2023.3262578) ![TPAMI 2023](https://img.shields.io/badge/TPAMI_2023-1F3A5F)
- **TubeDETR**: [TubeDETR: Spatio-Temporal Video Grounding with Transformers](https://arxiv.org/abs/2203.16434) ![CVPR 2022](https://img.shields.io/badge/CVPR_2022-1F3A5F)
- **ReferFormer**: [Language as Queries for Referring Video Object Segmentation](https://arxiv.org/abs/2201.00487) ![CVPR 2022](https://img.shields.io/badge/CVPR_2022-1F3A5F)
- **LBDT**: [Language-Bridged Spatial-Temporal Interaction for Referring Video Object Segmentation](https://openaccess.thecvf.com/content/CVPR2022/html/Ding_Language-Bridged_Spatial-Temporal_Interaction_for_Referring_Video_Object_Segmentation_CVPR_2022_paper.html) ![CVPR 2022](https://img.shields.io/badge/CVPR_2022-1F3A5F)
- **MTTR**: [End-to-End Referring Video Object Segmentation with Multimodal Transformers](https://arxiv.org/abs/2111.14821) ![CVPR 2021](https://img.shields.io/badge/CVPR_2021-1F3A5F)
- **Top-down RVOS**: [Rethinking Cross-modal Interaction from a Top-down Perspective for Referring Video Object Segmentation](https://arxiv.org/abs/2106.01061) ![arXiv 2021](https://img.shields.io/badge/arXiv_2021-lightgrey)
- **ClawCraneNet**: [ClawCraneNet: Leveraging Object-level Relation for Text-based Video Segmentation](https://arxiv.org/abs/2103.10702) ![arXiv 2021](https://img.shields.io/badge/arXiv_2021-lightgrey)
- **ACGA**: [Asymmetric Cross-Guided Attention Network for Actor and Action Video Segmentation From Natural Language Query](https://openaccess.thecvf.com/content_ICCV_2019/html/Wang_Asymmetric_Cross-Guided_Attention_Network_for_Actor_and_Action_Video_Segmentation_ICCV_2019_paper.html) ![ICCV 2019](https://img.shields.io/badge/ICCV_2019-1F3A5F)

</details>

<details><summary><b>3D</b> (62)</summary>

- **ClusterSplat**: [ClusterSplat: Semantic Cluster Selection for 3D Visual Grounding in Gaussian Splatting](https://arxiv.org/abs/2610.36462) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **CoRef-GS**: [CoRef-GS: Cooperative Referring Gaussian Splatting for Multi-Agent Scene Understanding](https://arxiv.org/abs/2609.20586) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ruojiruoli17/CoRef-GS.git)
- **GroupForward**: [GroupForward: Building Referable 3D Scenes via Instance-Grouped Feed-Forward Gaussian Splatting](https://arxiv.org/abs/2608.17535) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **QAGaussian**: [Beyond Similarity Matching: Structured Reasoning for Open-Vocabulary Referring Segmentation in 3DGS](https://arxiv.org/abs/2608.16103) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/zqeslwyz/QAGaussian)
- **Seed2GS**: [Seed2GS: Camera-Free, Training-Free Object Extraction from 3D Gaussian Scenes via a Single Reference-View Grounding](https://arxiv.org/abs/2608.11928) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ZeroSplat**: [ZeroSplat: Generalized Referring Segmentation in 3D Gaussian Splatting](https://arxiv.org/abs/2607.18801) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **GaussDet**: [Open-Vocabulary and Referring Segmentation for 3D Gaussians Using 2D Detectors](https://arxiv.org/abs/2606.30638) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TrackRef3D**: [TrackRef3D: Multi-View Consistent Track-then-Label for Open-World Referring Segmentation in 3D Gaussian Splatting](https://arxiv.org/abs/2605.26576) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Part-Aware 3D Affordance**: [Part-Aware Open-Vocabulary 3D Affordance Grounding via Prototypical Semantic and Geometric Alignment](https://arxiv.org/abs/2603.17647) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PC-CrossDiff**: [PC-CrossDiff: Point-Cluster Dual-Level Cross-Modal Differential Attention for Unified 3D Referring and Segmentation](https://arxiv.org/abs/2603.17753) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **HCF-RES**: [Hierarchical Collaborative Fusion for 3D Instance-aware Referring Expression Segmentation](https://arxiv.org/abs/2603.06250) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MVGGT**: [MVGGT: Multimodal Visual Geometry Grounded Transformer for Multiview 3D Referring Expression Segmentation](https://arxiv.org/abs/2601.06874) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **Mono3DVG-EnSD**: [Mono3DVG-EnSD: Enhanced Spatial-aware and Dimension-decoupled Text Encoding for Monocular 3D Visual Grounding](https://arxiv.org/abs/2511.06908) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **CaRF**: [Camera-Aware Cross-View Alignment for Referring 3D Gaussian Splatting Segmentation](https://arxiv.org/abs/2511.03992) ![ICME 2026](https://img.shields.io/badge/ICME_2026-1F3A5F) [[code]](https://github.com/eR3R3/CaRF)
- **3DTE/TGE**: [Dual Enhancement on 3D Vision-Language Perception for Monocular 3D Visual Grounding](https://arxiv.org/abs/2508.19165) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **ReferSplat**: [ReferSplat: Referring Segmentation in 3D Gaussian Splatting](https://arxiv.org/abs/2508.08252) ![ICML 2025](https://img.shields.io/badge/ICML_2025-1F3A5F) [[code]](https://github.com/heshuting555/ReferSplat)
- **TriCLIP-3D**: [TriCLIP-3D: A Unified Parameter-Efficient Framework for Tri-Modal 3D Visual Grounding based on CLIP](https://arxiv.org/abs/2507.14904) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **ViewSRD**: [ViewSRD: 3D Visual Grounding via Structured Multi-View Decomposition](https://arxiv.org/abs/2507.11261) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/visualjason/ViewSRD)
- **Audio-3DVG**: [Audio-3DVG: Unified Audio -- Point Cloud Fusion for 3D Visual Grounding](https://arxiv.org/abs/2507.00669) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **UniSpace-3D**: [Unified Representation Space for 3D Visual Grounding](https://arxiv.org/abs/2506.14238) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **SpeechRefer**: [I Speak and You Find: Robust 3D Visual Grounding with Noisy and Ambiguous Speech Inputs](https://arxiv.org/abs/2506.14495) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DEGround**: [DEGround: An Effective Baseline for Ego-centric 3D Visual Grounding with a Homogeneous Framework](https://arxiv.org/abs/2506.05199) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **DenseGrounding**: [DenseGrounding: Improving Dense Language-Vision Semantics for Ego-Centric 3D Visual Grounding](https://arxiv.org/abs/2505.04965) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F)
- **LSVG**: [LSVG: Language-Guided Scene Graphs with 2D-Assisted Multi-Modal Encoding for 3D Visual Grounding](https://arxiv.org/abs/2505.04058) ![Pattern Recognition 2025](https://img.shields.io/badge/Pattern_Recognition_2025-1F3A5F)
- **3DWG**: [3DWG: 3D Weakly Supervised Visual Grounding via Category and Instance-Level Alignment](https://arxiv.org/abs/2505.01809) ![ICRA 2025](https://img.shields.io/badge/ICRA_2025-1F3A5F)
- **3DResT**: [3DResT: A Strong Baseline for Semi-Supervised 3D Referring Expression Segmentation](https://arxiv.org/abs/2504.12599) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F)
- **DSM**: [DSM: Constructing a Diverse Semantic Map for 3D Visual Grounding](https://arxiv.org/abs/2504.08307) ![ICRA 2025](https://img.shields.io/badge/ICRA_2025-1F3A5F)
- **TPCNet**: [Talk2PC: Enhancing 3D Visual Grounding through LiDAR and Radar Point Clouds Fusion for Autonomous Driving](https://arxiv.org/abs/2503.08336) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/GuanRunwei/TPCNet)
- **ProxyTransformation**: [ProxyTransformation: Preshaping Point Cloud Manifold With Proxy Attention For 3D Visual Grounding](https://arxiv.org/abs/2502.19247) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **TSP3D**: [TSP3D: Text-guided Sparse Voxel Pruning for Efficient 3D Visual Grounding](https://arxiv.org/abs/2502.10392) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/GWxuan/TSP3D)
- **AugRefer**: [AugRefer: Advancing 3D Visual Grounding via Cross-Modal Augmentation and Spatial Relation-based Referring](https://arxiv.org/abs/2501.09428) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **IPDN**: [IPDN: Image-enhanced Prompt Decoding Network for 3D Referring Expression Segmentation](https://arxiv.org/abs/2501.04995) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **RG-SAN**: [RG-SAN: Rule-Guided Spatial Awareness Network for End-to-End 3D Referring Expression Segmentation](https://arxiv.org/abs/2412.02402) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/sosppxo/RG-SAN)
- **LidaRefer**: [LidaRefer: Context-aware Outdoor 3D Visual Grounding for Autonomous Driving](https://arxiv.org/abs/2411.04351) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **AsphaltNet**: [Fine-Grained Spatial and Verbal Losses for 3D Visual Grounding](https://arxiv.org/abs/2411.03405) ![WACV 2024](https://img.shields.io/badge/WACV_2024-1F3A5F)
- **D-LISA**: [Multi-Object 3D Grounding with Dynamic Modules and Language-Informed Spatial Attention](https://arxiv.org/abs/2410.22306) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **Joint TD-BU 3DVG**: [Joint Top-Down and Bottom-Up Frameworks for 3D Visual Grounding](https://arxiv.org/abs/2410.15615) ![Pattern Recognition 2024](https://img.shields.io/badge/Pattern_Recognition_2024-1F3A5F)
- **LESS**: [LESS: Label-Efficient and Single-Stage Referring 3D Segmentation](https://arxiv.org/abs/2410.13294) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/mellody11/LESS)
- **Ego-SAG**: [Grounding 3D Scene Affordance From Egocentric Interactions](https://arxiv.org/abs/2409.19650) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **3D-GRES/MDIN**: [3D-GRES: Generalized 3D Referring Expression Segmentation](https://arxiv.org/abs/2407.20664) ![ACM MM 2024](https://img.shields.io/badge/ACM_MM_2024-1F3A5F) [[code]](https://github.com/sosppxo/MDIN)
- **RefMask3D**: [RefMask3D: Language-Guided Transformer for 3D Referring Segmentation](https://arxiv.org/abs/2407.18244) ![ACM MM 2024](https://img.shields.io/badge/ACM_MM_2024-1F3A5F) [[code]](https://github.com/heshuting555/RefMask3D)
- **PD-APE**: [PD-APE: A Parallel Decoding Framework with Adaptive Position Encoding for 3D Visual Grounding](https://arxiv.org/abs/2407.14491) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **MCLN**: [Multi-branch Collaborative Learning Network for 3D Visual Grounding](https://arxiv.org/abs/2407.05363) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **UniSeg3D**: [A Unified Framework for 3D Scene Understanding](https://arxiv.org/abs/2407.03263) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/dk-liang/UniSeg3D)
- **DASANet**: [Dual Attribute-Spatial Relation Alignment for 3D Visual Grounding](https://arxiv.org/abs/2406.08907) ![ICME 2024](https://img.shields.io/badge/ICME_2024-1F3A5F)
- **LARC**: [Naturally Supervised 3D Visual Grounding with Language-Regularized Concept Learners](https://arxiv.org/abs/2404.19696) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **IFRP-T2P**: [Instance-free Text to Point Cloud Localization with Relative Position Awareness](https://arxiv.org/abs/2404.17845) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **Vigor**: [Data-Efficient 3D Visual Grounding via Order-Aware Referring](https://arxiv.org/abs/2403.16539) ![WACV 2024](https://img.shields.io/badge/WACV_2024-1F3A5F) [[code]](https://github.com/tony10101105/Vigor)
- **SeCG**: [SeCG: Semantic-Enhanced 3D Visual Grounding via Cross-modal Graph Attention](https://arxiv.org/abs/2403.08182) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **MiKASA**: [MiKASA: Multi-Key-Anchor & Scene-Aware Transformer for 3D Visual Grounding](https://arxiv.org/abs/2403.03077) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **3D-VLA**: [Weakly-Supervised 3D Visual Grounding based on Visual Language Alignment](https://arxiv.org/abs/2312.09625) ![TMM 2023](https://img.shields.io/badge/TMM_2023-1F3A5F)
- **Mono3DVG**: [Mono3DVG: 3D Visual Grounding in Monocular Images](https://arxiv.org/abs/2312.08022) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F) [[code]](https://github.com/ZhanYang-nwpu/Mono3DVG)
- **Uni3DL**: [Uni3DL: Unified Model for 3D and Language Understanding](https://arxiv.org/abs/2312.03026) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **CoT3DRef**: [CoT3DRef: Chain-of-Thoughts Data-Efficient 3D Visual Grounding](https://arxiv.org/abs/2310.06214) ![ICLR 2023](https://img.shields.io/badge/ICLR_2023-1F3A5F)
- **OVSG**: [Context-Aware Entity Grounding with Open-Vocabulary 3D Scene Graphs](https://arxiv.org/abs/2309.15940) ![CoRL 2023](https://img.shields.io/badge/CoRL_2023-1F3A5F) [[code]](https://github.com/changhaonan/OVSG)
- **ConcreteNet**: [Four Ways to Improve Verbo-visual Fusion for Dense 3D Visual Grounding](https://arxiv.org/abs/2309.04561) ![ECCV 2023](https://img.shields.io/badge/ECCV_2023-1F3A5F)
- **3DOGSFormer**: [Dense Object Grounding in 3D Scenes](https://arxiv.org/abs/2309.02224) ![ACM MM 2023](https://img.shields.io/badge/ACM_MM_2023-1F3A5F)
- **3D-STMN**: [3D-STMN: Dependency-Driven Superpoint-Text Matching Network for End-to-End 3D Referring Expression Segmentation](https://arxiv.org/abs/2308.16632) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F) [[code]](https://github.com/sosppxo/3D-STMN)
- **3DRefTR**: [A Unified Framework for 3D Point Cloud Visual Grounding](https://arxiv.org/abs/2308.11887) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **3DRP-Net**: [3DRP-Net: 3D Relative Position-aware Network for 3D Visual Grounding](https://arxiv.org/abs/2307.13363) ![EMNLP 2023](https://img.shields.io/badge/EMNLP_2023-1F3A5F)
- **Weakly-Sup 3DVG**: [Distilling Coarse-to-Fine Semantic Matching Knowledge for Weakly Supervised 3D Visual Grounding](https://arxiv.org/abs/2307.09267) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **ViewRefer**: [ViewRefer: Grasp the Multi-view Knowledge for 3D Visual Grounding with GPT and Prototype Guidance](https://arxiv.org/abs/2303.16894) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/Ivan-Tang-3D/ViewRefer3D)

</details>

<details><summary><b>Audio–Visual</b> (49)</summary>

- **AV-Proxies**: [Bootstrap Your Own AV-Proxies: Adaptive Contrastive and Prototype Learning for Audio-Visual Segmentation](https://arxiv.org/abs/2611.09191) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **BiSID-AVS**: [Which One Is Sounding? Binaural Sounding Instance Disambiguation for Audio-Visual Segmentation](https://arxiv.org/abs/2611.06074) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SlotAVS**: [SlotAVS: Object-Centric Audio-Visual Segmentation via Bi-Modal Slot Attention](https://arxiv.org/abs/2610.15764) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SAIL**: [Shift-Aware Identity-Guided Latent Refinement for Referring Audio--Visual Segmentation](https://arxiv.org/abs/2610.12783) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **DGCM-AVS**: [Audio-Visual Segmentation via Depth-Guided Collaborative Modeling](https://arxiv.org/abs/2608.16285) ![TMM 2026](https://img.shields.io/badge/TMM_2026-1F3A5F)
- **PRIMED**: [PRIMED: Adaptive Modality Suppression for Referring Audio-Visual Segmentation via Biased Competition](https://arxiv.org/abs/2605.07154) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **SOUPLE**: [SOUPLE: Enhancing Audio-Visual Localization and Segmentation with Learnable Prompt Contexts](https://arxiv.org/abs/2603.22732) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **SDAVS**: [Selective Noise Suppression and Discriminative Mutual Interaction for Robust Audio-Visual Segmentation](https://arxiv.org/abs/2603.14203) ![TMM 2026](https://img.shields.io/badge/TMM_2026-1F3A5F) [[code]](https://github.com/happylife-pk/SDAVS)
- **CS3**: [Segmenting Collision Sound Sources in Egocentric Videos](https://arxiv.org/abs/2511.13863) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **CMR**: [Taming Modality Entanglement in Continual Audio-Visual Segmentation](https://arxiv.org/abs/2510.17234) ![TMLR 2026](https://img.shields.io/badge/TMLR_2026-1F3A5F) [[code]](https://github.com/cqu-student/CAVS-CMR)
- **CCFormer**: [Complementary and Contrastive Learning for Audio-Visual Segmentation](https://arxiv.org/abs/2510.10051) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F) [[code]](https://github.com/SitongGong/CCFormer)
- **FAVS**: [Frequency-Domain Decomposition and Recomposition for Robust Audio-Visual Segmentation](https://arxiv.org/abs/2509.18912) ![TIP 2025](https://img.shields.io/badge/TIP_2025-1F3A5F) [[code]](https://github.com/happylife-pk/FAVS)
- **ICF**: [Implicit Counterfactual Learning for Audio-Visual Segmentation](https://arxiv.org/abs/2507.20740) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **VCT**: [Revisiting Audio-Visual Segmentation with Vision-Centric Transformer](https://arxiv.org/abs/2506.23623) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/spyflying/VCT_AVS)
- **SAM2-LOVE**: [SAM2-LOVE: Segment Anything Model 2 in Language-aided Audio-Visual Scenes](https://arxiv.org/abs/2506.01558) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **DDESeg**: [Dynamic Derivation and Elimination: Audio Visual Segmentation with Enhanced Audio Semantics](https://arxiv.org/abs/2503.12840) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **AVSAC**: [Robust Audio-Visual Segmentation via Audio-Guided Visual Convergent Alignment](https://arxiv.org/abs/2503.12847) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **AV2T-SAM**: [Audio Visual Segmentation Through Text Embeddings](https://arxiv.org/abs/2502.16359) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/bok-bok/AV2T-SAM)
- **AVS-Mamba**: [AVS-Mamba: Exploring Temporal and Multi-modal Mamba for Audio-Visual Segmentation](https://arxiv.org/abs/2501.07810) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F)
- **Hybrid Propagator**: [Collaborative Hybrid Propagator for Temporal Misalignment in Audio-Visual Segmentation](https://arxiv.org/abs/2412.08161) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **AVESFormer**: [AVESFormer: Efficient Transformer Design for Real-Time Audio-Visual Segmentation](https://arxiv.org/abs/2408.01708) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/MarkXCloud/AVESFormer.git)
- **OV-AVSS**: [Open-Vocabulary Audio-Visual Semantic Segmentation](https://arxiv.org/abs/2407.21721) ![ACM MM 2024](https://img.shields.io/badge/ACM_MM_2024-1F3A5F) [[code]](https://github.com/ruohaoguo/ovavss)
- **AVS debiasing**: [Unveiling and Mitigating Bias in Audio Visual Segmentation](https://arxiv.org/abs/2407.16638) ![ACM MM 2024](https://img.shields.io/badge/ACM_MM_2024-1F3A5F)
- **Stepping Stones**: [Stepping Stones: A Progressive Training Strategy for Audio-Visual Semantic Segmentation](https://arxiv.org/abs/2407.11820) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **Text-guided AVS**: [Can Textual Semantics Mitigate Sounding Object Segmentation Preference?](https://arxiv.org/abs/2407.10947) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/GeWu-Lab/Sounding-Object-Segmentation-Preference)
- **CPM**: [CPM: Class-conditional Prompting Machine for Audio-visual Segmentation](https://arxiv.org/abs/2407.05358) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **SAVE**: [SAVE: Segment Audio-Visual Easy way using Segment Anything Model](https://arxiv.org/abs/2407.02004) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **SAM AVS temporal**: [Extending Segment Anything Model into Auditory and Temporal Dimensions for Audio-Visual Segmentation](https://arxiv.org/abs/2406.06163) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **PMCANet**: [Progressive Confident Masking Attention Network for Audio-Visual Segmentation](https://arxiv.org/abs/2406.02345) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/PrettyPlate/PCMANet)
- **MoCA**: [Unsupervised Audio-Visual Segmentation with Modality Alignment](https://arxiv.org/abs/2403.14203) ![AAAI 2024](https://img.shields.io/badge/AAAI_2024-1F3A5F)
- **UFE**: [Audio-Visual Segmentation via Unlabeled Frame Exploitation](https://arxiv.org/abs/2403.11074) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **EchoTrack**: [EchoTrack: Auditory Referring Multi-Object Tracking for Autonomous Driving](https://arxiv.org/abs/2402.18302) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/lab206/EchoTrack)
- **AVSAC-Boot**: [Bootstrapping Audio-Visual Segmentation by Strengthening Audio Cues](https://arxiv.org/abs/2402.02327) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **COMBO**: [Cooperation Does Matter: Exploring Multi-Order Bilateral Relations for Audio-Visual Segmentation](https://arxiv.org/abs/2312.06462) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **WS-AVS**: [Weakly-Supervised Audio-Visual Segmentation](https://arxiv.org/abs/2311.15080) ![NeurIPS 2023](https://img.shields.io/badge/NeurIPS_2023-1F3A5F)
- **ECMVAE**: [Multimodal Variational Auto-encoder based Audio-Visual Segmentation](https://arxiv.org/abs/2310.08303) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/OpenNLPLab/MMVAE-AVS)
- **C3N**: [Cross-modal Cognitive Consensus guided Audio-Visual Segmentation](https://arxiv.org/abs/2310.06259) ![TMM 2023](https://img.shields.io/badge/TMM_2023-1F3A5F) [[code]](https://github.com/ZhaofengSHI/AVS-C3N)
- **AQFormer**: [Discovering Sounding Objects by Audio Queries for Audio Visual Segmentation](https://arxiv.org/abs/2309.09501) ![IJCAI 2023](https://img.shields.io/badge/IJCAI_2023-1F3A5F)
- **CMSF**: [Leveraging Foundation models for Unsupervised Audio-Visual Segmentation](https://arxiv.org/abs/2309.06728) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **BAVS**: [BAVS: Bootstrapping Audio-Visual Segmentation by Integrating Foundation Knowledge](https://arxiv.org/abs/2308.10175) ![TMM 2023](https://img.shields.io/badge/TMM_2023-1F3A5F)
- **Bidirectional Generation AVS**: [Improving Audio-Visual Segmentation with Bidirectional Generation](https://arxiv.org/abs/2308.08288) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F) [[code]](https://github.com/OpenNLPLab/AVS-bidirectional)
- **CCLD-AVS**: [Contrastive Conditional Latent Diffusion for Audio-visual Segmentation](https://arxiv.org/abs/2307.16579) ![TIP 2023](https://img.shields.io/badge/TIP_2023-1F3A5F) [[code]](https://github.com/OpenNLPLab/DiffusionAVS)
- **Cross-Modal Mutual Semantics AVS**: [Audio-Visual Segmentation by Exploring Cross-Modal Mutual Semantics](https://arxiv.org/abs/2307.16620) ![ACM MM 2023](https://img.shields.io/badge/ACM_MM_2023-1F3A5F)
- **AuTR**: [Audio-aware Query-enhanced Transformer for Audio-Visual Segmentation](https://arxiv.org/abs/2307.13236) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **AVSegFormer**: [AVSegFormer: Audio-Visual Segmentation with Transformer](https://arxiv.org/abs/2307.01146) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F) [[code]](https://github.com/vvvb-github/AVSegFormer)
- **SAMA-AVS**: [Annotation-free Audio-Visual Segmentation](https://arxiv.org/abs/2305.11019) ![WACV 2023](https://img.shields.io/badge/WACV_2023-1F3A5F)
- **TransAVS**: [Transavs: End-To-End Audio-Visual Segmentation With Transformer](https://arxiv.org/abs/2305.07223) ![ICASSP 2023](https://img.shields.io/badge/ICASSP_2023-1F3A5F)
- **AV-SAM**: [AV-SAM: Segment Anything Model Meets Audio-Visual Localization and Segmentation](https://arxiv.org/abs/2305.01836) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **CAVP**: [Unraveling Instance Associations: A Closer Look for Audio-Visual Segmentation](https://arxiv.org/abs/2304.02970) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/cyh-0/CAVP)

</details>

<details><summary><b>GUI</b> (2)</summary>

- **Urdu GUI Ranker**: [Rank, Don't Regress: A 279M Text Ranker Beats 2B and 7B VLMs on Referential Urdu GUI Grounding](https://arxiv.org/abs/2611.20145) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Layout-Aware GUI Grounding**: [Hallucination-Free GUI Grounding via Regression-Free Layout-Aware Matching](https://arxiv.org/abs/2608.09654) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)

</details>

<details><summary><b>Remote Sensing</b> (34)</summary>

- **DroneSegEdit**: [DroneSegEdit: Adapting Pretrained Generative Editors for UAV Segmentation with Language-Grounded Verification](https://arxiv.org/abs/2611.13890) ![WACV 2027](https://img.shields.io/badge/WACV_2027-1F3A5F)
- **GAV**: [Grounding Across Views: Cross-View Referring Reasoning for Visual Grounding](https://arxiv.org/abs/2611.01074) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CSSAM**: [Cross-Scale Sparse Attention for Referring Segmentation in Remote Sensing](https://arxiv.org/abs/2610.33551) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DRA-SAM**: [DRA-SAM: Disagreement-Driven Referential Active SAM for Low-Altitude Drone Referring Segmentation](https://arxiv.org/abs/2610.33057) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/phy709/DRA-SAM)
- **SemEcho**: [From Sound to Sense: An Anatomy of Semantic Supervision for Speech-Driven Visual Grounding in Remote Sensing Imagery](https://arxiv.org/abs/2610.16364) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **APD**: [Knowing Whether, Not Just Where: Anchor-Probing Distillation for Open-Set Remote Sensing Visual Grounding](https://arxiv.org/abs/2610.13535) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DiCoR**: [DiCoR: Decoupled Referent Disambiguation and Contour Recalibration for Efficient Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2608.12980) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/zyGao1126/DiCoR)
- **CROSS**: [CROSS: Cascaded Distillation and Dual-Constraint Grounding for Remote Sensing Referring Segmentation](https://arxiv.org/abs/2608.03147) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **S4ECA**: [Semantic-Driven Scale and Spatial Selection for Efficient Cross-Modal Alignment in Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2606.30244) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SGR/CGR**: [Improving Visual Grounding in Remote Sensing via Cluster-Guided Refinement and Model Ensemble Voting](https://arxiv.org/abs/2606.00556) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **ICIPNet**: [Image-Conditioned Instance Prompt Network for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2605.24532) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ProVG**: [ProVG: Progressive Visual Grounding via Language Decoupling for Remote Sensing Imagery](https://arxiv.org/abs/2604.01893) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **OTA-Det**: [Open-Text Aerial Detection: A Unified Framework For Aerial Visual Grounding And Detection](https://arxiv.org/abs/2602.07827) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CroBIM-U**: [CroBIM-U: Uncertainty-Driven Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2601.03490) ![TGRS 2026](https://img.shields.io/badge/TGRS_2026-1F3A5F)
- **Referring Change Detection**: [Referring Change Detection in Remote Sensing Imagery](https://arxiv.org/abs/2512.11719) ![WACV 2025](https://img.shields.io/badge/WACV_2025-1F3A5F)
- **LRB-WREL**: [Understanding What Is Not Said:Referring Remote Sensing Image Segmentation with Scarce Expressions](https://arxiv.org/abs/2510.22760) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DGL-RSIS**: [DGL-RSIS: Decoupling Global Spatial Context and Local Class Semantics for Training-Free Remote Sensing Image Segmentation](https://arxiv.org/abs/2509.00598) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **CSINet**: [Referring Remote Sensing Image Segmentation with Cross-view Semantics Interaction Network](https://arxiv.org/abs/2508.01331) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RSRefSeg 2**: [RSRefSeg 2: Decoupling Referring Remote Sensing Image Segmentation with Foundation Models](https://arxiv.org/abs/2507.06231) ![TGRS 2025](https://img.shields.io/badge/TGRS_2025-1F3A5F) [[code]](https://github.com/KyanChen/RSRefSeg2)
- **DiffRIS**: [DiffRIS: Enhancing Referring Remote Sensing Image Segmentation with Pre-trained Text-to-Image Diffusion Models](https://arxiv.org/abs/2506.18946) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **PSLG-SAM**: [Semantic Localization Guiding Segment Anything Model For Reference Remote Sensing Image Segmentation](https://arxiv.org/abs/2506.10503) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RemoteSAM**: [RemoteSAM: Towards Segment Anything for Earth Observation](https://arxiv.org/abs/2505.18022) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F) [[code]](https://github.com/1e12Leon/RemoteSAM)
- **MB-ORES**: [MB-ORES: A Multi-Branch Object Reasoner for Visual Grounding in Remote Sensing](https://arxiv.org/abs/2503.24219) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/rd20karim/MB-ORES)
- **CADFormer**: [CADFormer: Fine-Grained Cross-modal Alignment and Decoding Transformer for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2503.23456) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **MAFN**: [Multimodal-Aware Fusion Network for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2503.11183) ![TGRS 2025](https://img.shields.io/badge/TGRS_2025-1F3A5F) [[code]](https://github.com/Roaxy/MAFN)
- **RS2-SAM2**: [RS2-SAM2: Customized SAM2 for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2503.07266) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **AeroReformer**: [AeroReformer: Aerial Referring Transformer for UAV-based Referring Image Segmentation](https://arxiv.org/abs/2502.16680) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/lironui/AeroReformer)
- **BTDNet**: [Referring Remote Sensing Image Segmentation via Bidirectional Alignment Guided Joint Prediction](https://arxiv.org/abs/2502.08486) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RSRefSeg**: [RSRefSeg: Referring Remote Sensing Image Segmentation with Foundation Models](https://arxiv.org/abs/2501.06809) ![TGRS 2025](https://img.shields.io/badge/TGRS_2025-1F3A5F) [[code]](https://github.com/KyanChen/RSRefSeg)
- **SBANet**: [Scale-wise Bidirectional Alignment Network for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2501.00851) ![ISPRS 2025](https://img.shields.io/badge/ISPRS_2025-1F3A5F)
- **CroBIM**: [Cross-Modal Bidirectional Interaction Model for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2410.08613) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/HIT-SIRS/CroBIM)
- **FIANet**: [Exploring Fine-Grained Image-Text Alignment for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2409.13637) ![TGRS 2024](https://img.shields.io/badge/TGRS_2024-1F3A5F) [[code]](https://github.com/Shaosifan/FIANet)
- **RMSIN**: [Rotated Multi-Scale Interaction Network for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2312.12470) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/Lsan2401/RMSIN)
- **RRSIS / RefSegRS**: [RRSIS: Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2306.08625) ![TGRS 2023](https://img.shields.io/badge/TGRS_2023-1F3A5F)

</details>

<details><summary><b>Medical</b> (17)</summary>

- **ReGround-Surg**: [ReGround-Surg: Reliability-Guided Anchor Grounding for Referring Surgical Video Segmentation](https://arxiv.org/abs/2608.24671) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/JiaxinWen1/ReGround-Surg)
- **Weak-language CT seg**: [Open-Ended CT Volume Segmentation with Weak Supervision from Language](https://arxiv.org/abs/2607.25860) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Decouple and Reason**: [Decouple and Reason: Anatomically Guided Two-Stage Voxel-Level Grounding of Free-Text Findings in 3D Chest CT](https://arxiv.org/abs/2607.12602) ![MICCAI 2026](https://img.shields.io/badge/MICCAI_2026-1F3A5F) [[code]](https://github.com/khuhm/DAGG)
- **Semi-MedRef**: [Semi-MedRef: Semi-Supervised Medical Referring Image Segmentation with Cross-Modal Alignment](https://arxiv.org/abs/2605.15720) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **KnowMVG**: [Enhancing Medical Visual Grounding via Knowledge-guided Spatial Prompts](https://arxiv.org/abs/2604.01915) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Prompt Group-Aware Training**: [Prompt Group-Aware Training for Robust Text-Guided Nuclei Segmentation](https://arxiv.org/abs/2603.06384) ![MICCAI 2026](https://img.shields.io/badge/MICCAI_2026-1F3A5F)
- **SSA (Med)**: [Spatial-aware Symmetric Alignment for Text-guided Medical Image Segmentation](https://arxiv.org/abs/2512.22981) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **MedGrounder**: [Generalised Medical Phrase Grounding](https://arxiv.org/abs/2512.01085) ![TMI 2025](https://img.shields.io/badge/TMI_2025-1F3A5F)
- **MedSAM3**: [MedSAM3: Delving into Segment Anything with Medical Concepts](https://arxiv.org/abs/2511.19046) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Joey-S-Liu/MedSAM3)
- **EarlyFusion MedSeg**: [A Text-Image Fusion Method with Data Augmentation Capabilities for Referring Medical Image Segmentation](https://arxiv.org/abs/2510.12482) ![ICASSP 2025](https://img.shields.io/badge/ICASSP_2025-1F3A5F) [[code]](https://github.com/11yxk/MedSeg_EarlyFusion)
- **Phrase-grounded FC**: [Phrase-grounded Fact-checking for Automatically Generated Chest X-ray Reports](https://arxiv.org/abs/2509.21356) ![MICCAI 2025](https://img.shields.io/badge/MICCAI_2025-1F3A5F)
- **ReSurgSAM2**: [ReSurgSAM2: Referring Segment Anything in Surgical Video via Credible Long-term Tracking](https://arxiv.org/abs/2505.08581) ![MICCAI 2025](https://img.shields.io/badge/MICCAI_2025-1F3A5F) [[code]](https://github.com/jinlab-imvr/ReSurgSAM2)
- **CausalCLIPSeg**: [CausalCLIPSeg: Unlocking CLIP's Potential in Referring Medical Image Segmentation with Causal Intervention](https://arxiv.org/abs/2503.15949) ![MICCAI 2025](https://img.shields.io/badge/MICCAI_2025-1F3A5F) [[code]](https://github.com/WUTCM-Lab/CausalCLIPSeg)
- **AGP**: [Anatomical grounding pre-training for medical phrase grounding](https://arxiv.org/abs/2502.16585) ![TMI 2025](https://img.shields.io/badge/TMI_2025-1F3A5F)
- **TPP**: [Text-Promptable Propagation for Referring Medical Image Sequence Segmentation](https://arxiv.org/abs/2502.11093) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **RefSAM3D**: [RefSAM3D: Adapting SAM with Cross-modal Reference for 3D Medical Image Segmentation](https://arxiv.org/abs/2412.05605) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **MedRPG**: [Medical Phrase Grounding with Region-Phrase Context Contrastive Alignment](https://arxiv.org/abs/2303.07618) ![MICCAI 2023](https://img.shields.io/badge/MICCAI_2023-1F3A5F)

</details>

<details><summary><b>Embodied</b> (22)</summary>

- **GVT3D**: [GVT3D: Gesture-Vision-Text Token Enrichment for 3D Embodied Reference Understanding](https://arxiv.org/abs/2611.04422) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SLR**: [Spatial Latent Reasoning for Embodied Reference Understanding](https://arxiv.org/abs/2610.09418) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ViSMoE**: [ViSMoE: Visual-Aware Sparse Mixture-of-Experts for Embodied Referring Expression Grounding](https://arxiv.org/abs/2608.21878) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Depth-aware ERU**: [A Multimodal Depth-Aware Method For Embodied Reference Understanding](https://arxiv.org/abs/2510.08278) ![ICASSP 2025](https://img.shields.io/badge/ICASSP_2025-1F3A5F)
- **CAPE**: [CAPE: A CLIP-Aware Pointing Ensemble of Complementary Heatmap Cues for Embodied Reference Understanding](https://arxiv.org/abs/2507.21888) ![WACV 2025](https://img.shields.io/badge/WACV_2025-1F3A5F)
- **MTU3D**: [Move to Understand a 3D Scene: Bridging Visual Grounding and Exploration for Efficient and Versatile Embodied Navigation](https://arxiv.org/abs/2507.04047) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **Ges3ViG**: [Ges3ViG: Incorporating Pointing Gestures into Language-Based 3D Visual Grounding for Embodied Reference Understanding](https://arxiv.org/abs/2504.09623) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/AtharvMane/Ges3ViG)
- **OS-AGDO**: [One-Shot Affordance Grounding of Deformable Objects in Egocentric Organizing Scenes](https://arxiv.org/abs/2503.01092) ![IROS 2025](https://img.shields.io/badge/IROS_2025-1F3A5F) [[code]](https://github.com/Dikay1/OS-AGDO)
- **AD-DINO**: [AD-DINO: Attention-Dynamic DINO for Distance-Aware Embodied Reference Understanding](https://arxiv.org/abs/2411.08451) ![TCSVT 2024](https://img.shields.io/badge/TCSVT_2024-1F3A5F)
- **ETOG/ETRG**: [A Parameter-Efficient Tuning Framework for Language-guided Object Grounding and Robot Grasping](https://arxiv.org/abs/2409.19457) ![ICRA 2024](https://img.shields.io/badge/ICRA_2024-1F3A5F)
- **CLIPU2Net**: [Robot Manipulation in Salient Vision through Referring Image Segmentation and Geometric Constraints](https://arxiv.org/abs/2409.11518) ![ICRA 2024](https://img.shields.io/badge/ICRA_2024-1F3A5F)
- **HiFi-CS**: [HiFi-CS: Towards Open Vocabulary Visual Grounding For Robotic Grasping Using Vision-Language Models](https://arxiv.org/abs/2409.10419) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/vineet2104/hifics)
- **TiO**: [Towards Unified Interactive Visual Grounding in The Wild](https://arxiv.org/abs/2401.16699) ![ICRA 2024](https://img.shields.io/badge/ICRA_2024-1F3A5F) [[code]](https://github.com/jxu124/TiO)
- **CROG**: [Language-guided Robot Grasping: CLIP-based Referring Grasp Synthesis in Clutter](https://arxiv.org/abs/2311.05779) ![CoRL 2023](https://img.shields.io/badge/CoRL_2023-1F3A5F) [[code]](https://github.com/gtziafas/OCID-VLG)
- **CLIPUNetr**: [CLIPUNetr: Assisting Human-robot Interface for Uncalibrated Visual Servoing Control with CLIP-driven Referring Expression Segmentation](https://arxiv.org/abs/2309.09183) ![ICRA 2023](https://img.shields.io/badge/ICRA_2023-1F3A5F)
- **REP**: [Spatial and Visual Perspective-Taking via View Rotation and Relation Reasoning for Embodied Reference Understanding](https://arxiv.org/abs/2309.01073) ![ECCV 2023](https://img.shields.io/badge/ECCV_2023-1F3A5F) [[code]](http://github.com/ChengShiest/REP-ERU)
- **MDSM**: [Multimodal Diffusion Segmentation Model for Object Segmentation from Manipulation Instructions](https://arxiv.org/abs/2307.08597) ![IROS 2023](https://img.shields.io/badge/IROS_2023-1F3A5F)
- **Switching Head-Tail Funnel UNITER**: [Switching Head-Tail Funnel UNITER for Dual Referring Expression Comprehension with Fetch-and-Carry Tasks](https://arxiv.org/abs/2307.07166) ![IROS 2023](https://img.shields.io/badge/IROS_2023-1F3A5F)
- **Neuro-symbolic REC**: [A neuro-symbolic approach for multimodal reference expression comprehension](https://arxiv.org/abs/2306.10717) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **INVIGORATE**: [INVIGORATE: Interactive Visual Grounding and Grasping in Clutter](https://arxiv.org/abs/2108.11092) ![RSS 2021](https://img.shields.io/badge/RSS_2021-1F3A5F)
- **INGRESS**: [Interactive Visual Grounding of Referring Expressions for Human-Robot Interaction](https://arxiv.org/abs/1806.03831) ![RSS 2018](https://img.shields.io/badge/RSS_2018-1F3A5F)
- **Spatio-semantic REC robot**: [Grounding Spatio-Semantic Referring Expressions for Human-Robot Interaction](https://arxiv.org/abs/1707.05720) ![arXiv 2017](https://img.shields.io/badge/arXiv_2017-lightgrey)

</details>

<details><summary><b>General</b> (5)</summary>

- **UniRef++**: [UniRef++: Segment Every Reference Object in Spatial and Temporal Spaces](https://arxiv.org/abs/2312.15715) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/FoundationVision/UniRef)
- **GLEE**: [General Object Foundation Model for Images and Videos at Scale](https://arxiv.org/abs/2312.09158) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **CPG**: [Catalog Phrase Grounding (CPG): Grounding of Product Textual Attributes in Product Images for e-commerce Vision-Language Applications](https://arxiv.org/abs/2308.16354) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **SEEM**: [Segment Everything Everywhere All at Once](https://arxiv.org/abs/2304.06718) ![NeurIPS 2023](https://img.shields.io/badge/NeurIPS_2023-1F3A5F)
- **UNINEXT**: [Universal Instance Perception as Object Discovery and Retrieval](https://arxiv.org/abs/2303.06674) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/MasterBin-IIAU/UNINEXT)

</details>

### 🔗 Output Interfaces (Link)

#### A · Emit: Geometry as Tokens
*Coordinates, points, polygons or mask codebook tokens written by the language model.*

<details open><summary><b>Image</b> (32)</summary>

- **SemGeo**: [Semantic-Guided Geometric Decoding for Token-Efficient Visual Grounding](https://arxiv.org/abs/2611.22577) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MAST**: [MAST: Medoid-Anchored Subspace Steering for Visual Grounding in Multimodal LLMs](https://arxiv.org/abs/2611.15168) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **LLMSeg**: [LLMSeg: Training-Free Text-Prompted Image Segmentation with B-Splines](https://arxiv.org/abs/2610.29409) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ContourVLA**: [ContourVLA: A Closed-Loop Perception-Action Contour Policy for Generalized Referring Expression Segmentation](https://arxiv.org/abs/2610.12107) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Hi-Token**: [Hi-Token: Hierarchical Coordinate Tokenization for Generative Visual Grounding](https://arxiv.org/abs/2608.03471) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **STAMP/STAMPlus**: [Better, Stronger, Faster, and Broader: Structured All-Mask Prediction for MLLM-Based Segmentation](https://arxiv.org/abs/2608.02791) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **IoU-PD**: [IoU-PD: IoU-Aware Privileged Distillation for Visual Grounding with Multimodal Large Language Models](https://arxiv.org/abs/2607.15732) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Qwen3-VL-Seg**: [Qwen3-VL-Seg: Unlocking Open-World Referring Segmentation with Vision-Language Grounding](https://arxiv.org/abs/2605.07141) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **E2E-GMNER**: [E2E-GMNER: End-to-End Generative Grounded Multimodal Named Entity Recognition](https://arxiv.org/abs/2604.17319) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/Finch-coder/E2E-GMNER)
- **SAMTok**: [SAMTok: Representing Any Mask with Two Words](https://arxiv.org/abs/2601.16093) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **EGM**: [EGM: Efficient Visual Grounding Language Models](https://arxiv.org/abs/2601.13633) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **GeM-VG**: [GeM-VG: Towards Generalized Multi-image Visual Grounding with Multimodal Large Language Models](https://arxiv.org/abs/2601.04777) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **GETok**: [Grounding Everything in Tokens for Multimodal Large Language Models](https://arxiv.org/abs/2512.10554) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **STAMP**: [Better, Stronger, Faster: Tackling the Trilemma in MLLM-based Segmentation with Simultaneous Textual Mask Prediction](https://arxiv.org/abs/2512.00395) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **NOVO**: [NOVO: Bridging LLaVA and SAM with Visual-only Prompts for Reasoning Segmentation](https://arxiv.org/abs/2511.06651) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ARGenSeg**: [ARGenSeg: Image Segmentation with Autoregressive Image Generation Model](https://arxiv.org/abs/2510.20803) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **Talking Points**: [Talking Points: Describing and Localizing Pixels](https://arxiv.org/abs/2510.14583) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/matanr/Talking_Points)
- **Text4Seg++**: [Text4Seg++: Advancing Image Segmentation via Generative Language Modeling](https://arxiv.org/abs/2509.06321) ![TPAMI 2026](https://img.shields.io/badge/TPAMI_2026-1F3A5F)
- **GAP**: [Grounding-Aware Token Pruning: Recovering from Drastic Performance Drops in Visual Grounding Caused by Pruning](https://arxiv.org/abs/2506.21873) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **LlamaSeg**: [LlamaSeg: Image Segmentation via Autoregressive Mask Generation](https://arxiv.org/abs/2505.19422) ![ECCV 2025](https://img.shields.io/badge/ECCV_2025-1F3A5F) [[code]](https://github.com/GML-FMGroup/llamaseg)
- **ALTo/ALToLLM**: [ALTo: Adaptive-Length Tokenizer for Autoregressive Mask Generation](https://arxiv.org/abs/2505.16495) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/yayafengzi/ALToLLM)
- **VPP-LLaVA**: [Visual Position Prompt for MLLM based Visual Grounding](https://arxiv.org/abs/2503.15426) ![TMM 2026](https://img.shields.io/badge/TMM_2026-1F3A5F) [[code]](https://github.com/WayneTomas/VPP-LLaVA)
- **HiMTok**: [HiMTok: Learning Hierarchical Mask Tokens for Image Segmentation with Large Multimodal Model](https://arxiv.org/abs/2503.13026) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/yayafengzi/LMM-HiMTok)
- **Text4Seg**: [Text4Seg: Reimagining Image Segmentation as Text Generation](https://arxiv.org/abs/2410.09855) ![ICLR 2024](https://img.shields.io/badge/ICLR_2024-1F3A5F)
- **SAM4MLLM**: [SAM4MLLM: Enhance Multi-Modal Large Language Model for Referring Expression Segmentation](https://arxiv.org/abs/2409.10542) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **VoCoT**: [VoCoT: Unleashing Visually Grounded Multi-Step Reasoning in Large Multi-Modal Models](https://arxiv.org/abs/2405.16919) ![ACL 2024](https://img.shields.io/badge/ACL_2024-1F3A5F) [[code]](https://github.com/RupertLuo/VoCoT)
- **Groma**: [Groma: Localized Visual Tokenization for Grounding Multimodal Large Language Models](https://arxiv.org/abs/2404.13013) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **Ferret-v2**: [Ferret-v2: An Improved Baseline for Referring and Grounding with Large Language Models](https://arxiv.org/abs/2404.07973) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **VistaLLM**: [Jack of All Tasks, Master of Many: Designing General-purpose Coarse-to-Fine Vision-Language Model](https://arxiv.org/abs/2312.12423) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **Ferret**: [Ferret: Refer and Ground Anything Anywhere at Any Granularity](https://arxiv.org/abs/2310.07704) ![ICLR 2023](https://img.shields.io/badge/ICLR_2023-1F3A5F)
- **Shikra**: [Shikra: Unleashing Multimodal LLM's Referential Dialogue Magic](https://arxiv.org/abs/2306.15195) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **Kosmos-2**: [Kosmos-2: Grounding Multimodal Large Language Models to the World](https://arxiv.org/abs/2306.14824) ![ICLR 2023](https://img.shields.io/badge/ICLR_2023-1F3A5F)

</details>

<details open><summary><b>Video</b> (8)</summary>

- **Explicit VOG**: [Beyond Token Representations: Explicit Visual Object Grounding for Video Reasoning Segmentation](https://arxiv.org/abs/2611.04472) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/viscom-tongji/EVOG)
- **TCoVP**: [Think Visually Across Space and Time: Grounded Reasoning for Video Segmentation](https://arxiv.org/abs/2610.25090) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TempoGround**: [TempoGround: State-Aware Streaming Visual Grounding with Vision-Language Models](https://arxiv.org/abs/2609.02359) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PTD**: [Locate Anything in Videos: Rethinking Efficient Generative Spatio-Temporal Video Grounding](https://arxiv.org/abs/2608.28192) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **STORM**: [STORM: End-to-End Referring Multi-Object Tracking in Videos](https://arxiv.org/abs/2604.10527) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/amazon-science/storm-referring-multi-object-grounding)
- **VPTracker**: [VPTracker: Global Vision-Language Tracking via Visual Prompt](https://arxiv.org/abs/2512.22799) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/jcwang0602/VPTracker)
- **STOM/VideoInfer**: [Object-centric Video Question Answering with Visual Grounding and Referring](https://arxiv.org/abs/2507.19599) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **VideoMolmo**: [VideoMolmo: Spatio-Temporal Grounding Meets Pointing](https://arxiv.org/abs/2506.05336) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/mbzuai-oryx/VideoMolmo)

</details>

<details><summary><b>3D</b> (6)</summary>

- **GR3D**: [Grounded 3D-Aware Spatial Vision-Language Modeling](https://arxiv.org/abs/2605.30307) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **JAEGER**: [JAEGER: Joint 3D Audio-Visual Grounding and Reasoning in Simulated Physical Environments](https://arxiv.org/abs/2602.18527) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/liuzhan22/JAEGER)
- **OnlineSI**: [OnlineSI: Taming Large Language Model for Online 3D Understanding and Grounding](https://arxiv.org/abs/2601.16538) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Reason3DVG**: [Reasoning Matters for 3D Visual Grounding](https://arxiv.org/abs/2601.08811) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **N3D-VLM**: [N3D-VLM: Native 3D Grounding Enables Accurate Spatial Reasoning in Vision-Language Models](https://arxiv.org/abs/2512.16561) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **S2-MLLM**: [S$^2$-MLLM: Boosting Spatial Reasoning Capability of MLLMs for 3D Visual Grounding with Structural Guidance](https://arxiv.org/abs/2512.01223) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)

</details>

<details><summary><b>GUI</b> (26)</summary>

- **BiGrounder**: [BiGrounder: Bidirectional Training Unlocks the Potential of GUI Grounding](https://arxiv.org/abs/2611.07765) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Spell-shi/BiGrounder)
- **ConClick**: [ConClick: Element-Wise Contrastive Learning Improves GUI Grounding](https://arxiv.org/abs/2610.13268) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/zhangruotian/ConClick)
- **CANL**: [Learning from Reliable Negatives: Confidence-Anchored Test-Time Adaptation for GUI Grounding](https://arxiv.org/abs/2609.15307) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **Test-Time Self-Evolving GUI**: [Test-Time Self-Evolving GUI Visual Grounding via Reflection-Guided On-Policy Self-Distillation](https://arxiv.org/abs/2608.11191) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **LookAgain**: [LookAgain: Closed-Loop GUI Grounding with Visually Grounded Reflection](https://arxiv.org/abs/2608.09723) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **InnerZoom**: [One Forward Beats Two: InnerZoom for Accurate and Efficient GUI Grounding](https://arxiv.org/abs/2606.30084) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **Quality-Aware OPSD**: [Trust the Right Teacher: Quality-Aware Self-Distillation for GUI Grounding](https://arxiv.org/abs/2606.18101) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GUI-SD**: [Learn where to Click from Yourself: On-Policy Self-Distillation for GUI Grounding](https://arxiv.org/abs/2605.00642) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DVLM GUI grounding**: [Towards GUI Agents: Vision-Language Diffusion Models for GUI Grounding](https://arxiv.org/abs/2603.26211) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **POINTS-GUI-G**: [POINTS-GUI-G: GUI-Grounding Journey](https://arxiv.org/abs/2602.06391) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **FocusUI**: [FocusUI: Efficient UI Grounding via Position-Preserving Visual Token Selection](https://arxiv.org/abs/2601.03928) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **RULER**: [Improving GUI Grounding with Explicit Position-to-Coordinate Mapping](https://arxiv.org/abs/2510.03230) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Auxiliary Reasoning GUI**: [How Auxiliary Reasoning Unleashes GUI Grounding in VLMs](https://arxiv.org/abs/2509.11548) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/liweim/AuxiliaryReasoning)
- **Phi-Ground**: [Phi-Ground Tech Report: Advancing Perception in GUI Grounding](https://arxiv.org/abs/2507.23779) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **R-VLM**: [R-VLM: Region-Aware Vision Language Model for Precise GUI Grounding](https://arxiv.org/abs/2507.05673) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F)
- **ZonUI-3B**: [ZonUI-3B: A Lightweight Vision-Language Model for Cross-Resolution GUI Grounding](https://arxiv.org/abs/2506.23491) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Han1018/ZonUI-3B)
- **Focus (GUI)**: [Think Twice, Click Once: Enhancing GUI Grounding via Fast and Slow Systems](https://arxiv.org/abs/2503.06470) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **WinClick**: [WinClick: GUI Grounding with Multimodal Large Language Models](https://arxiv.org/abs/2503.04730) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/zackhuiiiii/WinSpot)
- **UI-TARS**: [UI-TARS: Pioneering Automated GUI Interaction with Native Agents](https://arxiv.org/abs/2501.12326) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ShowUI**: [ShowUI: One Vision-Language-Action Model for GUI Visual Agent](https://openaccess.thecvf.com/content/CVPR2025/html/Lin_ShowUI_One_Vision-Language-Action_Model_for_GUI_Visual_Agent_CVPR_2025_paper.html) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **Aria-UI**: [Aria-UI: Visual Grounding for GUI Instructions](https://arxiv.org/abs/2412.16256) ![ACL 2024](https://img.shields.io/badge/ACL_2024-1F3A5F)
- **OS-ATLAS**: [OS-ATLAS: A Foundation Action Model for Generalist GUI Agents](https://arxiv.org/abs/2410.23218) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **UGround**: [Navigating the Digital World as Humans Do: Universal Visual Grounding for GUI Agents](https://arxiv.org/abs/2410.05243) ![ICLR 2024](https://img.shields.io/badge/ICLR_2024-1F3A5F)
- **Ferret-UI**: [Ferret-UI: Grounded Mobile UI Understanding with Multimodal LLMs](https://arxiv.org/abs/2404.05719) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **SeeClick**: [SeeClick: Harnessing GUI Grounding for Advanced Visual GUI Agents](https://arxiv.org/abs/2401.10935) ![ACL 2024](https://img.shields.io/badge/ACL_2024-1F3A5F) [[code]](https://github.com/njucckevin/SeeClick)
- **RUIG**: [Reinforced UI Instruction Grounding: Towards a Generic UI Task Automation API](https://arxiv.org/abs/2310.04716) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)

</details>

<details><summary><b>Remote Sensing</b> (4)</summary>

- **O2-VG**: [A Unified Framework and Dataset for Oriented Object Visual Grounding in Remote Sensing](https://arxiv.org/abs/2609.28230) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/wokaikaixinxin/ai4rs)
- **RSUniVLM**: [RSUniVLM: A Unified Vision Language Model for Remote Sensing via Granularity-oriented Mixture of Experts](https://arxiv.org/abs/2412.05679) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/xuliu-cyber/RSUniVLM)
- **GeoGround**: [GeoGround: A Unified Large Vision-Language Model for Remote Sensing Visual Grounding](https://arxiv.org/abs/2411.11904) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/zytx121/GeoGround)
- **GeoChat**: [GeoChat: Grounded Large Vision-Language Model for Remote Sensing](https://arxiv.org/abs/2311.15826) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/mbzuai-oryx/geochat)

</details>

<details><summary><b>Medical</b> (6)</summary>

- **EM Point Prompts**: [Adapting Open-Weight MLLMs to Generate Point Prompts for Electron Microscopy Segmentation](https://arxiv.org/abs/2609.14080) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **MedUP**: [MedUP: Awakening Unified Understanding and Perception in Medical Vision-Language Models](https://arxiv.org/abs/2608.10635) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AnatomiX**: [AnatomiX, an Anatomy-Aware Grounded Multimodal Large Language Model for Chest X-Ray Interpretation](https://arxiv.org/abs/2601.03191) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **NTP-MRISeg**: [Medical Referring Image Segmentation via Next-Token Mask Prediction](https://arxiv.org/abs/2511.05044) ![TMI 2025](https://img.shields.io/badge/TMI_2025-1F3A5F)
- **MedMultiPoints VLM**: [Point, Detect, Count: Multi-Task Medical Image Understanding with Instruction-Tuned Vision-Language Models](https://arxiv.org/abs/2505.16647) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/simula/PointDetectCount)
- **PFMVG**: [Parameter-Efficient Fine-Tuning Medical Multimodal Large Language Models for Medical Visual Grounding](https://arxiv.org/abs/2410.23822) ![TMI 2024](https://img.shields.io/badge/TMI_2024-1F3A5F)

</details>

<details><summary><b>Embodied</b> (3)</summary>

- **PhysMoE**: [PhysMoE: Fast Spatial Grounding with Single-Token Coordinate Representation in Modality-Decoupled VLMs](https://arxiv.org/abs/2611.13000) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SmartRes**: [Dynamic Resolution Routing for Efficient Egocentric Grounding](https://arxiv.org/abs/2608.01638) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SpatialPoint**: [SpatialPoint: Spatial-aware Point Prediction for Embodied Localization](https://arxiv.org/abs/2603.26690) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)

</details>

<details><summary><b>General</b> (3)</summary>

- **GroundAnything**: [GroundAnything: Reconciling Parallel Decoding with Precise Visual Grounding at Flash Speed](https://arxiv.org/abs/2609.39600) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/groundingpi/GroundAnything)
- **GroundingGPT**: [GroundingGPT:Language Enhanced Multi-modal Grounding Model](https://arxiv.org/abs/2401.06071) ![ACL 2024](https://img.shields.io/badge/ACL_2024-1F3A5F)
- **ViLaM**: [Enhancing Visual Grounding and Generalization: A Multi-Task Cycle Training Approach for Vision-Language Models](https://arxiv.org/abs/2311.12327) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/AnonymGiant/ViLaM)

</details>

#### B · Project: Latent into a Dense Decoder
*[SEG]-style bridge tokens and query decoders that drive SAM-like decoders.*

<details open><summary><b>Image</b> (51)</summary>

- **VGE**: [VLM-guided Grounding Expert for Generalised Referring Expression Comprehension](https://arxiv.org/abs/2611.22625) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DSRS-Net**: [DSRS: Teaching MLLMs to Perceive, Reason, and Segment in Complex Driving Scenes](https://arxiv.org/abs/2611.06160) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Jag**: [Jag: Direct Box Prediction for Efficient Visual Grounding](https://arxiv.org/abs/2610.13239) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SWiM**: [Revisit to Segment: Working Memory Distillation for Reasoning Segmentation](https://arxiv.org/abs/2609.34863) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **LIRSeg**: [Skip the Talk, Re-Focus on Vision: Latent Reasoning for Reasoning Segmentation in Multimodal Large Language Models](https://arxiv.org/abs/2609.30783) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AgriScope**: [AgriScope: Pixel-Grounded Multimodal Understanding for Agricultural Images](https://arxiv.org/abs/2609.20325) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/boudiafA/AgriScope)
- **SeGDeP**: [SeGDeP: Semantic- and Geometric-Aware Decoupled Prompts for Reasoning Segmentation](https://arxiv.org/abs/2609.08867) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PixVL**: [PixVL: Self-Supervised Training of Pixel-Level MLLMs via a Unified Mask--Text Consistency Cycle](https://arxiv.org/abs/2608.01354) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DGSeg**: [DGSeg: Dynamic Gating of Semantic-Spatial Guided Predictions for Reasoning Segmentation](https://arxiv.org/abs/2607.04779) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/RZZeng/DGSeg)
- **PAYN**: [Position Is All You Need: A Free Lunch Token Compression Strategy for MLLM-based Referring Expression Segmentation](https://arxiv.org/abs/2608.26142) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/YuhanLiu231/PAYN)
- **FlowSeg**: [FlowSeg: Dynamic Semantic Guidance for LLM-Conditioned Segmentation](https://arxiv.org/abs/2605.29461) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F)
- **SegWorld**: [Can Segmentation Models Understand the World? Towards Proactive Affordance Reasoning via Visual Chain-of-Thought](https://arxiv.org/abs/2605.27764) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **InstructSAM**: [InstructSAM: Segment Any Instance with Any Instructions](https://arxiv.org/abs/2605.26102) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/DCDmllm/InstructSAM)
- **SetCon**: [SetCon: Towards Open-Ended Referring Segmentation via Set-Level Concept Prediction](https://arxiv.org/abs/2605.20110) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AnchorSeg**: [AnchorSeg: Language Grounded Query Banks for Reasoning Segmentation](https://arxiv.org/abs/2604.18562) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/rui-qian/AnchorSeg)
- **PPCR**: [Progressive Prompt-Guided Cross-Modal Reasoning for Referring Image Segmentation](https://arxiv.org/abs/2603.27993) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VGent**: [VGent: Visual Grounding via Modular Design for Disentangling Reasoning and Prediction](https://arxiv.org/abs/2512.11099) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **CORA**: [CORA: Consistency-Guided Semi-Supervised Framework for Reasoning Segmentation](https://arxiv.org/abs/2511.17755) ![WACV 2026](https://img.shields.io/badge/WACV_2026-1F3A5F)
- **UGround (Unrolled)**: [UGround: Towards Unified Visual Grounding with Unrolled Transformers](https://arxiv.org/abs/2510.03853) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/rui-qian/UGround)
- **CoT Referring**: [CoT Referring: Improving Referring Expression Tasks with Grounded Reasoning](https://arxiv.org/abs/2510.06243) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **SAM Semantic Projector**: [Re-purposing SAM into Efficient Visual Projectors for MLLM-Based Referring Image Segmentation](https://arxiv.org/abs/2509.13676) ![TMM 2025](https://img.shields.io/badge/TMM_2025-1F3A5F)
- **X-SAM**: [X-SAM: From Segment Anything to Any Segmentation](https://arxiv.org/abs/2508.04655) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F) [[code]](https://github.com/wanghao9610/X-SAM)
- **MLLMSeg**: [Unlocking the Potential of MLLMs in Referring Expression Segmentation via a Light-weight Mask Decoder](https://arxiv.org/abs/2508.04107) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/jcwang0602/MLLMSeg)
- **MVP-LM**: [Advancing Visual Large Language Model for Multi-granular Versatile Perception](https://arxiv.org/abs/2507.16213) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/xiangwentao666/MVP-LM)
- **HRSeg**: [HRSeg: High-Resolution Visual Perception and Enhancement for Reasoning Segmentation](https://arxiv.org/abs/2507.12883) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **LIRA**: [LIRA: Inferring Segmentation in Large Multi-modal Models with Local Interleaved Region Assistance](https://arxiv.org/abs/2507.06272) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/echo840/LIRA)
- **FOCUS**: [FOCUS: Unified Vision-Language Modeling for Interactive Editing Driven by Referential Segmentation](https://arxiv.org/abs/2506.16806) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **Ground-V**: [Ground-V: Teaching VLMs to Ground Complex Instructions in Pixels](https://arxiv.org/abs/2505.13788) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **POPEN**: [POPEN: Preference-Based Optimization and Ensemble for LVLM-Based Reasoning Segmentation](https://arxiv.org/abs/2504.00640) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **ALTP**: [Local Information Matters: Inference Acceleration For Grounded Conversation Generation Models Through Adaptive Local-Aware Token Pruning](https://arxiv.org/abs/2503.23959) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **AURA**: [Unveiling the Invisible: Reasoning Complex Occlusions Amodally with AURA](https://arxiv.org/abs/2503.10225) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **MIRAS / PRIST**: [Pixel-Level Reasoning Segmentation via Multi-turn Conversations](https://arxiv.org/abs/2502.09447) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F) [[code]](https://github.com/ccccai239/PixelRIST)
- **CALICO**: [CALICO: Part-Focused Semantic Co-Segmentation with Large Vision-Language Models](https://arxiv.org/abs/2412.19331) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **PRIMA**: [PRIMA: Multi-Image Vision-Language Models for Reasoning Segmentation](https://arxiv.org/abs/2412.15209) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **SegLLM**: [SegLLM: Multi-round Reasoning Segmentation](https://arxiv.org/abs/2410.18923) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **MGLMM**: [Instruction-guided Multi-Granularity Segmentation and Captioning with Large Multimodal Model](https://arxiv.org/abs/2409.13407) ![AAAI 2024](https://img.shields.io/badge/AAAI_2024-1F3A5F) [[code]](https://github.com/lizhou-cs/mglmm)
- **OMG-LLaVA**: [OMG-LLaVA: Bridging Image-level, Object-level, Pixel-level Reasoning and Understanding](https://arxiv.org/abs/2406.19389) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **LaSagnA**: [LaSagnA: Language-based Segmentation Assistant for Complex Queries](https://arxiv.org/abs/2404.08506) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/congvvc/LaSagnA)
- **CoReS**: [CoReS: Orchestrating the Dance of Reasoning and Segmentation](https://arxiv.org/abs/2404.05673) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **PSALM**: [PSALM: Pixelwise SegmentAtion with Large Multi-Modal Model](https://arxiv.org/abs/2403.14598) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/zamling/PSALM)
- **LLaVASeg**: [Empowering Segmentation Ability to Multi-modal Large Language Models](https://arxiv.org/abs/2403.14141) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/YuqiYang213/LLaVASeg)
- **ChatterBox**: [ChatterBox: Multi-round Multimodal Referring and Grounding](https://arxiv.org/abs/2401.13307) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/sunsmarterjie/ChatterBox)
- **LISA++**: [LISA++: An Improved Baseline for Reasoning Segmentation with Large Language Model](https://arxiv.org/abs/2312.17240) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)
- **GSVA**: [GSVA: Generalized Segmentation via Multimodal Large Language Models](https://arxiv.org/abs/2312.10103) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **SESAME**: [See, Say, and Segment: Teaching LMMs to Overcome False Premises](https://arxiv.org/abs/2312.08366) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **LLaVA-Grounding**: [LLaVA-Grounding: Grounded Visual Chat with Large Multimodal Models](https://arxiv.org/abs/2312.02949) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/UX-Decoder/LLaVA-Grounding)
- **PixelLM**: [PixelLM: Pixel Reasoning with Large Multimodal Model](https://arxiv.org/abs/2312.02228) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **u-LLaVA**: [u-LLaVA: Unifying Multi-Modal Tasks via Large Language Model](https://arxiv.org/abs/2311.05348) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/OPPOMKLab/u-LLaVA)
- **NExT-Chat**: [NExT-Chat: An LMM for Chat, Detection and Segmentation](https://arxiv.org/abs/2311.04498) ![ICML 2023](https://img.shields.io/badge/ICML_2023-1F3A5F) [[code]](https://github.com/NExT-ChatV/NExT-Chat)
- **GLaMM**: [GLaMM: Pixel Grounding Large Multimodal Model](https://arxiv.org/abs/2311.03356) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **LISA**: [LISA: Reasoning Segmentation via Large Language Model](https://arxiv.org/abs/2308.00692) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/dvlab-research/LISA)

</details>

<details open><summary><b>Video</b> (35)</summary>

- **PS-Bench/PSG**: [The Target Is a Predicate: Predicate-State Grounding for Semantic-Level Video Reasoning Segmentation](https://arxiv.org/abs/2611.13785) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **ReVEAL**: [ReVEAL: Eliciting Role-Aware Latent Visual Evidence from MLLMs for Reasoning Video Object Segmentation](https://arxiv.org/abs/2610.41257) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Event-SAMA**: [Event-SAMA: Language-Grounded Video Object Segmentation on Neuromorphic Event Streams](https://arxiv.org/abs/2610.39676) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **EDRRM**: [Event-Driven Refresh and Recurrence Memory to Reduce Stale Grounding in Referring Video Object Segmentation](https://arxiv.org/abs/2609.38758) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MoVISA**: [MoVISA: Multi-Token Reasoning for Video Object Segmentation](https://arxiv.org/abs/2609.28956) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PhysMLLMs**: [PhysMLLMs: Spatial Priors for Unified Referring Segmentation and Grounded Reasoning of Images and Videos](https://arxiv.org/abs/2608.24574) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/tusu-code/20260121-icml2026-2.git)
- **STAC**: [STAC: Selective Spatiotemporal Aggregation and Compression for Video Reasoning Segmentation](https://arxiv.org/abs/2607.02922) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/MCG-NKU/nku-video)
- **LMM-Track4D**: [LMM-Track4D: Eliciting 4D Dynamic Reasoning in LMMs via Trajectory-Grounded Dialogue](https://arxiv.org/abs/2605.19390) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/mikubaka88/LMM-Track4D)
- **Bridge-STG**: [Bridging Time and Space: Decoupled Spatio-Temporal Alignment for Video Grounding](https://arxiv.org/abs/2604.08014) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **VIRST**: [VIRST: Video-Instructed Reasoning Assistant for SpatioTemporal Segmentation](https://arxiv.org/abs/2603.27060) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/AIDASLab/VIRST)
- **SaSaSaSa2VA**: [SaSaSaSa2VA: 2nd Place of the 5th PVUW MeViS-Text Track](https://arxiv.org/abs/2603.27241) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TrajSeg**: [Learning Trajectory-Aware Multimodal Large Language Models for Video Reasoning Segmentation](https://arxiv.org/abs/2603.21488) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/haodi19/TrajSeg)
- **SPARROW**: [SPARROW: Learning Spatial Precision and Temporal Referential Consistency in Pixel-Grounded Video MLLMs](https://arxiv.org/abs/2603.12382) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/RISys-Lab/SPARROW)
- **VideoLoom**: [VideoLoom: A Video Large Language Model for Joint Spatial-Temporal Understanding](https://arxiv.org/abs/2601.07290) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **StreamingRVOS**: [Towards Streaming Referring Video Segmentation via Large Language Model](https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Towards_Streaming_Referring_Video_Segmentation_via_Large_Language_Model_CVPR_2026_paper.html) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **DEViL**: [Detector-Empowered Video Large Language Model for Efficient Spatio-Temporal Grounding](https://arxiv.org/abs/2512.06673) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **MomentSeg**: [MomentSeg: Moment-Centric Sampling for Enhanced Video Pixel Understanding](https://arxiv.org/abs/2510.09274) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Dmmm1997/MomentSeg)
- **SVAC**: [SVAC: Scaling Is All You Need For Referring Video Object Segmentation](https://arxiv.org/abs/2509.24109) ![BMVC 2025](https://img.shields.io/badge/BMVC_2025-1F3A5F) [[code]](https://github.com/lizhang1998/SVAC)
- **Sa2VA-i**: [Sa2VA-i: Improving Sa2VA Results with Consistent Training and Inference](https://arxiv.org/abs/2509.19082) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/kumuji/sa2va-i)
- **SaSaSa2VA**: [The 1st Solution for 7th LSVOS RVOS Track: SaSaSa2VA](https://arxiv.org/abs/2509.16972) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/bytedance/Sa2VA)
- **Enhanced Sa2VA**: [Enhancing Sa2VA for Referent Video Object Segmentation: 2nd Solution for 7th LSVOS RVOS Track](https://arxiv.org/abs/2509.15546) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **SafePLUG**: [SafePLUG: Empowering Multimodal LLMs with Pixel-Level Insight and Temporal Grounding for Traffic Accident Understanding](https://arxiv.org/abs/2508.06763) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DeSa2VA**: [Decoupled Seg Tokens Make Stronger Reasoning Video Segmenter and Grounder](https://arxiv.org/abs/2506.22880) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/longmalongma/DeSa2VA)
- **SAMA**: [SAMA: Towards Multi-Turn Referential Grounded Video Chat with Large Language Models](https://arxiv.org/abs/2505.18812) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **GLUS**: [GLUS: Global-Local Reasoning Unified into A Single Large Language Model for Video Segmentation](https://arxiv.org/abs/2504.07962) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **SpaceVLLM**: [SpaceVLLM: Endowing Multimodal Large Language Model with Spatio-Temporal Video Grounding Capability](https://arxiv.org/abs/2503.13983) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F) [[code]](https://github.com/Jayce1kk/SpaceVLLM)
- **VRS-HQ**: [The Devil is in Temporal Token: High Quality Video Reasoning Segmentation](https://arxiv.org/abs/2501.08549) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **Sa2VA**: [Sa2VA: Marrying SAM2 with MLLM for Dense Grounded Understanding of Images and Videos](https://arxiv.org/abs/2501.04001) ![TPAMI 2025](https://img.shields.io/badge/TPAMI_2025-1F3A5F) [[code]](https://github.com/Bytedance/Sa2VA)
- **InstructSeg**: [InstructSeg: Unifying Instructed Visual Segmentation with Multi-modal Large Language Models](https://arxiv.org/abs/2412.14006) ![ICCV 2024](https://img.shields.io/badge/ICCV_2024-1F3A5F) [[code]](https://github.com/congvvc/InstructSeg)
- **HyperSeg**: [HyperSeg: Towards Universal Visual Segmentation with Large Language Model](https://arxiv.org/abs/2411.17606) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **VideoGLaMM**: [VideoGLaMM: A Large Multimodal Model for Pixel-Level Visual Grounding in Videos](https://arxiv.org/abs/2411.04923) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **VideoLISA**: [One Token to Seg Them All: Language Instructed Reasoning Segmentation in Videos](https://arxiv.org/abs/2409.19603) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/showlab/VideoLISA)
- **ViLLa**: [ViLLa: Video Reasoning Segmentation with Large Language Model](https://arxiv.org/abs/2407.14500) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/rkzheng99/ViLLa)
- **VISA**: [VISA: Reasoning Video Object Segmentation via Large Language Models](https://arxiv.org/abs/2407.11325) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F) [[code]](https://github.com/cilinyan/VISA)
- **TrackGPT**: [Tracking with Human-Intent Reasoning](https://arxiv.org/abs/2312.17448) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/jiawen-zhu/TrackGPT)

</details>

<details><summary><b>3D</b> (14)</summary>

- **HAMMER**: [HAMMER: Harnessing MLLM via Cross-Modal Integration for Intention-Driven 3D Affordance Grounding](https://arxiv.org/abs/2603.02329) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **VideoAfford**: [VideoAfford: Grounding 3D Affordance from Human-Object-Interaction Videos via Multimodal Large Language Model](https://arxiv.org/abs/2602.09638) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PLM**: [Point Linguist Model: Segment Any Object via Bridged Large 3D-Language Model](https://arxiv.org/abs/2509.07825) ![TMM 2026](https://img.shields.io/badge/TMM_2026-1F3A5F)
- **SeqAffordSplat**: [SeqAffordSplat: Scene-level Sequential Affordance Reasoning on 3D Gaussian Splatting](https://arxiv.org/abs/2507.23772) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **R2S**: [Enhancing Spatial Reasoning in Multimodal Large Language Models through Reasoning-based Segmentation](https://arxiv.org/abs/2506.23120) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **OpenMaskDINO3D**: [OpenMaskDINO3D : Reasoning 3D Segmentation via Large Language Model](https://arxiv.org/abs/2506.04837) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Zhangkuns/OpenMaskDINO3D)
- **MLLM-For3D**: [MLLM-For3D: Adapting Multimodal Large Language Model for 3D Reasoning Segmentation](https://arxiv.org/abs/2503.18135) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **3D-LLaVA**: [3D-LLaVA: Towards Generalist 3D LMMs with Omni Superpoint Transformer](https://arxiv.org/abs/2501.01163) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **SeqAfford**: [SeqAfford: Sequential 3D Affordance Reasoning via Multimodal Large Language Model](https://arxiv.org/abs/2412.01550) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **PAVLM**: [PAVLM: Advancing Point Cloud based Affordance Understanding Via Vision-Language Model](https://arxiv.org/abs/2410.11564) ![IROS 2024](https://img.shields.io/badge/IROS_2024-1F3A5F)
- **SegPoint**: [SegPoint: Segment Any Point Cloud via Large Language Model](https://arxiv.org/abs/2407.13761) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **ScanReason/ReGround3D**: [ScanReason: Empowering 3D Visual Grounding with Reasoning Capabilities](https://arxiv.org/abs/2407.01525) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **Kestrel**: [Kestrel: 3D Multimodal LLM for Part-Aware Grounded Description](https://arxiv.org/abs/2405.18937) ![ICCV 2024](https://img.shields.io/badge/ICCV_2024-1F3A5F)
- **Reason3D**: [Reason3D: Searching and Reasoning 3D Segmentation via Large Language Model](https://arxiv.org/abs/2405.17427) ![3DV 2025](https://img.shields.io/badge/3DV_2025-1F3A5F)

</details>

<details><summary><b>Audio–Visual</b> (1)</summary>

- **SimToken**: [SimToken: A Simple Baseline for Referring Audio-Visual Segmentation](https://arxiv.org/abs/2509.17537) ![ICASSP 2026](https://img.shields.io/badge/ICASSP_2026-1F3A5F) [[code]](https://github.com/DianJin-HFUT/SimToken)

</details>

<details><summary><b>Remote Sensing</b> (11)</summary>

- **GeoReason**: [GeoReason: Bridging Logical Reasoning and Spatial Fidelity in Remote Sensing Segmentation](https://arxiv.org/abs/2610.23416) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Fanc0126/GeoReason)
- **DroneEyes**: [Memory-Augmented Multimodal Large Language Models for Small Object Understanding in Streaming Aerial Videos](https://arxiv.org/abs/2607.19857) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SkyVLaM**: [SkyVLaM: Multimodal Large Language Model for UAV Video Understanding in Remote Sensing](https://arxiv.org/abs/2607.17386) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CCRC**: [CCRC: A Change-Aware Captioning and Reasoning Chain for Image Change Captioning and Segmentation](https://arxiv.org/abs/2606.28724) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TerraScope**: [TerraScope: Pixel-Grounded Visual Reasoning for Earth Observation](https://arxiv.org/abs/2603.19039) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **SegEarth-R2 / LaSeRS**: [SegEarth-R2: Towards Comprehensive Language-guided Segmentation for Remote Sensing Images](https://arxiv.org/abs/2512.20013) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/earth-insights/SegEarth-R2)
- **SATGround**: [SATGround: A Spatially-Aware Approach for Visual Grounding in Remote Sensing](https://arxiv.org/abs/2512.08881) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ALGOS**: [Seg the HAB: Language-Guided Geospatial Algae Bloom Reasoning and Segmentation](https://arxiv.org/abs/2510.18751) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **LISAt**: [LISAT: Language-Instructed Segmentation Assistant for Satellite Imagery](https://arxiv.org/abs/2505.02829) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **SegEarth-R1**: [SegEarth-R1: Geospatial Pixel Reasoning via Large Language Model](https://arxiv.org/abs/2504.09644) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/earth-insights/SegEarth-R1)
- **GeoPix**: [GeoPix: Multi-Modal Large Language Model for Pixel-level Image Understanding in Remote Sensing](https://arxiv.org/abs/2501.06828) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)

</details>

<details><summary><b>Medical</b> (14)</summary>

- **Parameter-Decoupled SAM-VLM**: [SAM Meets VLM: Parameter-Decoupled Full-Parameter Training for Unified Medical Reasoning and Segmentation](https://arxiv.org/abs/2609.37283) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MedREAL**: [From Reasoning to Pixels: Grounded Medical Multimodal LLMs for VQA and Segmentation](https://arxiv.org/abs/2608.26856) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **MedPixel**: [MedPixel: A Unified Pixel-Language Model for Medical Reasoning and Segmentation](https://arxiv.org/abs/2608.09818) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/yhy-whu/Medpixel)
- **ObjectTokens-SurgVQA**: [Object Tokens as a Bridge Between Segmentation and Visual Question Answering in Robotic Surgery](https://arxiv.org/abs/2606.15861) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CT Appearance Reasoning**: [Segmentation, Detection and Explanation: A Unified Framework for CT Appearance Reasoning](https://arxiv.org/abs/2605.15997) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SurgMLLM**: [Towards Unified Surgical Scene Understanding:Bridging Reasoning and Grounding via MLLMs](https://arxiv.org/abs/2605.13530) ![MICCAI 2026](https://img.shields.io/badge/MICCAI_2026-1F3A5F)
- **MedVeriSeg**: [MedVeriSeg: Teaching LISA-Like Medical Segmentation Models to Verify Query Validity Without Extra Training](https://arxiv.org/abs/2604.10242) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MedVL-SAM2**: [MedVL-SAM2: A unified 3D medical vision-language model for multimodal reasoning and prompt-driven segmentation](https://arxiv.org/abs/2601.09879) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Sim4Seg**: [Sim4Seg: Boosting Multimodal Multi-disease Medical Diagnosis Segmentation with Region-Aware Vision-Language Similarity Masks](https://arxiv.org/abs/2511.06665) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **MIMO**: [MIMO: A medical vision language model with visual referring multimodal input and pixel grounding multimodal output](https://arxiv.org/abs/2510.10011) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **MedSeg-R**: [MedSeg-R: Reasoning Segmentation in Medical Images with Multimodal Large Language Models](https://arxiv.org/abs/2506.10465) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **PRS-Med**: [PRS-Med: Position Reasoning Segmentation in Medical Imaging](https://arxiv.org/abs/2505.11872) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **MediSee**: [MediSee: Reasoning-based Pixel-level Perception in Medical Images](https://arxiv.org/abs/2504.11008) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **MedPLIB**: [Towards a Multimodal Large Language Model with Pixel-Level Insight for Biomedicine](https://arxiv.org/abs/2412.09278) ![AAAI 2024](https://img.shields.io/badge/AAAI_2024-1F3A5F) [[code]](https://github.com/ShawnHuang497/MedPLIB)

</details>

<details><summary><b>Embodied</b> (5)</summary>

- **UniRAP**: [UniRAP: Towards Unified Part-level Physical Affordance Reasoning and Actionable Perception](https://arxiv.org/abs/2610.29768) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **AffordAny**: [AffordAny: Open-World 3D Affordance Grounding from Monocular RGB Images via Vision-Language-Guided Geometric Reasoning](https://arxiv.org/abs/2608.20720) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/lzlfwow/AffordAny)
- **WalkGPT**: [WalkGPT: Grounded Vision-Language Conversation with Depth-Aware Segmentation for Pedestrian Navigation](https://arxiv.org/abs/2603.10703) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **ANNEXE**: [ANNEXE: Unified Analyzing, Answering, and Pixel Grounding for Egocentric Interaction](https://arxiv.org/abs/2504.01472) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **Reasoning Grasping**: [Reasoning Grasping via Multimodal Large Language Model](https://arxiv.org/abs/2402.06798) ![CoRL 2024](https://img.shields.io/badge/CoRL_2024-1F3A5F)

</details>

<details><summary><b>General</b> (6)</summary>

- **Xiaomi-Lens-0**: [Xiaomi-Lens-0 Technical Report](https://arxiv.org/abs/2610.23279) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **X2SAM**: [X2SAM: Any Segmentation in Images and Videos](https://arxiv.org/abs/2605.00891) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **UniPixel**: [UniPixel: Unified Object Referring and Segmentation for Pixel-Level Visual Reasoning](https://arxiv.org/abs/2509.18094) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **EVTP-IV**: [EVTP-IVS: Effective Visual Token Pruning For Unifying Instruction Visual Segmentation In Multi-Modal Large Language Models](https://arxiv.org/abs/2508.11886) ![WACV 2025](https://img.shields.io/badge/WACV_2025-1F3A5F)
- **VisionLLM v2**: [VisionLLM v2: An End-to-End Generalist Multimodal Large Language Model for Hundreds of Vision-Language Tasks](https://arxiv.org/abs/2406.08394) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **AnyRef**: [Multi-modal Instruction Tuned LLMs with Fine-grained Visual Perception](https://arxiv.org/abs/2403.02969) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)

</details>

#### C · Read: Decoder-Free Readout
*Geometry read from attention maps or patch features, with no external decoder.*

<details open><summary><b>Image</b> (38)</summary>

- **EAGLE**: [EAGLE: Entity-Aware Grounding with Layered Evidence for High-Resolution Image Understanding](https://arxiv.org/abs/2611.27264) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DA-CoT**: [Attention Maps Know When to Think: Training-Free Difficulty-Aware Chain-of-Thought for Reasoning Segmentation](https://arxiv.org/abs/2610.41618) ![WACV 2027](https://img.shields.io/badge/WACV_2027-1F3A5F)
- **PROVE**: [PROVE: Probabilistic Visual Grounding via Patch-Level Evidence for Vision-Language Models](https://arxiv.org/abs/2610.32440) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AttnSeg**: [Segment Where You Look: Attention as the Interface Between Language Models and Segmenters](https://arxiv.org/abs/2610.18729) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TiCO**: [Thinking with Images without Coordinates](https://arxiv.org/abs/2610.14265) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OTTER**: [From What to Which: Decoding Modifier Grounding in Frozen MLLMs](https://arxiv.org/abs/2610.12305) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Motto**: [Mixture-of-Thought-Tokens: Unifying Perception and Reasoning for Free-form Multimodal Grounding](https://arxiv.org/abs/2607.24407) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **Q-Synth**: [Enhancing Part-Level Point Grounding for Any Open-Source MLLMs](https://arxiv.org/abs/2606.29267) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **Composer**: [Faithful Grounded Visual Reasoning via Learned Proxy-Tokens](https://arxiv.org/abs/2606.23354) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/CEA-LIST/Composer)
- **LazyMCoT**: [Focus When Necessary: Adaptive Routing and Collaborative Grounding for Training-Free Visual Grounding](https://arxiv.org/abs/2606.16158) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/TencentBAC/LazyMCoT)
- **Rea2Seg**: [Reason Twice: Segmentation via Candidate Discovery and Comparative Reasoning](https://arxiv.org/abs/2606.09303) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CR-Seg**: [CR-Seg: Attention-Guided and CoT-Enhanced Coarse-to-Refined Reasoning Segmentation](https://arxiv.org/abs/2606.03564) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ROVER**: [ROVER: Routing Object-Centric Visual Evidence for Grounded Multi-Image Reasoning](https://arxiv.org/abs/2605.27959) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SegCompass**: [SegCompass: Exploring Interpretable Alignment with Sparse Autoencoders for Enhanced Reasoning Segmentation](https://arxiv.org/abs/2605.22658) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/ZhenyuLU-Heliodore/SegCompass)
- **Editing-Model RIS**: [Early Semantic Grounding in Image Editing Models for Zero-Shot Referring Image Segmentation](https://arxiv.org/abs/2605.13122) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **LGSC**: [Robust Grounding with MLLMs Against Occlusion and Small Objects via Language-Guided Semantic Cues](https://arxiv.org/abs/2604.24036) ![ICASSP 2026](https://img.shields.io/badge/ICASSP_2026-1F3A5F)
- **MolmoPoint**: [MolmoPoint: Better Pointing for VLMs with Grounding Tokens](https://arxiv.org/abs/2603.28069) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SELF1E**: [Rethinking MLLM Itself as a Segmenter with a Single Segmentation Token](https://arxiv.org/abs/2603.19026) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/ANDYZAQ/SELF1E)
- **LENS-OW**: [Robust Reasoning Segmentation for Open-World MLLMs without Catastrophic Forgetting](https://arxiv.org/abs/2510.16785) ![IJCV 2026](https://img.shields.io/badge/IJCV_2026-1F3A5F)
- **CoPRS**: [CoPRS: Learning Positional Prior from Chain-of-Thought for Reasoning Segmentation](https://arxiv.org/abs/2510.11173) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/ZhenyuLU-Heliodore/CoPRS)
- **PaDT**: [Patch-as-Decodable-Token: Towards Unified Multi-Modal Vision Tasks in MLLMs](https://arxiv.org/abs/2510.01954) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/Gorilla-Lab-SCUT/PaDT)
- **Mid-layer VLE Bias**: [Blind to Position, Biased in Language: Probing Mid-Layer Representational Bias in Vision-Language Encoders for Zero-Shot Language-Grounded Spatial Understanding](https://arxiv.org/abs/2509.23098) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RefAM**: [RefAM: Attention Magnets for Zero-Shot Referral Segmentation](https://arxiv.org/abs/2509.22650) ![TMLR 2026](https://img.shields.io/badge/TMLR_2026-1F3A5F)
- **ELBO-T2IAlign**: [ELBO-T2IAlign: A Generic ELBO-Based Method for Calibrating Pixel-level Text-Image Alignment in Diffusion Models](https://arxiv.org/abs/2506.09740) ![TIP 2025](https://img.shields.io/badge/TIP_2025-1F3A5F)
- **RAS**: [Refer to Any Segmentation Mask Group With Vision-Language Prompts](https://arxiv.org/abs/2506.05342) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **Segment Anyword**: [Segment Anyword: Mask Prompt Inversion for Open-Set Grounded Segmentation](https://arxiv.org/abs/2505.17994) ![ICML 2025](https://img.shields.io/badge/ICML_2025-1F3A5F)
- **Pixel-SAIL**: [Pixel-SAIL: Single Transformer For Pixel-Grounded Understanding](https://arxiv.org/abs/2504.10465) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/magic-research/Sa2VA)
- **UFO**: [UFO: A Unified Approach to Fine-grained Visual Perception via Open-ended Language Interface](https://arxiv.org/abs/2503.01342) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/nnnth/UFO)
- **IteRPrimE**: [IteRPrimE: Zero-shot Referring Image Segmentation with Iterative Grad-CAM Refinement and Primary Word Emphasis](https://arxiv.org/abs/2503.00936) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **READ**: [Reasoning to Attend: Try to Understand How <SEG> Token Works](https://arxiv.org/abs/2412.17741) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/rui-qian/READ)
- **CompART**: [The ART of Composition: Attention-Regularized Training for Compositional Visual Grounding](https://arxiv.org/abs/2412.08110) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **DIFFLMM / attend-and-segment**: [Emergent Visual Grounding in Large Multimodal Models Without Grounding Supervision](https://arxiv.org/abs/2410.08209) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **F-LMM**: [F-LMM: Grounding Frozen Large Multimodal Models](https://arxiv.org/abs/2406.05821) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/wusize/F-LMM)
- **LLM-Seg**: [LLM-Seg: Bridging Image Segmentation and Large Language Model Reasoning](https://arxiv.org/abs/2404.08767) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/wangjunchi/LLMSeg)
- **GROUNDHOG**: [GROUNDHOG: Grounding Large Language Models to Holistic Segmentation](https://arxiv.org/abs/2402.16846) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **GroundVLP**: [GroundVLP: Harnessing Zero-shot Visual Grounding from Vision-Language Pre-training and Open-Vocabulary Object Detection](https://arxiv.org/abs/2312.15043) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F) [[code]](https://github.com/om-ai-lab/GroundVLP)
- **Ref-Diff**: [Ref-Diff: Zero-shot Referring Image Segmentation with Generative Models](https://arxiv.org/abs/2308.16777) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/kodenii/Ref-Diff)
- **Peekaboo**: [Peekaboo: Text to Image Diffusion Models are Zero-Shot Segmentors](https://arxiv.org/abs/2211.13224) ![arXiv 2022](https://img.shields.io/badge/arXiv_2022-lightgrey)

</details>

<details open><summary><b>Video</b> (5)</summary>

- **ATLAS**: [ATLAS: Learning to Adapt LVLM Attention for Reasoning Video Segmentation](https://arxiv.org/abs/2610.24783) ![WACV 2027](https://img.shields.io/badge/WACV_2027-1F3A5F)
- **SteerSeg**: [SteerSeg: Attention Steering for Reasoning Video Segmentation](https://arxiv.org/abs/2605.14908) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CLEAR**: [Beyond [SEG] Tokens: Training-Free Video Reasoning Segmentation via Counterfactual Inference  and Contrastive Concept](https://neurips.cc/virtual/2026/poster/154601) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **DecAF**: [Decomposed Attention Fusion in MLLMs for Training-Free Video Reasoning Segmentation](https://arxiv.org/abs/2510.19592) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://github.com/HYUNJS/DecAF)
- **Zero-shot MLLM STVG**: [Unleashing the Potential of Multimodal LLMs for Zero-Shot Spatio-Temporal Video Grounding](https://arxiv.org/abs/2509.15178) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/zaiquanyang/LLaVA_Next_STVG)

</details>

<details><summary><b>3D</b> (1)</summary>

- **SSR3D-LLM**: [SSR3D-LLM: Structured Spatial Reasoning via Latent Steps for Fine-Grained Grounding in Unified 3D-LLMs](https://arxiv.org/abs/2605.28490) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)

</details>

<details><summary><b>GUI</b> (7)</summary>

- **ReLaViS**: [Recurrent Latent Visual Search for GUI Grounding](https://arxiv.org/abs/2610.05185) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Re-Prefill**: [What Happens Before Decoding? Prefill Determines GUI Grounding in VLMs](https://arxiv.org/abs/2605.12549) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/linjiaping1/Re-Prefill)
- **Trifuse**: [Trifuse: Enhancing Attention-Based GUI Grounding via Multimodal Fusion](https://arxiv.org/abs/2602.06351) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **V2P**: [V2P: Visual Attention Calibration for GUI Grounding via Background Suppression and Center Peaking](https://arxiv.org/abs/2601.06899) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GUI-AIMA**: [GUI-AIMA: Aligning Intrinsic Multimodal Attention with a Context Anchor for GUI Grounding](https://arxiv.org/abs/2511.00810) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/sjz5202/GUI-AIMA)
- **GUI-Actor**: [GUI-Actor: Coordinate-Free Visual Grounding for GUI Agents](https://arxiv.org/abs/2506.03143) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **TAG**: [Attention-driven GUI Grounding: Leveraging Pretrained Multimodal Large Language Models without Fine-Tuning](https://arxiv.org/abs/2412.10840) ![AAAI 2024](https://img.shields.io/badge/AAAI_2024-1F3A5F)

</details>

<details><summary><b>Remote Sensing</b> (5)</summary>

- **RS Region Selection**: [From Coordinates to Candidate Regions: Temporal Change Localization via Region Selection in Remote Sensing Multimodal LLMs](https://arxiv.org/abs/2609.08391) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/juwan-kr/RS-RegionSelect)
- **FIRM**: [FIRM: Fine-Grained Intra-Token Representation of Masks for Remote Sensing Reasoning Segmentation](https://arxiv.org/abs/2608.13980) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ExACT**: [ExACT: Exemplar-Driven Calibrated Refinement for Training-Free Visual Grounding in Remote Sensing Images](https://arxiv.org/abs/2606.28920) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RS-ZeroOV-TF**: [Training-Free Open-Vocabulary Visual Grounding for Remote Sensing Images and Videos](https://arxiv.org/abs/2606.16124) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RSVG-ZeroOV**: [RSVG-ZeroOV: Exploring a Training-Free Framework for Zero-Shot Open-Vocabulary Visual Grounding in Remote Sensing Images](https://arxiv.org/abs/2509.18711) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)

</details>

<details><summary><b>Medical</b> (3)</summary>

- **NativeSeg**: [NativeSeg: Native Vision Language Segmentation of 3D Computed Tomography via Spatial Visual Tokens and Verified Local Zoom](https://arxiv.org/abs/2611.24443) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/step-out/NativeSeg)
- **Generate to Ground**: [Generate to Ground: Multimodal Text Conditioning Boosts Phrase Grounding in Medical Vision-Language Models](https://arxiv.org/abs/2507.12236) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Felix-012/generate_to_ground)
- **Diffusion-MPG**: [Zero-Shot Medical Phrase Grounding with Off-the-shelf Diffusion Models](https://arxiv.org/abs/2404.12920) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)

</details>

<details><summary><b>Embodied</b> (1)</summary>

- **ReferTrack**: [ReferTrack: Referring Then Tracking for Embodied Visual Tracking](https://arxiv.org/abs/2607.20061) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/MedlarTea/referTrack)

</details>

<details><summary><b>General</b> (1)</summary>

- **MTLA**: [Propose and Attend: Training-free MLLM Grounding Confidence via Multi-Token Localized Attention](https://arxiv.org/abs/2607.05978) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)

</details>

#### D · Delegate: Tool Orchestration
*The language model plans and calls segmenters, trackers, detectors or search.*

<details open><summary><b>Image</b> (39)</summary>

- **FORUM**: [FORUM: Frozen Outputs Reconciled Using Model Agreement for Visual Grounding](https://arxiv.org/abs/2609.37488) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DRAgent**: [DRAgent: Discriminative Reasoning Agent for Referring Expression Segmentation](https://arxiv.org/abs/2608.22885) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VespaSeg**: [VespaSeg: A Resource-Aware Ground-then-Segment Pipeline for Referring Expression Segmentation](https://arxiv.org/abs/2608.01077) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Savidilsh/VespaSeg)
- **GFR-SAM**: [GFR-SAM: Training-Free Referring Camouflaged Object Segmentation via Cross-Image Prompting](https://arxiv.org/abs/2607.11732) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **GEAR-Seg**: [GEAR-Seg: A Grounded Explainable Agent for Reasoning Segmentation and Data Engine](https://arxiv.org/abs/2607.00544) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **DETECTURE**: [Sub-Semantic Image Segmentation](https://arxiv.org/abs/2606.14754) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Scientific-Computing-Lab/TextureDetecture)
- **PinPoint**: [PinPoint: Prompting with Informative Interior Points](https://arxiv.org/abs/2605.26689) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GRTO**: [GRTO: Group Relative Tool Optimization for Referring Segmentation](https://arxiv.org/abs/2605.23500) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VASA**: [Vision Harnessing Agent for Open Ad-hoc Segmentation](https://arxiv.org/abs/2605.19410) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Wayne2Wang/VASA)
- **IC-Seg**: [Don't Guess, Just Ask: Resolving Ambiguity in Referring Segmentation via Multi-turn Clarification](https://arxiv.org/abs/2605.17531) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/iSEE-Laboratory/IC-Seg)
- **Seg-Agent**: [Seg-Agent: Test-Time Multimodal Reasoning for Training-Free Language-Guided Segmentation](https://arxiv.org/abs/2605.12953) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SAKE**: [SAKE: Self-aware Knowledge Exploitation-Exploration for Grounded Multimodal Named Entity Recognition](https://arxiv.org/abs/2604.20146) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ROSE / NEST**: [ROSE: Retrieval-Oriented Segmentation Enhancement](https://arxiv.org/abs/2604.14147) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **Tarot-SAM3**: [Tarot-SAM3: Training-free SAM3 for Any Referring Expression Segmentation](https://arxiv.org/abs/2604.07916) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SGREC**: [Interpretable Zero-shot Referring Expression Comprehension with Query-driven Scene Graphs](https://arxiv.org/abs/2603.25004) ![TMM 2026](https://img.shields.io/badge/TMM_2026-1F3A5F)
- **Chain-of-Caption**: [Chain-of-Caption: Training-free improvement of multimodal large language model on referring expression comprehension](https://arxiv.org/abs/2602.08211) ![ICASSP 2026](https://img.shields.io/badge/ICASSP_2026-1F3A5F)
- **Seg-ReSearch**: [Seg-ReSearch: Segmentation with Interleaved Reasoning and External Search](https://arxiv.org/abs/2602.04454) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/iSEE-Laboratory/Seg-ReSearch)
- **CoT-Seg**: [CoT-Seg: Rethinking Segmentation with Chain-of-Thought Reasoning and Self-Correction](https://arxiv.org/abs/2601.17420) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ResAgent**: [ResAgent: Entropy-based Prior Point Discovery and Visual Reasoning for Referring Expression Segmentation](https://arxiv.org/abs/2601.16394) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VIRO**: [VIRO: Robust and Efficient Neuro-Symbolic Reasoning with Verification for Referring Expression Comprehension](https://arxiv.org/abs/2601.12781) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **EVOL-SAM3**: [Evolving, Not Training: Zero-Shot Reasoning Segmentation via Evolutionary Prompting](https://arxiv.org/abs/2512.24702) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/AHideoKuzeA/Evol-SAM3)
- **RSAgent**: [RSAgent: Learning to Reason and Act for Text-Guided Segmentation via Multi-Turn Tool Invocations](https://arxiv.org/abs/2512.24023) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **GroundingAgent**: [Connecting the Dots: Training-Free Visual Grounding via Agentic Reasoning](https://arxiv.org/abs/2511.19516) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **VLM True/False REC**: [Zero-Shot Referring Expression Comprehension via Vison-Language True/False Verification](https://arxiv.org/abs/2509.09958) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DRISHTIKON**: [DRISHTIKON: Visual Grounding at Multiple Granularities in Documents](https://arxiv.org/abs/2506.21316) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DTwinSeger**: [Decoupling the Image Perception and Multimodal Reasoning for Reasoning Segmentation with Digital Twin Representations](https://arxiv.org/abs/2506.07943) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RSVP**: [RSVP: Reasoning Segmentation via Visual Prompting and Multi-modal Chain-of-Thought](https://arxiv.org/abs/2506.04277) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F)
- **RESAnything**: [RESAnything: Attribute Prompting for Arbitrary Referring Segmentation](https://arxiv.org/abs/2505.02867) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **LGD**: [LGD: Leveraging Generative Descriptions for Zero-Shot Referring Image Segmentation](https://arxiv.org/abs/2504.14467) ![Pattern Recognition 2025](https://img.shields.io/badge/Pattern_Recognition_2025-1F3A5F)
- **SegAgent**: [SegAgent: Exploring Pixel Understanding Capabilities in MLLMs by Imitating Human Annotator Trajectories](https://arxiv.org/abs/2503.08625) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/aim-uofa/SegAgent)
- **ThinkFirst**: [Think Before You Segment: High-Quality Reasoning Segmentation with GPT Chain of Thoughts](https://arxiv.org/abs/2503.07503) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **FLORA**: [FLORA: Formal Language Model Enables Robust Training-free Zero-shot Object Referring Analysis](https://arxiv.org/abs/2501.09887) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **VITRON**: [Vitron: A Unified Pixel-level Vision LLM for Understanding, Generating, Segmenting, Editing](https://arxiv.org/abs/2412.19806) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **LLM-wrapper**: [LLM-wrapper: Black-Box Semantic-Aware Adaptation of Vision-Language Models for Referring Expression Comprehension](https://arxiv.org/abs/2409.11919) ![ICLR 2024](https://img.shields.io/badge/ICLR_2024-1F3A5F) [[code]](https://github.com/valeoai/LLM_wrapper)
- **ProMaC**: [Leveraging Hallucinations to Reduce Manual Prompt Dependency in Promptable Segmentation](https://arxiv.org/abs/2408.15205) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **FaST**: [Visual Agents as Fast and Slow Thinkers](https://arxiv.org/abs/2408.08862) ![ICLR 2024](https://img.shields.io/badge/ICLR_2024-1F3A5F)
- **LLM-Optic**: [LLM-Optic: Unveiling the Capabilities of Large Language Models for Universal Visual Grounding](https://arxiv.org/abs/2405.17104) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **Structural-similarity REC**: [Zero-shot Referring Expression Comprehension via Structural Similarity Between Images and Captions](https://arxiv.org/abs/2311.17048) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/Show-han/Zeroshot_REC)
- **SoM**: [Set-of-Mark Prompting Unleashes Extraordinary Visual Grounding in GPT-4V](https://arxiv.org/abs/2310.11441) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)

</details>

<details open><summary><b>Video</b> (20)</summary>

- **Dual-Agent**: [When Trackers Fail: VLM-Guided Verification and Recovery for Robust Video Object Segmentation](https://arxiv.org/abs/2610.15929) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **OPERA**: [OPERA: A Unified Omnimodal Progressive Spatio-Temporal Reasoning Agent for Referring Video Segmentation](https://arxiv.org/abs/2609.33338) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **YesTrack**: [YesTrack: Referring Multi-Object Tracking via MLLM-based Yes/No Verification](https://arxiv.org/abs/2609.02318) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/ggbondrighthere24/YesTrack)
- **Key-Frame SAM3**: [Key-Frame Reasoning with SAM3: Third Place Solution for the MeViS-Text Track of the 8th LSVOS Challenge](https://arxiv.org/abs/2608.17279) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SSUPER**: [Multi-Agent Target-Existence Verification and Learned Mask Geometry Refinement: Winning Report of the MeViS-Text Track at the 8th LSVOS Challenge 2026](https://arxiv.org/abs/2608.11458) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ReflexTrack**: [ReflexTrack: A Feedback-Driven Agent for Training-Free Referring Video Object Segmentation](https://arxiv.org/abs/2607.24098) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VideoSeeker**: [VideoSeeker: Incentivizing Instance-level Video Understanding via Native Agentic Tool Invocation](https://arxiv.org/abs/2605.16079) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Two-Pass VLM Grounding**: [Two-Pass Zero-Shot Temporal-Spatial Grounding of Rare Traffic Events in Surveillance Video](https://arxiv.org/abs/2605.01512) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **MLLMs+SAM3 MeViS winner**: [The 1st Winner for 5th PVUW MeViS-Text Challenge: Strong MLLMs Meet SAM3 for Referring Video Object Segmentation](https://arxiv.org/abs/2604.00404) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/Moujuruo/MeViSv2_Track_Solution_2026)
- **AgentRVOS**: [AgentRVOS: Reasoning over Object Tracks for Zero-Shot Referring Video Object Segmentation](https://arxiv.org/abs/2603.23489) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SDAM**: [Training-Free Spatio-temporal Decoupled Reasoning Video Segmentation with Adaptive Object Memory](https://arxiv.org/abs/2603.01545) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **ASTG**: [Agentic Spatio-Temporal Grounding via Collaborative Reasoning](https://arxiv.org/abs/2602.13313) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Refer-Agent**: [Refer-Agent: A Collaborative Multi-Agent System with Reasoning and Reflection for Referring Video Object Segmentation](https://arxiv.org/abs/2602.03595) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/iSEE-Laboratory/Refer-Agent)
- **PARSE-VOS**: [Unleashing Hierarchical Reasoning: An LLM-Driven Framework for Training-Free Referring Video Object Segmentation](https://arxiv.org/abs/2509.05751) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **Multi-Modal Agent**: [Towards Agentic AI for Multimodal-Guided Video Object Segmentation](https://arxiv.org/abs/2508.10572) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **CoT-RVS**: [CoT-RVS: Zero-Shot Chain-of-Thought Reasoning Segmentation for Videos](https://arxiv.org/abs/2505.18561) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://github.com/DanielSHKao/CoT-RVS)
- **ReferGPT**: [ReferGPT: Towards Zero-Shot Referring Multi-Object Tracking](https://arxiv.org/abs/2504.09195) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/Tzoulio/ReferGPT)
- **JIT digital twin RS**: [Online Reasoning Video Segmentation with Just-in-Time Digital Twins](https://arxiv.org/abs/2503.21056) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **AL-Ref-SAM 2**: [Unleashing the Temporal-Spatial Reasoning Capacity of GPT for Training-Free Audio and Language Referenced Video Object Segmentation](https://arxiv.org/abs/2408.15876) ![AAAI 2024](https://img.shields.io/badge/AAAI_2024-1F3A5F) [[code]](https://github.com/appletea233/AL-Ref-SAM2)
- **PG-Video-LLaVA**: [PG-Video-LLaVA: Pixel Grounding Large Video-Language Models](https://arxiv.org/abs/2311.13435) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/mbzuai-oryx/Video-LLaVA)

</details>

<details><summary><b>3D</b> (43)</summary>

- **DACA**: [DACA: Dual-Anchor Collaborative Agent for Zero-Shot 3D Visual Grounding](https://arxiv.org/abs/2611.25722) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/liujia99/DACA)
- **SplatScout**: [SplatScout: Query-Driven Part-Level Referring Segmentation in Gaussian Scenes](https://arxiv.org/abs/2610.37098) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/kaust-violab/SplatScout)
- **ReferGaussian**: [R4DGS: Referring Segmentation in 4D Gaussian Splatting](https://arxiv.org/abs/2610.30326) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **M3SunAgent**: [M3SunAgent: Monocular 3D Spatial Understanding Agent for Metric Depth Estimation and 3D Visual Grounding](https://arxiv.org/abs/2610.07982) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CitySTAR**: [CitySTAR: Structured and Topology-Aware Reasoning for Open-Vocabulary Urban 3D Grounding](https://arxiv.org/abs/2609.19911) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **IVSGround**: [Where to Look Matters: Learning Influential Views for VLM-based 3D Visual Grounding](https://arxiv.org/abs/2609.04741) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **DSSR-3D**: [DSSR-3D: Decoupled Reasoning for View-Dependent Referring in 3D Gaussians](https://arxiv.org/abs/2610.00040) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ThinkAfford**: [ThinkAfford: Affordance-Centric Reasoning for Fine-Grained 3D Grounding in Cluttered Scenes](https://arxiv.org/abs/2608.10981) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TDVR**: [TDVR: Joint Text Disambiguation and Viewpoint Reasoning for Zero-Shot 3D Visual Grounding](https://arxiv.org/abs/2608.03763) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **GuideGround**: [GuideGround: VLM-guided Semantic Understanding and Viewpoint-aware Reasoning for 3D Visual Grounding](https://arxiv.org/abs/2608.00518) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PruneGround**: [PruneGround: Plug-and-play Spatial Pruning for 3D Visual Grounding](https://arxiv.org/abs/2606.31148) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/leduckhai/PruneGround)
- **SATURN**: [SATURN: Symbolic Spatial Reasoning for Multi-Perspective Grounding](https://arxiv.org/abs/2606.22694) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **SceneGraphGrounder**: [SceneGraphGrounder: Zero-Shot 3D Visual Grounding via Structured Scene Graph Matching](https://arxiv.org/abs/2605.21788) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MCM-VG**: [Multiple Consistent 2D-3D Mappings for Robust Zero-Shot 3D Visual Grounding](https://arxiv.org/abs/2604.26261) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MAG-3D**: [MAG-3D: Multi-Agent Grounded Reasoning for 3D Understanding](https://arxiv.org/abs/2604.09167) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TAB**: [Think, Act, Build: An Agentic Framework with Vision Language Models for Zero-Shot 3D Visual Grounding](https://arxiv.org/abs/2604.00528) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **VLM-Loc**: [VLM-Loc: Localization in Point Cloud Maps via Vision-Language Models](https://arxiv.org/abs/2603.09826) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/MCG-NKU/nku-3d-vision)
- **UniGround**: [UniGround: Universal 3D Visual Grounding via Training-Free Scene Parsing](https://arxiv.org/abs/2603.08131) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Z3D**: [Z3D: Zero-Shot 3D Visual Grounding from Images](https://arxiv.org/abs/2602.03361) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F) [[code]](https://github.com/col14m/z3d)
- **OpenVoxel**: [OpenVoxel: Training-Free Grouping and Captioning Voxels for Open-Vocabulary 3D Scene Understanding](https://arxiv.org/abs/2601.09575) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **OpenGround**: [OpenGround: Planning-based Online Perception for Open-World 3D Visual Grounding](https://arxiv.org/abs/2512.23020) ![ECCV 2025](https://img.shields.io/badge/ECCV_2025-1F3A5F)
- **PanoGrounder**: [PanoGrounder: Bridging 2D and 3D with Panoramic Scene Representations for VLM-based 3D Visual Grounding](https://arxiv.org/abs/2512.20907) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **View-on-Graph (VoG)**: [View-on-Graph: Zero-shot 3D Visual Grounding via Vision-Language Reasoning on Scene Graphs](https://arxiv.org/abs/2512.09215) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F)
- **REALM**: [REALM: An MLLM-Agent Framework for Open World 3D Reasoning Segmentation and Editing on Gaussian Splatting](https://arxiv.org/abs/2510.16410) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **SeqVLM**: [SeqVLM: Proposal-Guided Multi-View Sequences Reasoning via VLM for Zero-Shot 3D Visual Grounding](https://arxiv.org/abs/2508.20758) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F) [[code]](https://github.com/JiawLin/SeqVLM)
- **OVIGo-3DHSG**: [Open-Vocabulary Indoor Object Grounding with 3D Hierarchical Scene Graph](https://arxiv.org/abs/2507.12123) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/linukc/OVIGo-3DHSG)
- **SpatialReasoner**: [A Neural Representation Framework with LLM-Driven Spatial Reasoning for Open-Vocabulary 3D Visual Grounding](https://arxiv.org/abs/2507.06719) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **SPAZER**: [SPAZER: Spatial-Semantic Progressive Reasoning Agent for Zero-shot 3D Visual Grounding](https://arxiv.org/abs/2506.21924) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **SeeGround-ext**: [Zero-Shot 3D Visual Grounding from Vision-Language Models](https://arxiv.org/abs/2505.22429) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **SORT3D**: [SORT3D: Spatial Object-centric Reasoning Toolbox for Zero-Shot 3D Grounding Using Large Language Models](https://arxiv.org/abs/2504.18684) ![IROS 2025](https://img.shields.io/badge/IROS_2025-1F3A5F) [[code]](https://github.com/nzantout/SORT3D)
- **ReasonGrounder**: [ReasonGrounder: LVLM-Guided Hierarchical Feature Splatting for Open-Vocabulary 3D Visual Grounding and Reasoning](https://arxiv.org/abs/2503.23297) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **3DAxisPrompt**: [3DAxisPrompt: Promoting the 3D Grounding and Reasoning in GPT-4o](https://arxiv.org/abs/2503.13185) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **LaSP**: [Language-to-Space Programming for Training-Free 3D Visual Grounding](https://arxiv.org/abs/2502.01401) ![EMNLP 2025](https://img.shields.io/badge/EMNLP_2025-1F3A5F)
- **SeeGround**: [SeeGround: See and Ground for Zero-Shot Open-Vocabulary 3D Visual Grounding](https://arxiv.org/abs/2412.04383) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **GREAT**: [GREAT: Geometry-Intention Collaborative Inference for Open-Vocabulary 3D Object Affordance Grounding](https://arxiv.org/abs/2411.19626) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/yawen-shao/GREAT_code)
- **Fun3DU**: [Functionality understanding and segmentation in 3D scenes](https://arxiv.org/abs/2411.16310) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **CSVG**: [Solving Zero-Shot 3D Visual Grounding as Constraint Satisfaction Problems](https://arxiv.org/abs/2411.14594) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **VLM-Grounder**: [VLM-Grounder: A VLM Agent for Zero-Shot 3D Visual Grounding](https://arxiv.org/abs/2410.13860) ![CoRL 2024](https://img.shields.io/badge/CoRL_2024-1F3A5F) [[code]](https://github.com/OpenRobotLab/VLM-Grounder)
- **BBQ**: [Beyond Bare Queries: Open-Vocabulary Object Grounding with 3D Scene Graph](https://arxiv.org/abs/2406.07113) ![ICRA 2024](https://img.shields.io/badge/ICRA_2024-1F3A5F)
- **Reasoning3D**: [Reasoning3D -- Grounding and Reasoning in 3D: Fine-Grained Zero-Shot Open-Vocabulary 3D Reasoning Part Segmentation via Large Vision-Language Models](https://arxiv.org/abs/2405.19326) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **Transcrib3D**: [Transcrib3D: 3D Referring Expression Resolution through Large Language Models](https://arxiv.org/abs/2404.19221) ![IROS 2024](https://img.shields.io/badge/IROS_2024-1F3A5F)
- **ZSVG3D**: [Visual Programming for Zero-shot Open-Vocabulary 3D Visual Grounding](https://arxiv.org/abs/2311.15383) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **LLM-Grounder**: [LLM-Grounder: Open-Vocabulary 3D Visual Grounding with Large Language Model as an Agent](https://arxiv.org/abs/2309.12311) ![ICRA 2023](https://img.shields.io/badge/ICRA_2023-1F3A5F)

</details>

<details><summary><b>Audio–Visual</b> (5)</summary>

- **MLLM-Assisted Audio VOS**: [MLLM-Assisted Audio VOS: A 3rd Place Report for the MeViS-Audio Track, 8th LSVOS Challenge](https://arxiv.org/abs/2608.23234) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **APRVOS**: [APRVOS: 1st Place Winner of 5th PVUW MeViS-Audio Track](https://arxiv.org/abs/2604.18665) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MAR3**: [MAR3: Multi-Agent Recognition, Reasoning, and Reflection for Reference Audio-Visual Segmentation](https://arxiv.org/abs/2603.27706) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **TGS-Agent**: [Think Before You Segment: An Object-aware Reasoning Agent for Referring Audio-Visual Segmentation](https://arxiv.org/abs/2508.04418) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F) [[code]](https://github.com/jasongief/TGS-Agent)
- **OpenAVS**: [OpenAVS: Training-Free Open-Vocabulary Audio Visual Segmentation with Foundational Models](https://arxiv.org/abs/2505.01448) ![ICME 2026](https://img.shields.io/badge/ICME_2026-1F3A5F)

</details>

<details><summary><b>GUI</b> (10)</summary>

- **GroundCascade**: [GroundCascade: Selective Second Opinions for GUI Grounding](https://arxiv.org/abs/2611.13177) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MHVF**: [MHVF: Training-Free GUI Grounding via Verification-Guided Multi-Hypothesis Search](https://arxiv.org/abs/2610.17792) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GUI-Lens**: [GUI-Lens: Enabling Precise GUI Grounding for Off-the-Shelf VLMs via Coarse-to-Fine Cropping](https://arxiv.org/abs/2608.03270) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/wangshirong123/GUI-Lens)
- **DRS-GUI**: [DRS-GUI: Dynamic Region Search for Training-Free GUI Grounding](https://arxiv.org/abs/2605.15542) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **BAMI**: [BAMI: Training-Free Bias Mitigation in GUI Grounding](https://arxiv.org/abs/2605.06664) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/Neur-IO/BAMI)
- **Chain-of-Ground**: [Chain-of-Ground: Improving GUI Grounding via Iterative Reasoning and Reference Feedback](https://arxiv.org/abs/2512.01979) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **GMS**: [Generalist Scanner Meets Specialist Locator: A Synergistic Coarse-to-Fine Framework for Robust GUI Grounding](https://arxiv.org/abs/2509.24133) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **GTA1**: [GTA1: GUI Test-time Scaling Agent](https://arxiv.org/abs/2507.05791) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F)
- **GUI-Bee**: [GUI-Bee: Align GUI Action Grounding to Novel Environments via Autonomous Exploration](https://arxiv.org/abs/2501.13896) ![EMNLP 2025](https://img.shields.io/badge/EMNLP_2025-1F3A5F)
- **Tree-of-Lens**: [Read Anywhere Pointed: Layout-aware GUI Screen Reading with Tree-of-Lens Grounding](https://arxiv.org/abs/2406.19263) ![EMNLP 2024](https://img.shields.io/badge/EMNLP_2024-1F3A5F)

</details>

<details><summary><b>Remote Sensing</b> (3)</summary>

- **GeoSelect**: [GeoSelect: Spatial-Program Execution for Training-Free Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2607.03869) ![TGRS 2026](https://img.shields.io/badge/TGRS_2026-1F3A5F) [[code]](https://github.com/Avalon-S/GeoSelect)
- **DiffuSAM**: [DiffuSAM: Diffusion Guided Zero-Shot Object Grounding for Remote Sensing Imagery](https://arxiv.org/abs/2604.18201) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F)
- **Training-free RS seg**: [Enabling Training-Free Text-Based Remote Sensing Segmentation](https://arxiv.org/abs/2602.17799) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/josesosajs/trainfree-rs-segmentation)

</details>

<details><summary><b>Medical</b> (5)</summary>

- **nnInteractive Agent**: [nnInteractive Agent: General-Purpose AI Agents as 3D Image Annotators](https://arxiv.org/abs/2610.31080) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/MIC-DKFZ/nninteractive-agent)
- **EgoMed-Agent**: [Understanding From Human Perspective: A Multi-agent System for Interactive Egocentric Medical Image Segmentation](https://arxiv.org/abs/2607.17341) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/wdyyyyyy/EgoMed-Agent)
- **IR-SIS**: [VLM-Guided Iterative Refinement for Surgical Image Segmentation with Foundation Models](https://arxiv.org/abs/2602.09252) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **IBISAgent**: [IBISAgent: Reinforcing Pixel-Level Visual Reasoning in MLLMs for Universal Biomedical Object Referring and Segmentation](https://arxiv.org/abs/2601.03054) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **ORDiRS**: [Operating Room Workflow Analysis via Reasoning Segmentation over Digital Twins](https://arxiv.org/abs/2503.21054) ![MICCAI 2025](https://img.shields.io/badge/MICCAI_2025-1F3A5F)

</details>

<details><summary><b>Embodied</b> (7)</summary>

- **Surrogate Uncertainty**: [Surrogate Uncertainty for Black-box Visual Grounding](https://arxiv.org/abs/2610.39798) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PanoSeeker / APRS**: [Seek to Segment: Active Perception for Panoramic Referring Segmentation](https://arxiv.org/abs/2607.02497) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **Bimanual Affordance VLM**: [Task-Aware Bimanual Affordance Prediction via VLM-Guided Semantic-Geometric Reasoning](https://arxiv.org/abs/2604.08726) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Pointing-Based Object Recognition**: [Pointing-Based Object Recognition](https://arxiv.org/abs/2603.15403) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **C2F-Space**: [C2F-Space: Coarse-to-Fine Space Grounding for Spatial Instructions using Vision-Language Models](https://arxiv.org/abs/2511.15333) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **OpenMap**: [OpenMap: Instruction Grounding via Open-Vocabulary Visual-Language Mapping](https://arxiv.org/abs/2508.01723) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **OVAL-Prompt**: [OVAL-Prompt: Open-Vocabulary Affordance Localization for Robot Manipulation through LLM Affordance-Grounding](https://arxiv.org/abs/2404.11000) ![ICRA 2024](https://img.shields.io/badge/ICRA_2024-1F3A5F)

</details>

<details><summary><b>General</b> (1)</summary>

- **FastReasonSeg**: [Fast Reasoning Segmentation for Images and Videos](https://arxiv.org/abs/2511.12368) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)

</details>

### 🎯 Training & Inference (Learn, Loop)

#### Reward Training & Active Perception
*RL with verifiable geometric rewards; zoom, seek and look-again policies.*

<details open><summary><b>Image</b> (49)</summary>

- **Faithful TwI**: [Learning to Think with Images Faithfully via Adaptive Data Selection](https://arxiv.org/abs/2611.26199) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **LogT**: [LogT: Logically Think with Images for Visual Search](https://arxiv.org/abs/2611.19200) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **HISD**: [Hint-Informed Self-Distillation for Reasoning Segmentation](https://arxiv.org/abs/2611.14931) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OPO**: [Learning Where to Look: Observation Policy Optimization for Thinking with Images](https://arxiv.org/abs/2611.04943) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/Yann0122/Observation-Policy-Optimization)
- **TCA**: [Think, Compress, Answer: Reinforcement Learning for Multimodal Grounding via Reasoning Compression](https://arxiv.org/abs/2610.25640) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **IRSTD-Agent**: [IRSTD-Agent: Agentic Infrared Small Target Detection via Zoom-Guided Interaction Learning](https://arxiv.org/abs/2610.05342) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MG-Thinker**: [MG-Thinker: Bi-Axial Self-Reflection for Multi-Image Reasoning Grounding](https://arxiv.org/abs/2609.37374) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PointRL**: [PointRL: Learning Point-Level Vision-Language Grounding from Verifiable Annotation Evidence](https://arxiv.org/abs/2608.25299) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RC-GRPO**: [Teaching MLLMs to Say No: Generalized Referring Expression Comprehension via Refusal Calibrated GRPO](https://arxiv.org/abs/2608.04698) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WeedExpert-R1**: [WeedExpert-R1: Incentivizing Botanical Reasoning in MLLMs with Reinforcement Learning for Precision Weed Grounding](https://arxiv.org/abs/2607.16492) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OP-HRG**: [Reasoning-Guided Part-Level Visual Grounding via Reinforcement Learning](https://arxiv.org/abs/2607.15374) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **CycleGRPO**: [Actor as Its Own Critic: Unifying Region Understanding and Localization via CycleGRPO](https://arxiv.org/abs/2607.11581) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/devinxzhang/CycleGRPO)
- **SegAnswer**: [Segmentation before Answering: Pixel Grounding for MLLM Visual Reasoning](https://arxiv.org/abs/2607.05798) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Thinking with Visual Grounding**: [Thinking with Visual Grounding](https://arxiv.org/abs/2606.16122) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **L2L**: [Learning to Label: A Reinforced Self-Evolving Framework for Semi-supervised Referring Expression Segmentation](https://arxiv.org/abs/2605.28239) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ConceptSeg-R1**: [ConceptSeg-R1: Segment Any Concept via Meta-Reinforcement Learning](https://arxiv.org/abs/2605.20385) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Group Revision**: [From Failure to Feedback: Group Revision Unlocks Hard Cases in Object-Level Grounding](https://arxiv.org/abs/2605.15951) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/yyliu01/GroupRevision)
- **PFlowNet**: [Perceptual Flow Network for Visually Grounded Reasoning](https://arxiv.org/abs/2605.02730) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F)
- **CGC**: [CGC: Compositional Grounded Contrast for Fine-Grained Multi-Image Understanding](https://arxiv.org/abs/2604.22498) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **TTSP**: [Test-time Scaling over Perception: Resolving the Grounding Paradox in Thinking with Images](https://arxiv.org/abs/2604.11025) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WISE**: [Efficient Reasoning via Thought Compression for Language Segmentation](https://arxiv.org/abs/2604.02040) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/mrazhou/WISE)
- **Information Gap cropping**: [Learning to Focus and Precise Cropping: A Reinforcement Learning Framework with Information Gaps and Grounding Loss for MLLMs](https://arxiv.org/abs/2603.27494) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/XuanPu-Z/LFPC)
- **StAR**: [StAR: Segment Anything Reasoner](https://arxiv.org/abs/2603.14382) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/ysj9909/StAR)
- **DPAD**: [Discriminative Perception via Anchored Description for Reasoning Segmentation](https://arxiv.org/abs/2603.04002) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/mrazhou/DPAD)
- **NV-CoT**: [Thinking with Images as Continuous Actions: Numerical Visual Chain-of-Thought](https://arxiv.org/abs/2602.23959) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **Dr. Seg**: [Dr. Seg: Revisiting GRPO Training for Visual Large Language Models through Perception-Oriented Design](https://arxiv.org/abs/2603.00152) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/eVI-group-SCU/Dr-Seg)
- **TikArt**: [TikArt: Stabilizing Aperture-Guided Fine-Grained Visual Reasoning with Reinforcement Learning](https://arxiv.org/abs/2602.14482) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GenSeg-R1**: [GenSeg-R1: RL-Driven Vision-Language Grounding for Fine-Grained Referring Segmentation](https://arxiv.org/abs/2602.09701) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MCR**: [Beyond Unimodal Shortcuts: MLLMs as Cross-Modal Reasoners for Grounded Named Entity Recognition](https://arxiv.org/abs/2602.04486) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F)
- **DR2Seg**: [DR$^2$Seg: Decomposed Two-Stage Rollouts for Efficient Reasoning Segmentation in Multimodal Large Language Models](https://arxiv.org/abs/2601.09981) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DRIM**: [Deep But Reliable: Advancing Multi-turn Reasoning for Thinking with Images](https://arxiv.org/abs/2512.17306) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ECVGPO**: [The Role of Entropy in Visual Grounding: Analysis and Optimization](https://arxiv.org/abs/2512.06726) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **CuRPO**: [Start Small, Think Big: Curriculum-based Relative Policy Optimization for Visual Grounding](https://arxiv.org/abs/2511.13924) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F) [[code]](https://github.com/qyoung-yan/CuRPO)
- **DT-R1**: [Constructing and Interpreting Digital Twin Representations for Visual Reasoning via Reinforcement Learning](https://arxiv.org/abs/2511.12365) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Poivre**: [Poivre: Self-Refining Visual Pointing with Reinforcement Learning](https://arxiv.org/abs/2509.23746) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DeFacto**: [DeFacto: Counterfactual Thinking with Images for Enforcing Evidence-Grounded and Faithful Reasoning](https://arxiv.org/abs/2509.20912) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **LENS**: [LENS: Learning to Segment Anything with Unified Reinforced Reasoning](https://arxiv.org/abs/2508.14153) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F) [[code]](https://github.com/hustvl/LENS)
- **Seg-R1**: [Seg-R1: Segmentation Can Be Surprisingly Simple with Reinforcement Learning](https://arxiv.org/abs/2506.22624) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **VGR**: [VGR: Visual Grounded Reasoning](https://arxiv.org/abs/2506.11991) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F)
- **PixelThink**: [PixelThink: Towards Efficient Chain-of-Pixel Reasoning](https://arxiv.org/abs/2505.23727) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **SAM-R1**: [SAM-R1: Leveraging SAM for Reward Feedback in Multimodal Segmentation via Reinforcement Learning](https://arxiv.org/abs/2505.22596) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **GRIT**: [GRIT: Teaching MLLMs to Think with Images](https://arxiv.org/abs/2505.15879) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **DeepEyes**: [DeepEyes: Incentivizing "Thinking with Images" via Reinforcement Learning](https://arxiv.org/abs/2505.14362) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/Visual-Agent/DeepEyes)
- **UniVG-R1**: [UniVG-R1: Reasoning Guided Universal Visual Grounding with Reinforcement Learning](https://arxiv.org/abs/2505.14231) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **VisionReasoner**: [VisionReasoner: Unified Reasoning-Integrated Visual Perception via Reinforcement Learning](https://arxiv.org/abs/2505.12081) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F)
- **VLM-R1**: [VLM-R1: A Stable and Generalizable R1-style Large Vision-Language Model](https://arxiv.org/abs/2504.07615) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Perception-R1**: [Perception-R1: Pioneering Perception Policy with Reinforcement Learning](https://arxiv.org/abs/2504.07954) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/linkangheng/PR1)
- **KARL**: [KARL: Knowledge-Aware Reasoning and Reinforcement Learning for Knowledge-Intensive Visual Grounding](https://arxiv.org/abs/2503.12797) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/thunlp/KARL)
- **Seg-Zero**: [Seg-Zero: Reasoning-Chain Guided Segmentation via Cognitive Reinforcement](https://arxiv.org/abs/2503.06520) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)

</details>

<details open><summary><b>Video</b> (14)</summary>

- **Open-o3-Video-v2**: [Open-o3-Video-v2: Seek, Ground, and Reason with Verifiable Spatio-Temporal Evidence](https://arxiv.org/abs/2610.17656) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **FeVOS**: [FeVOS: Foresight Expression Video Object Segmentation](https://arxiv.org/abs/2606.25585) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **SER**: [SER: Learning to Ground Video Reasoning with Semantic Evidence Rewards](https://arxiv.org/abs/2606.24726) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VideoSEG-O3**: [VideoSEG-O3: A Multi-turn Reinforcement Learning Framework for Reasoning Video Object Segmentation](https://arxiv.org/abs/2606.06819) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/Dmmm1997/VideoSEG-O3)
- **RCoT-Seg**: [RCoT-Seg: Reinforced Chain-of-Thought for Video Reasoning and Segmentation](https://arxiv.org/abs/2605.07334) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/Victor-wjw/RCoT-Seg)
- **Chain-of-Glimpse**: [Chain-of-Glimpse: Search-Guided Progressive Object-Grounded Reasoning for Video Understanding](https://arxiv.org/abs/2604.14692) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VisionCoach**: [VisionCoach: Reinforcing Grounded Video Reasoning via Visual-Perception Prompting](https://arxiv.org/abs/2603.14659) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **STVG-R1**: [STVG-R1: Incentivizing Instance-Level Reasoning and Grounding in Videos via Reinforcement Learning](https://arxiv.org/abs/2602.11730) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F)
- **ReVSeg**: [ReVSeg: Incentivizing the Reasoning Chain for Video Segmentation with Reinforcement Learning](https://arxiv.org/abs/2512.02835) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **STVG-o1**: [Thinking With Bounding Boxes: Enhancing Spatio-Temporal Video Grounding via Reinforcement Fine-Tuning](https://arxiv.org/abs/2511.21375) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **VideoSeg-R1**: [VideoSeg-R1:Reasoning Video Object Segmentation via Reinforcement Learning](https://arxiv.org/abs/2511.16077) ![AAAI 2025](https://img.shields.io/badge/AAAI_2025-1F3A5F) [[code]](https://github.com/euyis1019/VideoSeg-R1)
- **Open-o3-Video**: [Open-o3-Video: Grounded Video Reasoning with Explicit Spatio-Temporal Evidence](https://arxiv.org/abs/2510.20579) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Veason-R1**: [Reinforcing Video Reasoning Segmentation to Think Before It Segments](https://arxiv.org/abs/2508.11538) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **Omni-R1**: [Omni-R1: Reinforcement Learning for Omnimodal Reasoning via Two-System Collaboration](https://arxiv.org/abs/2505.20256) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)

</details>

<details><summary><b>3D</b> (3)</summary>

- **CoordRefer**: [CoordRefer: Coordinate-Aware 3D Visual Grounding from Multiview Images](https://arxiv.org/abs/2608.05569) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **UniFunc3D**: [UniFunc3D: Unified Active Spatial-Temporal Grounding for 3D Affordance Segmentation](https://arxiv.org/abs/2603.23478) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **Scene-R1**: [Scene-R1: Video-Grounded Large Language Models for 3D Scene Reasoning with Lightweight Annotations](https://arxiv.org/abs/2506.17545) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/819346675/Scene-R1)

</details>

<details><summary><b>Audio–Visual</b> (1)</summary>

- **AURORA**: [AURORA:Augmented Understanding via Structured Reasoning and Reinforcement Learning for Reference Audio-Visual Segmentation](https://arxiv.org/abs/2508.02149) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F) [[code]](https://github.com/Sssssuperior/AURORA)

</details>

<details><summary><b>GUI</b> (30)</summary>

- **LBS**: [Learning to Look Beyond Screens: Transferable Visual Observation from GUI Grounding](https://arxiv.org/abs/2610.37093) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/inclusionAI/UI-Venus)
- **AdaGround**: [AdaGround: Token-Normalized Adaptive Zooming with Verifier-in-the-Loop Refinement for GUI Grounding](https://arxiv.org/abs/2610.36874) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/bcwang-sjtu/AdaGround)
- **PreView**: [PreView: Enhancing GUI Grounding with Preprocessed Views and Cues](https://arxiv.org/abs/2610.33645) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RankGround**: [RankGround: Efficient High-Resolution GUI Grounding via Lightweight Reranker-Guided Crop Selection](https://arxiv.org/abs/2609.18690) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **WinDOM / SFD**: [WinDOM: Self-Family Distillation for Small-Model GUI Grounding](https://arxiv.org/abs/2606.25964) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VISTA**: [VISTA: View-Consistent Self-Verified Training for GUI Grounding](https://arxiv.org/abs/2606.14579) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GUI-C2**: [GUI-C$^2$: Coarse-to-Fine GUI Grounding via Difficulty-Aware Reinforcement Learning](https://arxiv.org/abs/2605.30884) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AutoFocus**: [AutoFocus: Uncertainty-Aware Active Visual Search for GUI Grounding](https://arxiv.org/abs/2605.02630) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Propose-then-Critic**: [Measure Twice, Click Once: Co-evolving Proposer and Visual Critic via Reinforcement Learning for GUI Grounding](https://arxiv.org/abs/2604.21268) ![ACL 2026](https://img.shields.io/badge/ACL_2026-1F3A5F)
- **UI-Zoomer**: [UI-Zoomer: Uncertainty-Driven Adaptive Zoom-In for GUI Grounding](https://arxiv.org/abs/2604.14113) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ZJU-REAL/UI-Zoomer)
- **AdaZoom-GUI**: [AdaZoom-GUI: Adaptive Zoom-based GUI Grounding with Instruction Refinement](https://arxiv.org/abs/2603.17441) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ZoomUI**: [Zoom to Essence: Trainless GUI Grounding by Inferring upon Interface Elements](https://arxiv.org/abs/2603.14448) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GUI-Eyes**: [GUI-Eyes: Tool-Augmented Perception for Visual Grounding in GUI Agents](https://arxiv.org/abs/2601.09770) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **MVP**: [MVP: Multiple View Prediction Improves GUI Grounding](https://arxiv.org/abs/2512.08529) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/ZJUSCL/MVP)
- **ZoomClick**: [Zoom in, Click out: Unlocking and Evaluating the Potential of Zooming for GUI Grounding](https://arxiv.org/abs/2512.05941) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Princeton-AI2-Lab/ZoomClick)
- **HyperClick**: [Enhancing Trustworthy GUI Grounding via Self-Critiqued Reinforcement Learning](https://arxiv.org/abs/2510.27266) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **UI-Ins**: [UI-Ins: Enhancing GUI Grounding with Multi-Perspective Instruction-as-Reasoning](https://arxiv.org/abs/2510.20286) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/alibaba/UI-Ins)
- **GUI-Spotlight**: [\textsc{GUI-Spotlight}: Adaptive Iterative Focus Refinement for Enhanced GUI Visual Grounding](https://arxiv.org/abs/2510.04039) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **GUI-Cursor**: [Learning GUI Grounding with Spatial Reasoning from Visual Feedback](https://arxiv.org/abs/2509.21552) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F)
- **LASER**: [Learning Active Perception via Self-Evolving Preference Optimization for GUI Grounding](https://arxiv.org/abs/2509.04243) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **InfiGUI-G1**: [InfiGUI-G1: Advancing GUI Grounding with Adaptive Exploration Policy Optimization](https://arxiv.org/abs/2508.05731) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F) [[code]](https://github.com/InfiXAI/InfiGUI-G1)
- **GUI-RC/RCPO**: [Test-Time Reinforcement Learning for GUI Grounding via Region Consistency](https://arxiv.org/abs/2508.05615) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F) [[code]](https://github.com/zju-real/gui-rcpo)
- **GuirlVG**: [GuirlVG: Incentivize GUI Visual Grounding via Empirical Exploration on Reinforcement Learning](https://arxiv.org/abs/2508.04389) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F)
- **UI-AGILE**: [UI-AGILE: Advancing GUI Agents with Effective Reinforcement Learning and Precise Inference-Time Grounding](https://arxiv.org/abs/2507.22025) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/KDEGroup/UI-AGILE)
- **GUI-G2**: [GUI-G$^2$: Gaussian Reward Modeling for GUI Grounding](https://arxiv.org/abs/2507.15846) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **DiMo-GUI**: [DiMo-GUI: Advancing Test-time Scaling in GUI Grounding via Modality-Aware Visual Reasoning](https://arxiv.org/abs/2507.00008) ![EMNLP 2025](https://img.shields.io/badge/EMNLP_2025-1F3A5F)
- **GUI-G1**: [GUI-G1: Understanding R1-Zero-Like Training for Visual Grounding in GUI Agents](https://arxiv.org/abs/2505.15810) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F) [[code]](https://github.com/Yuqi-Zhou/GUI-G1)
- **ReGUIDE**: [ReGUIDE: Data Efficient GUI Grounding via Spatial Reasoning and Search](https://arxiv.org/abs/2505.15259) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **SE-GUI**: [Enhancing Visual Grounding for GUI Agents via Self-Evolutionary Reinforcement Learning](https://arxiv.org/abs/2505.12370) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **Iterative Narrowing**: [Improved GUI Grounding via Iterative Narrowing](https://arxiv.org/abs/2411.13591) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey) [[code]](https://github.com/ant-8/GUI-Grounding-via-Iterative-Narrowing)

</details>

<details><summary><b>Remote Sensing</b> (9)</summary>

- **TopoDPO**: [TopoDPO: Dense Preference Alignment for Structure-Sensitive Aerial Referring Segmentation](https://arxiv.org/abs/2611.01551) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/phy709/TopoDPO)
- **Aerial-R1**: [Aerial-R1: Reinforcing Aerial Reasoning and Segmentation in MLLMs](https://arxiv.org/abs/2610.33056) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/phy709/Aerial-R1)
- **GeoSearcher**: [GeoSearcher: Anchor-Guided Progressive Reasoning for Remote Sensing Visual Grounding with Process Supervision](https://arxiv.org/abs/2607.01050) ![Information Fusion 2026](https://img.shields.io/badge/Information_Fusion_2026-1F3A5F) [[code]](https://github.com/wangdianyu954-xixi/GeoSearcher)
- **GeoVista**: [GeoVista: Visually Grounded Active Perception for Vision-Language Understanding of Ultra-High-Resolution Remote Sensing Images](https://arxiv.org/abs/2605.14475) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ryan6073/GeoVista)
- **GeoEyes**: [GeoEyes: On-Demand Visual Focusing for Evidence-Grounded Understanding of Ultra-High-Resolution Remote Sensing Imagery](https://arxiv.org/abs/2602.14201) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RSGround-R1**: [RSGround-R1: Rethinking Remote Sensing Visual Grounding through Spatial Reasoning](https://arxiv.org/abs/2601.21634) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SocioSeg**: [Urban Socio-Semantic Segmentation with Vision-Language Reasoning](https://arxiv.org/abs/2601.10477) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://github.com/AMAP-ML/SocioReasoner)
- **Think2Seg-RS**: [Bridging Semantics and Geometry: A Decoupled LVLM-SAM Framework for Reasoning Segmentation in Optical Remote Sensing](https://arxiv.org/abs/2512.19302) ![ISPRS 2025](https://img.shields.io/badge/ISPRS_2025-1F3A5F)
- **GeoViS**: [GeoViS: Geospatially Rewarded Visual Search for Remote Sensing Visual Grounding](https://arxiv.org/abs/2512.02715) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)

</details>

<details><summary><b>Medical</b> (7)</summary>

- **SurgReasonSeg**: [Complexity-Aware Surgical Video Reasoning Segmentation with Digital Twin and Context Memory](https://arxiv.org/abs/2610.28776) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MedVol-R1**: [MedVol-R1: Reward-Driven Evidence Grounding for Volumetric Reasoning Segmentation](https://arxiv.org/abs/2605.26621) ![MICCAI 2026](https://img.shields.io/badge/MICCAI_2026-1F3A5F)
- **MedLoc-R1**: [MedLoc-R1: Performance-Aware Curriculum Reward Scheduling for GRPO-Based Medical Visual Grounding](https://arxiv.org/abs/2603.28120) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/MembrAI/MedLoc-R1)
- **CORE-Seg**: [CORE-Seg: Reasoning-Driven Segmentation for Complex Lesions via Reinforcement Learning](https://arxiv.org/abs/2603.05911) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Ophiuchus**: [Ophiuchus: Incentivizing Tool-augmented "Think with Images" for Joint Medical Segmentation, Understanding and Reasoning](https://arxiv.org/abs/2512.14157) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/SII-zyj/Ophiuchus)
- **RadVLM (RL)**: [Enhancing Radiology Report Generation and Visual Grounding using Reinforcement Learning](https://arxiv.org/abs/2512.10691) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **MedGround-R1**: [MedGround-R1: Advancing Medical Image Grounding via Spatial-Semantic Rewarded Group Relative Policy Optimization](https://arxiv.org/abs/2507.02994) ![MICCAI 2025](https://img.shields.io/badge/MICCAI_2025-1F3A5F) [[code]](https://github.com/bio-mlhui/MedGround-R1)

</details>

<details><summary><b>Embodied</b> (3)</summary>

- **EARL**: [EARL: Towards a Unified Analysis-Guided Reinforcement Learning Framework for Egocentric Interaction Reasoning and Pixel Grounding](https://arxiv.org/abs/2605.14742) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F) [[code]](https://github.com/yuggiehk/EARL)
- **AffordanceGrasp-R1**: [AffordanceGrasp-R1: Leveraging Reasoning-Based Affordance Segmentation with Reinforcement Learning for Robotic Grasping](https://arxiv.org/abs/2602.03547) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RVAS**: [RVAS: Referring Video Active Exploration and Segmentation](https://icml.cc/virtual/2026/poster/65892) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F)

</details>

<details><summary><b>General</b> (4)</summary>

- **Generalized CycleGRPO**: [Generalized CycleGRPO for Fine-Grained Multimodal Understanding and Grounding](https://arxiv.org/abs/2610.29552) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ADOPD 2026**: [Thinking with Anchors: Grounded and Efficient Document Reasoning](https://arxiv.org/abs/2608.04424) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RGBX-R1**: [RGBX-R1: Visual Modality Chain-of-Thought Guided Reinforcement Learning for Multimodal Grounding](https://arxiv.org/abs/2602.00504) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **OneThinker**: [OneThinker: All-in-one Reasoning Model for Image and Video](https://arxiv.org/abs/2512.03043) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/tulerfeng/OneThinker)

</details>

### 📊 Evaluation

#### Datasets & Benchmarks
*Datasets, benchmarks, evaluation studies and surveys.*

<details open><summary><b>Image</b> (70)</summary>

- **VGD-Net/VGD-Bench**: [Show Me the Answer: Visual Grounding on Dashboards](https://arxiv.org/abs/2611.27355) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **BrickVision**: [Where and Why is Grounded Reasoning Useful?](https://arxiv.org/abs/2611.08485) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CASE**: [CASE: Concept-Aware Segmentation from Positive and Negative Visual Exemplars](https://arxiv.org/abs/2610.39396) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/WongKinYiu/FSS-CASE)
- **CandVG**: [Recognizing Dialogue Ambiguity via Candidate Set Visual Grounding](https://arxiv.org/abs/2610.19723) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/OU-sigma-dis/candvg)
- **InstanceBench**: [InstanceBench: Diagnosing Referential Reasoning and Target Identity in Referring Expression Segmentation](https://arxiv.org/abs/2610.09478) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Visual Grounding Safety**: [Visual Grounding Safety in Vision-Language Models](https://arxiv.org/abs/2610.05637) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **EtA / RoadSceneVQA-G**: [Answer with Evidence: Consistency-Aware Grounded Visual Question Answering for Roadside Traffic Scenes](https://arxiv.org/abs/2610.05274) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/GuanRunwei/RoadSceneVQA-G)
- **MinCU**: [MinCU: A Fine-Grained Benchmark for Grounded Minimal-Change Understanding in Image Pairs](https://arxiv.org/abs/2609.23336) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Causal audit TwI**: [The Illusion of Visual Tool-Use: A Causal Audit of Thinking with Images](https://arxiv.org/abs/2608.06270) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/OpenCausaLab/CauAudit)
- **OpenRef**: [Towards Open-World Referring Expression Comprehension: A Benchmark with Training-free Multi-task Consistency Checker](https://arxiv.org/abs/2605.25706) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Binding Point by Point**: [Binding Visual Features Point by Point](https://arxiv.org/abs/2605.25427) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **AgroVG**: [AgroVG: A Large-Scale Multi-Source Benchmark for Agricultural Visual Grounding](https://arxiv.org/abs/2605.22034) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **CAFE**: [From Pixels to Concepts: Do Segmentation Models Understand What They Segment?](https://arxiv.org/abs/2605.09591) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Anisotropy VG Analysis**: [Investigating Anisotropy in Visual Grounding under Controlled Counterfactual Perturbations](https://arxiv.org/abs/2605.09090) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **Geometry RIS**: [Toward an Artificial General Teacher: Procedural Geometry Data Generation and Visual Grounding with Vision-Language Models](https://arxiv.org/abs/2604.02893) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RSC**: [Beyond Referring Expressions: Scenario Comprehension Visual Grounding](https://arxiv.org/abs/2604.02323) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **WeatherReasonSeg**: [WeatherReasonSeg: A Benchmark for Weather-Aware Reasoning Segmentation in Visual Language Models](https://arxiv.org/abs/2603.17680) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **gRef-CW / Weed-VG**: [Multi-label Instance-level Generalised Visual Grounding in Agriculture](https://arxiv.org/abs/2603.06699) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **ViEBench**: [Beyond Accuracy: Evaluating Grounded Visual Evidence in Thinking with Images](https://arxiv.org/abs/2601.11633) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F) [[code]](https://github.com/Xuchen-Li/ViEBench)
- **GREx / gRefCOCO**: [GREx: Generalized Referring Expression Segmentation, Comprehension, and Generation](https://arxiv.org/abs/2601.05244) ![IJCV 2026](https://img.shields.io/badge/IJCV_2026-1F3A5F)
- **GroundingME**: [GroundingME: Exposing the Visual Grounding Gap in MLLMs through Multi-Dimensional Evaluation](https://arxiv.org/abs/2512.17495) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **OmniRIS / OmniSegNet**: [Omni-Referring Image Segmentation](https://arxiv.org/abs/2512.06862) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RefBench-PRO**: [RefBench-PRO: Perceptual and Reasoning Oriented Benchmark for Referring Expression Comprehension](https://arxiv.org/abs/2512.06276) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **VRT**: [Visual Reasoning Tracer: Object-Level Grounded Reasoning Benchmark](https://arxiv.org/abs/2512.05091) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Three-tier dialogue GREC synthesis**: [Making Dialogue Grounding Data Rich: A Three-Tier Data Synthesis Framework for Generalized Referring Expression Comprehension](https://arxiv.org/abs/2512.02791) ![ICASSP 2025](https://img.shields.io/badge/ICASSP_2025-1F3A5F)
- **REC Spatial Lens**: [Referring Expressions as a Lens into Spatial Language Grounding in Vision-Language Models](https://arxiv.org/abs/2511.06146) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **SPARTA**: [SPARTA: Evaluating Reasoning Segmentation Robustness through Black-Box Adversarial Paraphrasing in Text Autoencoder Latent Space](https://arxiv.org/abs/2510.24446) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F)
- **ColLab**: [ColLab: A Collaborative Spatial Progressive Data Engine for Referring Expression Comprehension and Generation](https://arxiv.org/abs/2509.23955) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **IAG**: [IAG: Input-aware Backdoor Attack on VLM-based Visual Grounding](https://arxiv.org/abs/2508.09456) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/lijunxian111/IAG)
- **KnowDR-REC**: [KnowDR-REC: A Benchmark for Referring Expression Comprehension with Real-World Knowledge](https://arxiv.org/abs/2508.14080) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ExpVG**: [ExpVG: Investigating the Design Space of Visual Grounding in Multimodal Large Language Model](https://arxiv.org/abs/2508.08066) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **TreeBench/TreeVGR**: [Traceable Evidence Enhanced Visual Grounded Reasoning: Evaluation and Methodology](https://arxiv.org/abs/2507.07999) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F) [[code]](https://github.com/Haochen-Wang409/TreeVGR)
- **MaTIR**: [Mask-aware Text-to-Image Retrieval: Referring Expression Segmentation Meets Cross-modal Retrieval](https://arxiv.org/abs/2506.22864) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **HalluSegBench**: [Counterfactual Segmentation Reasoning: Diagnosing and Mitigating Pixel-Grounding Hallucination](https://arxiv.org/abs/2506.21546) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **PEAT attack**: [Proxy-Embedding as an Adversarial Teacher: An Embedding-Guided Bidirectional Attack for Referring Expression Segmentation Models](https://arxiv.org/abs/2506.16157) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **DAL**: [Beyond Quantity: Distribution-Aware Labeling for Visual Grounding](https://arxiv.org/abs/2505.24372) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **PARTONOMY**: [PARTONOMY: Large Multimodal Models with Part-Level Visual Understanding](https://arxiv.org/abs/2505.20759) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **SynRES/WildRES**: [SynRES: Towards Referring Expression Segmentation in the Wild via Synthetic Data](https://arxiv.org/abs/2505.17695) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/UTLLab/SynRES)
- **LVLM_CSP**: [LVLM_CSP: Accelerating Large Vision Language Models via Clustering, Scattering, and Pruning for Reasoning Segmentation](https://arxiv.org/abs/2504.10854) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **UniRES++ / MRES**: [Towards Unified Referring Expression Segmentation Across Omni-Level Visual Target Granularities](https://arxiv.org/abs/2504.01954) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/Rubics-Xuan/MRES)
- **MMR**: [MMR: A Large-scale Benchmark Dataset for Multi-target and Multi-granularity Reasoning Segmentation](https://arxiv.org/abs/2503.13881) ![ICLR 2025](https://img.shields.io/badge/ICLR_2025-1F3A5F) [[code]](https://github.com/jdg900/MMR)
- **GroundingSuite**: [GroundingSuite: Measuring Complex Multi-Granular Pixel Grounding](https://arxiv.org/abs/2503.10596) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/hustvl/GroundingSuite)
- **Specialist-MLLM REC**: [New Dataset and Methods for Fine-Grained Compositional Referring Expression Comprehension via Specialist-MLLM Collaboration](https://arxiv.org/abs/2502.20104) ![TPAMI 2025](https://img.shields.io/badge/TPAMI_2025-1F3A5F) [[code]](https://github.com/sleepyshep/FineCops-Ref)
- **PixFoundation**: [PixFoundation: Are We Heading in the Right Direction with Pixel-level Vision Foundation Models?](https://arxiv.org/abs/2502.04192) ![TMLR 2026](https://img.shields.io/badge/TMLR_2026-1F3A5F)
- **Spatial REC analysis**: [Exploring Spatial Language Grounding Through Referring Expressions](https://arxiv.org/abs/2502.04359) ![IJCAI 2025](https://img.shields.io/badge/IJCAI_2025-1F3A5F)
- **POBF**: [Paint Outside the Box: Synthesizing and Selecting Training Data for Visual Grounding](https://arxiv.org/abs/2412.00684) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **Harlequin**: [Harlequin: Color-driven Generation of Synthetic Data for Referring Expression Comprehension](https://arxiv.org/abs/2411.14807) ![Pattern Recognition 2024](https://img.shields.io/badge/Pattern_Recognition_2024-1F3A5F)
- **MC-Bench**: [MC-Bench: A Benchmark for Multi-Context Visual Grounding in the Era of MLLMs](https://arxiv.org/abs/2410.12332) ![ICCV 2024](https://img.shields.io/badge/ICCV_2024-1F3A5F)
- **PTQ4RIS**: [PTQ4RIS: Post-Training Quantization for Referring Image Segmentation](https://arxiv.org/abs/2409.17020) ![ICRA 2025](https://img.shields.io/badge/ICRA_2025-1F3A5F) [[code]](https://github.com/gugu511yy/PTQ4RIS)
- **FineCops-Ref**: [FineCops-Ref: A new Dataset and Task for Fine-Grained Compositional Referring Expression Comprehension](https://arxiv.org/abs/2409.14750) ![EMNLP 2024](https://img.shields.io/badge/EMNLP_2024-1F3A5F) [[code]](https://github.com/liujunzhuo/FineCops-Ref)
- **GRIT-style VLM-generated grounding data**: [Learning Visual Grounding from Generative Vision and Language Model](https://arxiv.org/abs/2407.14563) ![WACV 2024](https://img.shields.io/badge/WACV_2024-1F3A5F)
- **Ref-L4**: [Revisiting Referring Expression Comprehension Evaluation in the Era of Large Multimodal Models](https://arxiv.org/abs/2406.16866) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F) [[code]](https://github.com/JierunChen/Ref-L4)
- **SynGround**: [Learning from Synthetic Data for Visual Grounding](https://arxiv.org/abs/2403.13804) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **ESG**: [High-Quality Entity Segmentation and Grounding](https://arxiv.org/abs/2402.02555) ![TPAMI 2024](https://img.shields.io/badge/TPAMI_2024-1F3A5F) [[code]](https://github.com/qqlu/Entity)
- **MRES / RefCOCOm**: [Unveiling Parts Beyond Objects:Towards Finer-Granularity Referring Expression Segmentation](https://arxiv.org/abs/2312.08007) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/Rubics-Xuan/MRES)
- **OV-VG**: [OV-VG: A Benchmark for Open-Vocabulary Visual Grounding](https://arxiv.org/abs/2310.14374) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/cv516Buaa/OV-VG)
- **RIS-CQ**: [Towards Complex-query Referring Image Segmentation: A Novel Benchmark](https://arxiv.org/abs/2309.17205) ![TMM 2023](https://img.shields.io/badge/TMM_2023-1F3A5F)
- **Phrase grounding vs task**: [A Joint Study of Phrase Grounding and Task Performance in Vision and Language Models](https://arxiv.org/abs/2309.02691) ![TMLR 2023](https://img.shields.io/badge/TMLR_2023-1F3A5F) [[code]](https://github.com/lil-lab/phrase_grounding)
- **GREC**: [GREC: Generalized Referring Expression Comprehension](https://arxiv.org/abs/2308.16182) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey) [[code]](https://github.com/henghuiding/gRefCOCO)
- **DMMI / Ref-ZOM**: [Beyond One-to-One: Rethinking the Referring Image Segmentation](https://arxiv.org/abs/2308.13853) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/toggle1995/RIS-DMMI)
- **VQAAnswerTherapy**: [VQA Therapy: Exploring Answer Differences by Visually Grounding Answers](https://arxiv.org/abs/2308.11662) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **DOD / D3**: [Described Object Detection: Liberating Object Detection with Flexible Expressions](https://arxiv.org/abs/2307.12813) ![NeurIPS 2023](https://img.shields.io/badge/NeurIPS_2023-1F3A5F) [[code]](https://github.com/shikras/d-cube)
- **SK-VG**: [Advancing Visual Grounding with Scene Knowledge: Benchmark and Method](https://arxiv.org/abs/2307.11558) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/zhjohnchan/SK-VG)
- **GRES / ReLA**: [GRES: Generalized Referring Expression Segmentation](https://arxiv.org/abs/2306.00968) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F)
- **GRSer / GRD**: [Advancing Referring Expression Segmentation Beyond Single Image](https://arxiv.org/abs/2305.12452) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/yixuan730/group-res)
- **OmniLabel**: [OmniLabel: A Challenging Benchmark for Language-Based Object Detection](https://doi.org/10.1109/iccv51070.2023.01098) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **PhraseCut**: [PhraseCut: Language-Based Image Segmentation in the Wild](https://doi.org/10.1109/cvpr42600.2020.01023) ![CVPR 2020](https://img.shields.io/badge/CVPR_2020-1F3A5F)
- **CLEVR-Ref+**: [CLEVR-Ref+: Diagnosing Visual Reasoning with Referring Expressions](https://arxiv.org/abs/1901.00850) ![CVPR 2019](https://img.shields.io/badge/CVPR_2019-1F3A5F)
- **RefCOCOg (Mao et al.)**: [Generation and Comprehension of Unambiguous Object Descriptions](https://arxiv.org/abs/1511.02283) ![CVPR 2015](https://img.shields.io/badge/CVPR_2015-1F3A5F) [[code]](https://github.com/mjhucla/Google_Refexp_toolbox)
- **ReferItGame**: [ReferItGame: Referring to Objects in Photographs of Natural Scenes](https://doi.org/10.3115/v1/d14-1086) ![EMNLP 2014](https://img.shields.io/badge/EMNLP_2014-1F3A5F)

</details>

<details open><summary><b>Video</b> (41)</summary>

- **Refer-CityFlow/M3Track**: [Refer-CityFlow and M3Track: A Benchmark Dataset and Reference Framework for Language-Driven Multi-Target Multi-Camera Tracking](https://arxiv.org/abs/2611.08976) ![WACV 2027](https://img.shields.io/badge/WACV_2027-1F3A5F) [[code]](https://github.com/phuongnguyen194/Refer-CityFlow-and--M3Track)
- **Event-STVG**: [Event-STVG: Spatio-Temporal Video Grounding for Long-Form Event Reasoning](https://arxiv.org/abs/2610.22444) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/THU-KEG/EventSTVG)
- **OmniCompass**: [OmniCompass: A Holistic Benchmark for Omni-Modal Video Grounding and Understanding](https://arxiv.org/abs/2610.18829) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Query-Insensitive STVG**: [Investigating Query-Insensitive Behavior in Spatio-Temporal Video Grounding](https://arxiv.org/abs/2610.06018) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **STVG-CompBench**: [Learning Compositional Spatio-Temporal Video Grounding with Synthetic Curriculum](https://arxiv.org/abs/2608.30584) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **CD-RMOT-Bench**: [CD-RMOT-Bench: Benchmarking the Cross-Domain Referring Multi-Object Tracking](https://arxiv.org/abs/2607.25239) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Sparse-frame STVG**: [The Visual Bottleneck: Sparse-Frame Adaptation of MLLMs for Joint Spatial-Temporal Video Grounding](https://arxiv.org/abs/2607.24570) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ST-Evidence**: [Evidence-Backed Video Question Answering](https://arxiv.org/abs/2607.11862) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/SalesforceAIResearch/EVQA)
- **LongEgoRefer**: [LongEgoRefer: A Benchmark for Long-Form Egocentric Video Referring Expression Comprehension](https://arxiv.org/abs/2607.02096) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/shunya-kato/LongEgoRefer)
- **CaST-Bench**: [CaST-Bench: Benchmarking Causal Chain-Grounded Spatio-Temporal Reasoning for Video Question Answering](https://arxiv.org/abs/2605.23216) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **Physical V-STaR**: [Grounding Video Reasoning in Physical Signals](https://arxiv.org/abs/2604.21873) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **ORVOS / ORVOSB**: [Online Reasoning Video Object Segmentation](https://arxiv.org/abs/2604.11411) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **YoURVOS / OMFormer**: [Show Me When and Where: Towards Referring Video Object Segmentation in the Wild](https://arxiv.org/abs/2603.14300) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ORMOT**: [ORMOT: A Dataset and Framework for Omnidirectional Referring Multi-Object Tracking](https://arxiv.org/abs/2603.05384) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/chen-si-jia/ORMOT)
- **RT-RMOT**: [RT-RMOT: A Dataset and Framework for RGB-Thermal Referring Multi-Object Tracking](https://arxiv.org/abs/2602.22033) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **DRMOT**: [DRMOT: A Dataset and Framework for RGBD Referring Multi-Object Tracking](https://arxiv.org/abs/2602.04692) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/chen-si-jia/DRMOT)
- **ToG-Bench**: [ToG-Bench: Task-Oriented Spatio-Temporal Grounding in Egocentric Videos](https://arxiv.org/abs/2512.03666) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/qaxuDev/ToG-Bench)
- **OmniGround**: [OmniGround: A Comprehensive Spatio-Temporal Grounding Benchmark for Real-World Complex Scenarios](https://arxiv.org/abs/2511.16937) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **LSVOS 2025 Report**: [LSVOS 2025 Challenge Report: Recent Advances in Complex Video Object Segmentation](https://arxiv.org/abs/2510.11063) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **VEIL**: [See No Evil: Adversarial Attacks Against Linguistic-Visual Association in Referring Multi-Object Tracking Systems](https://arxiv.org/abs/2509.02028) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **MoCentric-Bench**: [PixFoundation 2.0: Do Video Multi-Modal LLMs Use Motion in Visual Grounding?](https://arxiv.org/abs/2509.02807) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **EgoMask**: [Fine-grained Spatiotemporal Grounding on Egocentric Videos](https://arxiv.org/abs/2508.00518) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/LaVi-Lab/EgoMask)
- **TCVRS**: [Temporally-Constrained Video Reasoning Segmentation and Automated Benchmark Construction](https://arxiv.org/abs/2507.16718) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **InterRVOS**: [InterRVOS: Interaction-aware Referring Video Object Segmentation](https://arxiv.org/abs/2506.02356) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F)
- **ReaMOT**: [ReaMOT: A Benchmark and Framework for Reasoning-based Multi-Object Tracking](https://arxiv.org/abs/2505.20381) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/chen-si-jia/ReaMOT)
- **Long-RVOS**: [Long-RVOS: A Comprehensive Benchmark for Long-term Referring Video Object Segmentation](https://arxiv.org/abs/2505.12702) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RVTBench**: [RVTBench: A Benchmark for Visual Reasoning Tasks](https://arxiv.org/abs/2505.11838) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **CRMOT**: [Cross-View Referring Multi-Object Tracking](https://arxiv.org/abs/2412.17807) ![AAAI 2024](https://img.shields.io/badge/AAAI_2024-1F3A5F) [[code]](https://github.com/chen-si-jia/CRMOT)
- **ViCaS**: [ViCaS: A Dataset for Combining Holistic and Pixel-level Video Understanding using Captions with Grounded Segmentation](https://arxiv.org/abs/2412.09754) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **GROUNDMORE**: [Motion-Grounded Video Reasoning: Understanding and Perceiving Motion at Pixel Level](https://arxiv.org/abs/2411.09921) ![CVPR 2024](https://img.shields.io/badge/CVPR_2024-1F3A5F)
- **Refer-KITTI-V2**: [Referring Multi-Object Tracking with Diverse Dynamic Expressions](https://arxiv.org/abs/2406.05039) ![TPAMI 2024](https://img.shields.io/badge/TPAMI_2024-1F3A5F) [[code]](https://github.com/zyn213/TempRMOT)
- **Sketch-VOS**: [Sketch-based Video Object Segmentation: Benchmark and Analysis](https://arxiv.org/abs/2311.07261) ![BMVC 2023](https://img.shields.io/badge/BMVC_2023-1F3A5F)
- **RefEgo**: [RefEgo: Referring Expression Comprehension Dataset from First-Person Perception of Ego4D](https://arxiv.org/abs/2308.12035) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F) [[code]](https://github.com/shuheikurita/RefEgo)
- **MeViS**: [MeViS: A Large-scale Benchmark for Video Segmentation with Motion Expressions](https://arxiv.org/abs/2308.08544) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **RMOT / Refer-KITTI**: [Referring Multi-Object Tracking](https://arxiv.org/abs/2303.03366) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/wudongming97/RMOT)
- **HC-STVG**: [Human-Centric Spatio-Temporal Video Grounding With Visual Transformers](https://doi.org/10.1109/tcsvt.2021.3085907) ![TCSVT 2022](https://img.shields.io/badge/TCSVT_2022-1F3A5F)
- **URVOS / Ref-YouTube-VOS**: [URVOS: Unified Referring Video Object Segmentation Network with a Large-Scale Benchmark](https://doi.org/10.1007/978-3-030-58555-6_13) ![ECCV 2020](https://img.shields.io/badge/ECCV_2020-1F3A5F)
- **VidSTG**: [Where Does It Exist: Spatio-Temporal Video Grounding for Multi-Form Sentences](https://doi.org/10.1109/cvpr42600.2020.01068) ![CVPR 2020](https://img.shields.io/badge/CVPR_2020-1F3A5F)
- **Ref-DAVIS**: [Video Object Segmentation with Language Referring Expressions](https://arxiv.org/abs/1803.08006) ![arXiv 2018](https://img.shields.io/badge/arXiv_2018-lightgrey)
- **A2D-Sentences**: [Actor and Action Video Segmentation from a Sentence](https://arxiv.org/abs/1803.07485) ![CVPR 2018](https://img.shields.io/badge/CVPR_2018-1F3A5F)
- **DAVIS-16**: [A Benchmark Dataset and Evaluation Methodology for Video Object Segmentation](https://openaccess.thecvf.com/content_cvpr_2016/html/Perazzi_A_Benchmark_Dataset_CVPR_2016_paper.html) ![CVPR 2016](https://img.shields.io/badge/CVPR_2016-1F3A5F)

</details>

<details><summary><b>3D</b> (22)</summary>

- **MoT3DVG/DynaVG**: [MoT3DVG: A Benchmark for Outdoor 3D Visual Grounding with Motion-Aware Descriptions and Temporal Cues](https://arxiv.org/abs/2611.11334) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **POVBench**: [Contextual Observer Grounding: Evaluating Situated Spatial Reasoning in Vision-Language Models](https://arxiv.org/abs/2609.06880) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **SeqAlign3DVG**: [SeqAlign3DVG: A Sequence-Aligned Benchmark and Voxel Reasoning Framework for 3D Visual Grounding](https://arxiv.org/abs/2608.30451) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **Talk2Sensors**: [Talk2Sensors: 3D Visual Grounding in Autonomous Driving via Sensor-Adaptive Physical Cue Matching](https://arxiv.org/abs/2608.04568) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **ViGiL3D++**: [Scaling Diverse Language Generation for 3D Visual Grounding](https://arxiv.org/abs/2606.20946) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **3D-DRES**: [3D-DRES: Detailed 3D Referring Expression Segmentation](https://arxiv.org/abs/2603.02896) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **MoniRefer**: [MoniRefer: A Real-world Large-scale Multi-modal Dataset based on Roadside Infrastructure for 3D Visual Grounding](https://arxiv.org/abs/2512.24605) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ChangingGrounding**: [ChangingGrounding: 3D Visual Grounding in Changing Scenes](https://arxiv.org/abs/2510.14965) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Affogato**: [Affogato: Open-Vocabulary Affordance Grounding with Automated Data Generation at Scale](https://arxiv.org/abs/2506.12009) ![ECCV 2025](https://img.shields.io/badge/ECCV_2025-1F3A5F)
- **Anywhere3D-Bench**: [From Objects to Anywhere: A Holistic Benchmark for Multi-level Visual Grounding in 3D Scenes](https://arxiv.org/abs/2506.04897) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **NuGrounding**: [NuGrounding: A Multi-View 3D Visual Grounding Framework in Autonomous Driving](https://arxiv.org/abs/2503.22436) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **ViGiL3D**: [ViGiL3D: A Linguistically Diverse Dataset for 3D Visual Grounding](https://arxiv.org/abs/2501.01366) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F)
- **ReasonSeg3D/MORE3D**: [Multimodal 3D Reasoning Segmentation with Complex Scenes](https://arxiv.org/abs/2411.13927) ![arXiv 2024](https://img.shields.io/badge/arXiv_2024-lightgrey)
- **T-3DVG Survey**: [A Survey on Text-guided 3D Visual Grounding: Elements, Recent Advances, and Future Directions](https://arxiv.org/abs/2406.05785) ![TNNLS 2025](https://img.shields.io/badge/TNNLS_2025-1F3A5F) [[code]](https://github.com/liudaizong/Awesome-3D-Visual-Grounding)
- **Talk2LiDAR**: [Talk to Parallel LiDARs: A Human-LiDAR Interaction Method Based on 3D Visual Grounding](https://arxiv.org/abs/2405.15274) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **Talk2Radar**: [Talk2Radar: Bridging Natural Language with 4D mmWave Radar for 3D Referring Expression Comprehension](https://arxiv.org/abs/2405.12821) ![ICRA 2024](https://img.shields.io/badge/ICRA_2024-1F3A5F) [[code]](https://github.com/GuanRunwei/Talk2Radar)
- **CityRefer**: [CityRefer: Geography-aware 3D Visual Grounding Dataset on City-scale Point Cloud Data](https://arxiv.org/abs/2310.18773) ![NeurIPS 2023](https://img.shields.io/badge/NeurIPS_2023-1F3A5F)
- **Multi3DRefer**: [Multi3DRefer: Grounding Text Description to Multiple 3D Objects](https://arxiv.org/abs/2309.05251) ![ICCV 2023](https://img.shields.io/badge/ICCV_2023-1F3A5F)
- **Cross3DVG**: [Cross3DVG: Cross-Dataset 3D Visual Grounding on Different RGB-D Scans](https://arxiv.org/abs/2305.13876) ![3DV 2023](https://img.shields.io/badge/3DV_2023-1F3A5F)
- **ScanERU**: [ScanERU: Interactive 3D Visual Grounding based on Embodied Reference Understanding](https://arxiv.org/abs/2303.13186) ![AAAI 2023](https://img.shields.io/badge/AAAI_2023-1F3A5F)
- **ReferIt3D**: [ReferIt3D: Neural Listeners for Fine-Grained 3D Object Identification in Real-World Scenes](https://doi.org/10.1007/978-3-030-58452-8_25) ![ECCV 2020](https://img.shields.io/badge/ECCV_2020-1F3A5F)
- **ScanRefer**: [ScanRefer: 3D Object Localization in RGB-D Scans using Natural Language](https://arxiv.org/abs/1912.08830) ![ECCV 2019](https://img.shields.io/badge/ECCV_2019-1F3A5F)

</details>

<details><summary><b>Audio–Visual</b> (15)</summary>

- **ANCHOR**: [ANCHOR: Audio-Visually Grounded Chain-of-Thought Reasoning Benchmark](https://arxiv.org/abs/2610.22964) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **Pre-decisional budgets**: [To Think or Not to Think: Pre-Decisional Reasoning Budgets for Referring Audio-Visual Segmentation](https://arxiv.org/abs/2610.21613) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **Aerial-AudioRES**: [Commanding at the Speed of Sound: Audio-Centric Referring Expression Segmentation for Aerial Scenes](https://arxiv.org/abs/2610.26872) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/LemonGauss/ARES-Net)
- **RA-SSU**: [RA-SSU: Towards Fine-Grained Audio-Visual Learning with Region-Aware Sound Source Understanding](https://arxiv.org/abs/2603.09809) ![TMM 2026](https://img.shields.io/badge/TMM_2026-1F3A5F)
- **ATLAS (CL-AVS)**: [Can You Hear, Localize, and Segment Continually? An Exemplar-Free Continual Learning Benchmark for Audio-Visual Segmentation](https://arxiv.org/abs/2603.08967) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MQ-RAVSBench**: [Audit After Segmentation: Reference-Free Mask Quality Assessment for Language-Referred Audio-Visual Segmentation](https://arxiv.org/abs/2602.03892) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/jasongief/MQA-RefAVS)
- **AVAGFormer**: [Learning Visual Affordance from Audio](https://arxiv.org/abs/2512.02005) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Audio-guided grounding**: [Layover or Direct Flight: Rethinking Audio-Guided Image Segmentation](https://arxiv.org/abs/2511.22025) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **OmniAVS/OISA**: [Towards Omnimodal Expressions and Reasoning in Referring Audio-Visual Segmentation](https://arxiv.org/abs/2507.22886) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **AVSBench-Robust**: [Do Audio-Visual Segmentation Models Truly Segment Sounding Objects?](https://arxiv.org/abs/2502.00358) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **3DAVS-S34-O7**: [3D Audio-Visual Segmentation](https://arxiv.org/abs/2411.02236) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F)
- **Ref-AVS**: [Ref-AVS: Refer and Segment Objects in Audio-Visual Scenes](https://arxiv.org/abs/2407.10957) ![ECCV 2024](https://img.shields.io/badge/ECCV_2024-1F3A5F)
- **AVISeg**: [Audio-Visual Instance Segmentation](https://arxiv.org/abs/2310.18709) ![CVPR 2023](https://img.shields.io/badge/CVPR_2023-1F3A5F) [[code]](https://github.com/ruohaoguo/avis)
- **AVSBench-semantic**: [Audio-Visual Segmentation with Semantics](https://arxiv.org/abs/2301.13190) ![IJCV 2023](https://img.shields.io/badge/IJCV_2023-1F3A5F) [[code]](https://github.com/OpenNLPLab/AVSBench)
- **AVSBench**: [Audio-Visual Segmentation](https://arxiv.org/abs/2207.05042) ![ECCV 2022](https://img.shields.io/badge/ECCV_2022-1F3A5F) [[code]](https://github.com/OpenNLPLab/AVSBench)

</details>

<details><summary><b>GUI</b> (26)</summary>

- **ScaleDiag**: [ScaleDiag: Diagnosing the Limits of Test-Time Scaling in GUI Grounding](https://arxiv.org/abs/2611.25297) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/YenanLiu/ScaleDiag)
- **Right Click, Wrong Box**: [Right Click, Wrong Box: Grading GUI Grounding by What a Click Does](https://arxiv.org/abs/2610.36831) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **IGG**: [IGG: A Benchmark for Interactive GUI Grounding under Visibility Constraints](https://arxiv.org/abs/2610.32536) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **PointerBench**: [PointerBench: A Diagnostic Benchmark for Fine-Grained GUI Grounding](https://arxiv.org/abs/2610.31274) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F) [[code]](https://github.com/warmwindOS/pointerbench)
- **GroundGUI**: [GroundGUI: GUI Grounding by High-Quality Data and Distillation-to-Reinforcement Learning](https://arxiv.org/abs/2610.19100) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/PrentisAI/GroundGUI)
- **Action-Conditioned GUI Grounding**: [Decoupling What from Where: How Should a Small GUI Grounding Model Receive the Action Type?](https://arxiv.org/abs/2610.07444) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/aadcha/action-conditioned-gui-agent)
- **ScreenHaystack**: [ScreenHaystack: Finding Blind Zones in GUI Grounding](https://arxiv.org/abs/2609.32036) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **GUI-Primitives**: [GUI-Primitives: Diagnosing Spatial Reasoning Failures in Vision-Language GUI Grounding](https://arxiv.org/abs/2608.21832) ![EMNLP 2026](https://img.shields.io/badge/EMNLP_2026-1F3A5F)
- **MissClick**: [MissClick: Execution-Aware Adversarial Attacks on Coordinate Generation in GUI Grounding Models](https://arxiv.org/abs/2608.03740) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **SPECTRA**: [SPECTRA: On-Device Cognitive Perturbation and Trajectory Analysis for Autonomous Edge-Cloud GUI Grounding](https://arxiv.org/abs/2609.35775) ![ACM MM 2026](https://img.shields.io/badge/ACM_MM_2026-1F3A5F)
- **Argus**: [Uncertainty Quantification for Computer-Use Agents: A Benchmark across Vision-Language Models and GUI Grounding Datasets](https://arxiv.org/abs/2606.25760) ![NeurIPS 2026](https://img.shields.io/badge/NeurIPS_2026-1F3A5F)
- **PAGER**: [PAGER: Bridging the Semantic-Execution Gap in Point-Precise Geometric GUI Control](https://arxiv.org/abs/2605.15963) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **WinDeskGround**: [WinDeskGround: A Benchmark for Robust GUI Grounding in Complex Multi-Window Desktop Environments](https://arxiv.org/abs/2605.16402) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/ZZZhr-1/WinDeskGround)
- **GUI-Perturbed**: [GUI-Perturbed: Domain Randomization Reveals Systematic Brittleness in GUI Grounding Models](https://arxiv.org/abs/2604.14262) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MedSPOT**: [MedSPOT: A Workflow-Aware Sequential Grounding Benchmark for Clinical GUI](https://arxiv.org/abs/2603.19993) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F) [[code]](https://github.com/Tajamul21/MedSPOT)
- **ScreenParse**: [ScreenParse: Moving Beyond Sparse Grounding with Complete Screen Parsing Supervision](https://arxiv.org/abs/2602.14276) ![ICML 2026](https://img.shields.io/badge/ICML_2026-1F3A5F)
- **SafeGround**: [SafeGround: Know When to Trust GUI Grounding Models via Uncertainty Calibration](https://arxiv.org/abs/2602.02419) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **GUI-Hallucination**: [Exposing and Evaluating Hallucinations for GUI Grounding](https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Exposing_and_Evaluating_Hallucinations_for_GUI_Grounding_CVPR_2026_paper.html) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **GUI-Drag**: [Beyond Clicking:A Step Towards Generalist GUI Grounding via Text Dragging](https://arxiv.org/abs/2601.06031) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **OSWorld-G / Jedi**: [Scaling Computer-Use Grounding via User Interface Decomposition and Synthesis](https://arxiv.org/abs/2505.13227) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **AutomotiveUI-Bench-4K**: [Leveraging Vision-Language Models for Visual Grounding and Analysis of Automotive UI](https://arxiv.org/abs/2505.05895) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **UI-E2I-Synth**: [UI-E2I-Synth: Advancing GUI Grounding with Large-Scale Instruction Synthesis](https://arxiv.org/abs/2504.11257) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F)
- **GUI grounding robustness**: [On the Robustness of GUI Grounding Models Against Image Attacks](https://arxiv.org/abs/2504.04716) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/ZZZhr-1/Robust_GUI_Grounding)
- **ScreenSpot-Pro**: [ScreenSpot-Pro: GUI Grounding for Professional High-Resolution Computer Use](https://arxiv.org/abs/2504.07981) ![ACM MM 2025](https://img.shields.io/badge/ACM_MM_2025-1F3A5F)
- **UI-Vision**: [UI-Vision: A Desktop-centric GUI Benchmark for Visual Perception and Interaction](https://arxiv.org/abs/2503.15661) ![ICML 2025](https://img.shields.io/badge/ICML_2025-1F3A5F)
- **AutoGUI**: [AutoGUI: Scaling GUI Grounding with Automatic Functionality Annotations from LLMs](https://arxiv.org/abs/2502.01977) ![ACL 2025](https://img.shields.io/badge/ACL_2025-1F3A5F)

</details>

<details><summary><b>Remote Sensing</b> (18)</summary>

- **VPRef**: [VPRef: A Cross-Domain Benchmark for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2609.16486) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/quanweiliu/VPRef)
- **AeroReformer2**: [AeroReformer2: Spoken-Query Referring Segmentation for Aerial Images](https://arxiv.org/abs/2608.08874) ![ISPRS 2026](https://img.shields.io/badge/ISPRS_2026-1F3A5F)
- **MTRefSeg**: [An Open-Source Benchmark and Baseline for Multi-temporal Referring Segmentation](https://arxiv.org/abs/2606.00987) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **PixDLM / DRSeg**: [PixDLM: A Dual-Path Multimodal Language Model for UAV Reasoning Segmentation](https://arxiv.org/abs/2604.15670) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F)
- **OptiSAR-Net++**: [OptiSAR-Net++: A Large-Scale Benchmark and Transformer-Free Framework for Cross-Domain Remote Sensing Visual Grounding](https://arxiv.org/abs/2603.24876) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/JunDong-dev/OptiSAR-Net-PlusPlus)
- **GroundSet**: [GroundSet: A Cadastral-Grounded Dataset for Spatial Understanding with Vector Data](https://arxiv.org/abs/2603.14609) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **CroBIM-V**: [CroBIM-V: Memory-Quality Controlled Remote Sensing Referring Video Object Segmentation](https://arxiv.org/abs/2601.12076) ![TGRS 2026](https://img.shields.io/badge/TGRS_2026-1F3A5F)
- **DVGBench / DroneVG-R1**: [DVGBench: Implicit-to-Explicit Visual Grounding Benchmark in UAV Imagery with Large Vision-Language Models](https://arxiv.org/abs/2601.00998) ![ISPRS 2026](https://img.shields.io/badge/ISPRS_2026-1F3A5F) [[code]](https://github.com/zytx121/DVGBench)
- **Aerial-D**: [Generalized Referring Expression Segmentation on Aerial Photos](https://arxiv.org/abs/2512.07338) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **UniGeoSeg**: [UniGeoSeg: Towards Unified Open-World Segmentation for Geospatial Scenes](https://arxiv.org/abs/2511.23332) ![CVPR 2025](https://img.shields.io/badge/CVPR_2025-1F3A5F) [[code]](https://github.com/MiliLab/UniGeoSeg)
- **AerialMind**: [AerialMind: Towards Referring Multi-Object Tracking in UAV Scenarios](https://arxiv.org/abs/2511.21053) ![AAAI 2026](https://img.shields.io/badge/AAAI_2026-1F3A5F)
- **RIS-LAD**: [RIS-LAD: A Benchmark and Model for Referring Low-Altitude Drone Image Segmentation](https://arxiv.org/abs/2507.20920) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/AHideoKuzeA/RIS-LAD)
- **NWPU-Refer/MRSNet**: [Intra- and Cross-Scale Feature Interaction Network for Referring Remote Sensing Image Segmentation](https://arxiv.org/abs/2506.03583) ![TGRS 2025](https://img.shields.io/badge/TGRS_2025-1F3A5F) [[code]](https://github.com/CVer-Yang/NWPU-Refer)
- **XeMap**: [XeMap: Contextual Referring in Large-Scale Remote Sensing Environments](https://arxiv.org/abs/2505.00738) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **PEFT RSVG**: [Efficient Adaptation For Remote Sensing Visual Grounding](https://arxiv.org/abs/2503.23083) ![TGRS 2025](https://img.shields.io/badge/TGRS_2025-1F3A5F)
- **RefDrone**: [RefDrone: A Challenging Benchmark for Referring Expression Comprehension in Drone Scenes](https://arxiv.org/abs/2502.00392) ![CVPR 2026](https://img.shields.io/badge/CVPR_2026-1F3A5F) [[code]](https://github.com/sunzc-sunny/refdrone)
- **VRSBench**: [VRSBench: A Versatile Vision-Language Benchmark Dataset for Remote Sensing Image Understanding](https://arxiv.org/abs/2406.12384) ![NeurIPS 2024](https://img.shields.io/badge/NeurIPS_2024-1F3A5F) [[code]](https://github.com/lx709/VRSBench)
- **RSVG**: [RSVG: Exploring Data and Models for Visual Grounding on Remote Sensing Data](https://doi.org/10.1109/tgrs.2023.3250471) ![TGRS 2023](https://img.shields.io/badge/TGRS_2023-1F3A5F)

</details>

<details><summary><b>Medical</b> (15)</summary>

- **RetinaGroundBench**: [A Visual Grounding Benchmark for Retinal OCT with Multimodal Large Language Models](https://arxiv.org/abs/2610.31205) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **MedChain**: [Think Before You Locate: Clinical Chain-of-Though Supervision for Sequential Medical Image Grounding](https://arxiv.org/abs/2611.00041) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Scaling 3D CT Grounding**: [Scaling 3D Visual Grounding in Abdominal CT](https://arxiv.org/abs/2610.04095) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **UltraG-Bench**: [UltraG-Bench: A Multi-task Benchmark for assessing Large Vision-Language Models on Pixel-level Evidence Grounding in Ultrasound](https://arxiv.org/abs/2609.30928) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/zhuqh19/UltraG-Bench)
- **AR-ERIS**: [Attribute Retrieving for Open-Vocabulary Endoscopic Compositional Referring Segmentation](https://arxiv.org/abs/2607.08397) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **RefRad2D / RadGrounder**: [Scalable Training of Spatially Grounded 2D Vision-Language Models for Radiology](https://arxiv.org/abs/2606.20477) ![MICCAI 2026](https://img.shields.io/badge/MICCAI_2026-1F3A5F)
- **SGMRI-VQA**: [Beyond a Single Frame: Multi-Frame Spatially Grounded Reasoning Across Volumetric MRI](https://arxiv.org/abs/2604.15808) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **VGMED**: [How Do Medical MLLMs Fail? A Study on Visual Grounding in Medical Images](https://arxiv.org/abs/2603.14323) ![ICLR 2026](https://img.shields.io/badge/ICLR_2026-1F3A5F)
- **MIS-Ground**: [Medical Image Spatial Grounding with Semantic Sampling](https://arxiv.org/abs/2603.14579) ![MICCAI 2026](https://img.shields.io/badge/MICCAI_2026-1F3A5F)
- **GroundedSurg**: [GroundedSurg: A Multi-Procedure Benchmark for Language-Conditioned Surgical Tool Segmentation](https://arxiv.org/abs/2603.01108) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey) [[code]](https://github.com/gaash-lab/GroundedSurg)
- **MediRound**: [MediRound: Multi-Round Entity-Level Reasoning Segmentation in Medical Images](https://arxiv.org/abs/2511.12110) ![ECCV 2025](https://img.shields.io/badge/ECCV_2025-1F3A5F) [[code]](https://github.com/Edisonhimself/MediRound)
- **ReXGroundingCT**: [ReXGroundingCT: A 3D Chest CT Dataset for Segmentation of Findings from Free-Text Reports](https://arxiv.org/abs/2507.22030) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **MedSG-Bench**: [MedSG-Bench: A Benchmark for Medical Image Sequences Grounding](https://arxiv.org/abs/2505.11852) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **CXR detection vs grounding**: [A Comparison of Object Detection and Phrase Grounding Models in Chest X-ray Abnormality Localization using Eye-tracking Data](https://arxiv.org/abs/2503.01037) ![TMI 2025](https://img.shields.io/badge/TMI_2025-1F3A5F)
- **PathVG**: [PathVG: A New Benchmark and Dataset for Pathology Visual Grounding](https://arxiv.org/abs/2502.20869) ![MICCAI 2025](https://img.shields.io/badge/MICCAI_2025-1F3A5F)

</details>

<details><summary><b>Embodied</b> (12)</summary>

- **Pro-Bench**: [Pro-Bench: Prompt-Robust Open-Vocabulary Visual Grounding Across Real-World Heterogeneous Environments](https://arxiv.org/abs/2609.27076) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **FloodReasonBench**: [FloodReasonBench: Benchmarking VLM Reasoning Segmentation for Embodied Flood Response at the Edge](https://arxiv.org/abs/2608.15410) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **EgoAfford**: [EgoAfford: Task-Oriented Affordance Grounding via Egocentric Referring Segmentation](https://arxiv.org/abs/2608.04533) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **EPIC-Bench**: [EPIC-Bench: A Perception-Centric Benchmark for Fine-Grained Embodied Visual Grounding in Vision-Language Models](https://arxiv.org/abs/2605.17070) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **EgoPoint-Ground**: [Beyond Language: Grounding Referring Expressions with Hand Pointing in Egocentric Vision](https://arxiv.org/abs/2603.26646) ![ECCV 2026](https://img.shields.io/badge/ECCV_2026-1F3A5F)
- **EcoG-Bench**: [Listening with the Eyes: Benchmarking Egocentric Co-Speech Grounding across Space and Time](https://arxiv.org/abs/2603.07966) ![arXiv 2026](https://img.shields.io/badge/arXiv_2026-lightgrey)
- **Refer360**: [Embodied Referring Expression Comprehension in Human-Robot Interaction](https://arxiv.org/abs/2512.06558) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Look and Tell**: [Look and Tell: A Dataset for Multimodal Grounding Across Egocentric and Exocentric Views](https://arxiv.org/abs/2510.22672) ![NeurIPS 2025](https://img.shields.io/badge/NeurIPS_2025-1F3A5F)
- **Point-It-Out**: [Point-It-Out: Benchmarking Embodied Reasoning for Vision Language Models in Multi-Stage Visual Grounding](https://arxiv.org/abs/2509.25794) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RAGNet**: [RAGNet: Large-scale Reasoning-based Affordance Segmentation Benchmark towards General Grasping](https://arxiv.org/abs/2507.23734) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F) [[code]](https://github.com/wudongming97/AffordanceNet)
- **EgoIntention**: [Visual Intention Grounding for Egocentric Assistants](https://arxiv.org/abs/2504.13621) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **InViG**: [InViG: Benchmarking Interactive Visual Grounding with 500K Human-Robot Interactions](https://arxiv.org/abs/2310.12147) ![arXiv 2023](https://img.shields.io/badge/arXiv_2023-lightgrey)

</details>

<details><summary><b>General</b> (8)</summary>

- **RGBT-GroundBench**: [RGBT-GroundBench: Visual Grounding Beyond RGB in Complex Real-World Scenarios](https://arxiv.org/abs/2512.24561) ![ECCV 2025](https://img.shields.io/badge/ECCV_2025-1F3A5F)
- **VLM Grounding Survey**: [Towards Understanding Visual Grounding in Visual Language Models](https://arxiv.org/abs/2509.10345) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **Talk2Event**: [Visual Grounding from Event Cameras](https://arxiv.org/abs/2509.09584) ![ICCV 2025](https://img.shields.io/badge/ICCV_2025-1F3A5F)
- **MRS Survey**: [Multimodal Referring Segmentation: A Survey](https://arxiv.org/abs/2508.00265) ![IJCV 2025](https://img.shields.io/badge/IJCV_2025-1F3A5F) [[code]](https://github.com/henghuiding/Awesome-Multimodal-Referring-Segmentation)
- **Think-with-Images Survey**: [Thinking with Images for Multimodal Reasoning: Foundations, Methods, and Future Frontiers](https://arxiv.org/abs/2506.23918) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey) [[code]](https://github.com/zhaochen0110/Awesome_Think_With_Images)
- **LLM Seg ITS Survey**: [Image Segmentation with Large Language Models: A Survey with Perspectives for Intelligent Transportation Systems](https://arxiv.org/abs/2506.14096) ![arXiv 2025](https://img.shields.io/badge/arXiv_2025-lightgrey)
- **RS Survey**: [Reasoning Segmentation for Images and Videos: A Survey](https://arxiv.org/abs/2505.18816) ![IJCV 2026](https://img.shields.io/badge/IJCV_2026-1F3A5F)
- **Visual Grounding Survey**: [Toward Visual Grounding: A Survey](https://arxiv.org/abs/2412.20206) ![TPAMI 2024](https://img.shields.io/badge/TPAMI_2024-1F3A5F) [[code]](https://github.com/linhuixiao/Awesome-Visual-Grounding)

</details>

## 🤝 Contributing

We welcome additions and corrections. Please open an issue or a pull request with the paper title, a link (arXiv, OpenReview or DOI), the published venue if any, and the family and setting under which it should appear.

## 📌 Citation

If you find this survey or repository useful, please cite:

```bibtex
@article{dai2026grounded,
  title  = {From Semantics to Geometry: A Survey of LLM-Driven Multimodal Grounded Perception},
  author = {Dai, Ming},
  year   = {2026},
  url    = {https://github.com/Dmmm1997/awesome-multimodal-perception}
}
```
