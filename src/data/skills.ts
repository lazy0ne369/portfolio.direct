export interface SkillItem {
  name: string;
  featured?: boolean;
}

export interface SkillGroup {
  title: string;
  items: SkillItem[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    items: [
      { name: 'Python', featured: true },
      { name: 'Java', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'C++' },
      { name: 'C' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
  {
    title: 'AI / ML & Retrieval',
    items: [
      { name: 'RAG / Hybrid Search', featured: true },
      { name: 'PyTorch', featured: true },
      { name: 'LightGBM' },
      { name: 'XGBoost' },
      { name: 'scikit-learn' },
      { name: 'BM25 + RRF' },
      { name: 'Reranking' },
      { name: 'Qdrant' },
      { name: 'RapidFuzz' },
      { name: 'Pandas' },
      { name: 'Vertex AI' },
      { name: 'Gemini API' },
    ],
  },
  {
    title: 'Backend & Architecture',
    items: [
      { name: 'Spring Boot', featured: true },
      { name: 'Spring Cloud' },
      { name: 'FastAPI', featured: true },
      { name: 'Microservices', featured: true },
      { name: 'REST APIs' },
      { name: 'Node.js' },
      { name: 'Netflix Eureka' },
      { name: 'JWT Auth' },
      { name: 'Serverless' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    items: [
      { name: 'React', featured: true },
      { name: 'Next.js', featured: true },
      { name: 'Tailwind CSS' },
      { name: 'Flutter' },
      { name: 'Vite' },
      { name: 'Pyodide' },
      { name: 'Responsive UI' },
    ],
  },
  {
    title: 'Databases & Cloud',
    items: [
      { name: 'PostgreSQL', featured: true },
      { name: 'MySQL' },
      { name: 'DuckDB' },
      { name: 'DynamoDB' },
      { name: 'Firebase' },
      { name: 'AWS (VPC, S3, Lambda, API GW, SNS, IAM)', featured: true },
      { name: 'Docker', featured: true },
      { name: 'GCP (Vertex AI)' },
      { name: 'Render' },
      { name: 'Vercel' },
    ],
  },
  {
    title: 'AI Tools & Workflow',
    items: [
      { name: 'GitHub Copilot (Certified)', featured: true },
      { name: 'Google Gemini', featured: true },
      { name: 'ChatGPT' },
      { name: 'Claude' },
      { name: 'Cursor' },
      { name: 'Prompt Engineering' },
      { name: 'AI-Assisted Development' },
      { name: 'LLM Prototyping' },
      { name: 'Multi-Agent Orchestration' },
    ],
  },
  {
    title: 'Platforms & Core CS',
    items: [
      { name: 'ServiceNow (CMDB, CSDM)' },
      { name: 'Git & GitHub' },
      { name: 'Data Structures & Algorithms', featured: true },
      { name: 'OOP' },
      { name: 'DBMS' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
      { name: 'Software Engineering' },
    ],
  },
];
