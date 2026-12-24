export const experience = [
  { period: 'Mar 2026 – now', role: 'Junior AI Engineer', place: 'Shine',
    text: 'I work on the virtual assistant: data pipelines with PII redaction, evaluation datasets and automated evaluators, and the move from Google ADK to LangGraph.' },
  { period: 'Jul 2025 – Feb 2026', role: 'AI Engineer, student worker', place: 'Stibo DX',
    text: 'Built a multi-agent RAG system for documentation and Jira workflows, with hybrid retrieval on OpenSearch and a large evaluation of small and large language models.' },
  { period: 'Feb 2025 – Jul 2025', role: 'Master thesis student', place: 'Stibo Systems',
    text: 'Built a working AI copilot prototype that reasons over enterprise documentation with GraphRAG and Neo4j, then generates and runs API calls.' },
  { period: 'Dec 2022 – Jun 2023', role: 'NLP student worker', place: 'Himalaya',
    text: 'Collected, annotated and cleaned audio data for a voice recognition and generation model.' },
];

export const education = [
  { period: '2023 – 2026', role: 'MSc in IT & Cognition', place: 'University of Copenhagen',
    text: 'Thesis: Evaluating SLMs vs. LLMs through Graph-Based Agentic RAG.' },
  { period: '2023 – 2026', role: 'Guest student, MSc in Software Design', place: 'IT University of Copenhagen',
    text: 'Distributed systems, database systems, and web frameworks and architectures.' },
];

export const stack = [
  { area: 'Agents', use: 'Multi-agent orchestration, tool calling and harness engineering',
    tools: ['LangGraph', 'LangChain', 'AutoGen', 'Microsoft Agent Framework', 'Google ADK', 'MCP'] },
  { area: 'Retrieval', use: 'Agentic RAG, GraphRAG and hybrid search',
    tools: ['OpenSearch', 'Neo4j', 'Microsoft GraphRAG'] },
  { area: 'Evaluation', use: 'Evaluation datasets, automated evaluators and tracing',
    tools: ['RAGAS', 'LangSmith', 'Langfuse'] },
  { area: 'Data & platform', use: 'Data and API pipelines, databases and deployment',
    tools: ['Python', 'SQL', 'Docker', 'Azure', 'AWS', 'n8n'] },
];
