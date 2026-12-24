const gh = 'https://github.com/AkiraWinds/';

// x / y place the star on the homepage chart: a circle centred on 320, 230 with radius 220.
// Keep both the star and its label inside that circle.
export const projects = [
  { id: 'asterism', name: 'Asterism', url: gh + 'Asterism', x: 205, y: 105, r: 8, year: 2026,
    text: 'A local-first personal knowledge base with an agent inside. It captures articles and notes, then helps you draw the connections between them.' },
  { id: 'parallax', name: 'Parallax', url: gh + 'Parallax', x: 395, y: 145, r: 7, year: 2026,
    text: 'Evidence-driven pull request review. Parallel subagents each check a change from one angle, with extra review for agent systems.' },
  { id: 'sanyi', name: 'SANYI 三易', url: gh + 'SANYI-Skill', x: 290, y: 235, r: 7, dy: 26, year: 2026,
    text: 'A change contract for agent architectures. It records who may change what, and checks every diff against that record.' },
  { id: 'jev', name: 'jev-game', url: gh + 'jev-game', x: 140, y: 285, r: 5, year: 2026,
    text: 'A murder-mystery benchmark comparing the Jev model with small and large language models on accuracy, latency and stability.' },
  { id: 'rag', name: 'rag_poc', url: gh + 'rag_poc', x: 390, y: 325, r: 5, year: 2026,
    text: 'A LangGraph proof of concept that answers questions through retrieval and plans tasks, pausing to ask a person when details are missing.' },
  { id: 'eye', name: 'Eye-tracking study', url: gh + 'Eye-Tracking-Study-on-Text-Format-Impact-on-Attention-Cognitive-Load-and-Task-Performance-in-Web', x: 210, y: 380, r: 5, year: 2024,
    text: 'How uppercase and title case text affect attention and cognitive load on web pages, tested with 23 participants.' },
];

// A line means one project really uses the other.
export const links = [
  ['sanyi', 'parallax'],
  ['sanyi', 'asterism'],
];
