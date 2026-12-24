const gh = 'https://github.com/AkiraWinds/';

// `chart` places the project on the homepage chart, a circle centred on 270, 208 with radius 172:
// the point (x, y), then where its label starts (or ends, with anchor "end").
export const projects = [
  { id: 'asterism', no: '01', name: 'Asterism', field: 'Knowledge', kicker: 'Personal knowledge', url: gh + 'Asterism', year: 2026, featured: true,
    chart: { x: 196, y: 128, labelX: 176, labelY: 126, anchor: 'end' }, figure: 'Knowledge flow', flow: 'Capture → Store → Connect', tags: ['Local-first', 'Knowledge graphs', 'Agents'],
    text: 'A local-first knowledge base with an agent inside. Capture articles and notes, then find the connections between them.' },
  { id: 'parallax', no: '02', name: 'Parallax', field: 'Evaluation', kicker: 'Agent evaluation', url: gh + 'Parallax', year: 2026, featured: true,
    chart: { x: 366, y: 150, labelX: 386, labelY: 148, anchor: 'start' }, figure: 'Parallel review', flow: 'Change → Angles → Evidence', tags: ['Multi-agent', 'Code review', 'Evaluation'],
    text: 'Evidence-driven pull request review. Parallel subagents examine a change from different angles, with extra scrutiny for agent systems.' },
  { id: 'sanyi', no: '03', name: 'SANYI 三易', field: 'Governance', kicker: 'Architecture & governance', url: gh + 'SANYI-Skill', year: 2026, featured: true,
    chart: { x: 262, y: 250, labelX: 282, labelY: 262, anchor: 'start' }, figure: 'Change contract', flow: 'Contract + Diff → Check', tags: ['Agent architecture', 'Change contracts'],
    text: 'A change contract for agent architectures. Record who may change what, and check every diff against that agreement.' },
  { id: 'jev', no: '04', name: 'jev-game', field: 'Benchmark', url: gh + 'jev-game', year: 2026, featured: false,
    chart: { x: 146, y: 276, labelX: 164, labelY: 282, anchor: 'start' }, text: 'A murder-mystery benchmark for language models.' },
  { id: 'rag', no: '05', name: 'rag_poc', field: 'Agentic RAG', url: gh + 'rag_poc', year: 2026, featured: false,
    chart: { x: 402, y: 306, labelX: 384, labelY: 305, anchor: 'end' }, text: 'Retrieval and task planning with a human in the loop.' },
  { id: 'eye', no: '06', name: 'Eye-tracking study', field: 'Research', url: gh + 'Eye-Tracking-Study-on-Text-Format-Impact-on-Attention-Cognitive-Load-and-Task-Performance-in-Web', year: 2024, featured: false,
    chart: { x: 226, y: 344, labelX: 240, labelY: 342, anchor: 'start' }, text: 'How text format affects attention and cognitive load.' },
];

// A line means one project really uses the other.
export const links = [
  ['sanyi', 'parallax'],
  ['sanyi', 'asterism'],
];
