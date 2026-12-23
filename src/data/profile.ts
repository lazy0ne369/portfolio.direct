export interface ResumeOption {
  role: string;
  file: string;
  focus: string;
}

export const PROFILE = {
  name: 'Sohan Kumar Sahu',
  monogram: 'SKS',
  availability: 'Open to opportunities',
  roleLine: 'Software & AI/ML Engineer · B.Tech CSE (AI & ML)',
  heroLead:
    'I build evidence-grounded RAG pipelines, fault-tolerant Java microservices, serverless AWS infrastructure, and clean full-stack web applications.',
  phone: '+91-8249885569',
  email: 'sohankumarsahu369@gmail.com',
  github: 'https://github.com/lazy0ne369',
  linkedin: 'https://linkedin.com/in/sohan-kumar-sahu',
  portfolio: 'https://portfolio-adv-one.vercel.app/',
  degree: 'B.Tech, Computer Science & Engineering (AI & ML)',
  university: 'KL University, Vijayawada',
  cgpa: '9.35 / 10',
  graduation: 'May 2028',
  facts: [
    { label: 'Focus', value: 'RAG Systems, Microservices & Cloud-Native Apps' },
    { label: 'Education', value: 'B.Tech CSE (AI & ML) · KL University (2024–2028)' },
    { label: 'Academic', value: 'CGPA 9.35 / 10' },
    { label: 'Algorithms', value: 'CodeChef 3-Star (Max 1602) · Global Rank 271' },
    { label: 'Leadership', value: 'Tech Wing Core, Forge Student Body · Hackathon Team Lead' },
    { label: 'Languages', value: 'English, Hindi, Odia, Japanese (Learning)' },
  ],
  resumes: [
    {
      role: 'AI / ML Intern',
      file: '/resumes/resume_ai_ml_intern.pdf',
      focus: 'Hybrid RAG, Entity Forge, LightGBM & applied ML pipelines',
    },
    {
      role: 'Backend / SWE Intern',
      file: '/resumes/resume_backend_swe_intern.pdf',
      focus: 'PayVault microservices, Inventro Java/Spring Boot & APIs',
    },
    {
      role: 'Full-Stack Intern',
      file: '/resumes/resume_fullstack_intern.pdf',
      focus: 'End-to-end web platforms, React, Spring Boot & FastAPI',
    },
    {
      role: 'General SDE Intern',
      file: '/resumes/resume_sde_intern.pdf',
      focus: 'Distributed systems, DSA, backend services & ML optimization',
    },
    {
      role: 'Cloud / DevOps Intern',
      file: '/resumes/resume_cloud_devops_intern.pdf',
      focus: 'AWS VPC Flow Logs, IAM, Docker & service discovery',
    },
    {
      role: 'Web Developer Intern',
      file: '/resumes/resume_web_dev_intern.pdf',
      focus: 'React, Next.js, Tailwind CSS, Pyodide & responsive UI',
    },
  ] satisfies ResumeOption[],
} as const;
