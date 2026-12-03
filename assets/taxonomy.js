window.MGP_TAX = [
  {
    id: 'link-a',
    family: 'A',
    title: 'A · Emit — Geometry as Tokens (§4.1)',
    color: '#2563EB',
    desc: 'The language model writes geometry directly into its output stream as text coordinates, points, polygons (A1), or discrete mask codebook tokens (A2), making outputs directly parseable for verifiable-reward RL.'
  },
  {
    id: 'link-b',
    family: 'B',
    title: 'B · Project — Latent Embeddings into a Dense Decoder (§4.2)',
    color: '#0D9488',
    desc: 'A [SEG]-style bridge token (B1) or a set of DETR/Mask2Former-style queries (B2) drives an external promptable or pyramid mask decoder for sharp boundaries and multi-instance sets.'
  },
  {
    id: 'link-c',
    family: 'C',
    title: 'C · Read — Decoder-Free Readout (§4.3)',
    color: '#7C3AED',
    desc: 'No external mask decoder is attached: positions and masks are read directly from LLM attention maps or visual-token / patch similarity, preserving general conversation ability and single-pass speed.'
  },
  {
    id: 'link-d',
    family: 'D',
    title: 'D · Delegate — Single-Step Symbolic Tool Orchestration (§4.4)',
    color: '#D97706',
    desc: 'The LLM stays strictly on the "which" side and delegates "where" to specialist segmenters, detectors, or trackers via concept phrases (e.g., SAM 3), numbered marks (SoM), or single-shot tool calls.'
  },
  {
    id: 'learn-loop',
    family: 'R',
    title: 'Reward Training & Active Loops (§5–§6)',
    color: '#E05A2B',
    desc: 'Verifiable geometric RL (RLVR / GRPO), process and evidence rewards, active observation loops (zoom, frame seek, viewpoint control), and multi-turn verification / refinement agents (D1 driven by Loop).'
  },
  {
    id: 'specialist',
    family: 'S',
    title: 'Specialist & Foundation Models (§1, §3)',
    color: '#475569',
    desc: 'Pre-LLM referring specialists, open-set grounded detectors, promptable foundation segmenters (SAM / SAM 2 / SAM 3), and dual-path or native-resolution vision encoders.'
  },
  {
    id: 'eval',
    family: 'E',
    title: 'Datasets, Benchmarks & Evaluation Studies (§7)',
    color: '#DB2777',
    desc: 'Explicit, generalized (multi/no-target), reasoning, video, 3D, audio-visual, GUI, remote-sensing, medical, and hallucination / faithfulness diagnostic suites.'
  }
];
