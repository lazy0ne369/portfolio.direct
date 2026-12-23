export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  summary: string;
  tags: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  coursework: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'midcentury',
    role: 'Data Analyst Intern — AI Data Annotation & QA',
    org: 'Midcentury Labs Inc.',
    period: 'May 2026 – Jul 2026',
    summary:
      'Processed, validated, and audited large-scale datasets for AI/ML training pipelines, performing systematic error analysis and QA to maintain label integrity and improve downstream model reliability.',
    tags: ['Data Validation', 'Error Analysis', 'QA Pipelines', 'AI/ML Data'],
  },
  {
    id: 'aicte-gcp',
    role: 'Google Cloud Generative AI Virtual Intern',
    org: 'AICTE × EduSkills',
    period: 'Apr 2026 – Jun 2026',
    summary:
      'Completed an 8-week program building cloud-based generative AI workflows using LLMs, RAG, embeddings, Vertex AI, Gemini API, and MLOps practices.',
    tags: ['Vertex AI', 'Gemini API', 'RAG', 'Embeddings', 'MLOps'],
  },
];

export const EDUCATION: EducationItem = {
  institution: 'KL University, Vijayawada',
  degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
  period: 'Aug 2024 – May 2028',
  score: 'CGPA: 9.35 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
  ],
};
