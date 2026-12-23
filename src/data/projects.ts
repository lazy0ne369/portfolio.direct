export type ProjectCategory = 'All' | 'AI/ML' | 'Backend' | 'Full-Stack' | 'Cloud' | 'Web';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  status?: 'In Progress' | 'Completed';
  summary: string;
  highlights: string[];
  stack: string[];
  metrics: ProjectMetric[];
  github?: string;
  live?: { label: string; url: string };
  extraLinks?: ProjectLink[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'AI/ML',
  'Backend',
  'Full-Stack',
  'Cloud',
  'Web',
];

export const PROJECTS: Project[] = [
  {
    id: 'manaksetu',
    index: '01',
    title: 'ManakSetu',
    tagline: 'Evidence-Grounded BIS Compliance Assistant',
    categories: ['AI/ML', 'Backend', 'Full-Stack'],
    status: 'Completed',
    summary:
      'Hybrid RAG platform combining semantic search, BM25, Reciprocal Rank Fusion, and reranking for citation-grounded Indian Standards queries.',
    highlights: [
      'Engineered an evidence-grounded hybrid RAG pipeline combining semantic search, BM25, Reciprocal Rank Fusion (RRF), and reranking for BIS standards retrieval.',
      'Implemented citation-aware generation, query clarification, and an automated 3-tier evaluation suite across factual, compliance, and adversarial test cases.',
      'Validated end-to-end query latency and regression stability before deploying the full-stack React + FastAPI interface.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Qdrant', 'PostgreSQL'],
    metrics: [
      { value: '54 / 54', label: 'Eval tests passed' },
      { value: '506 ms', label: 'p50 latency' },
      { value: '619 ms', label: 'p95 latency' },
    ],
    github: 'https://github.com/lazy0ne369/ManakSetu',
    live: { label: 'Live Demo', url: 'https://manak-setu.vercel.app/' },
  },
  {
    id: 'payvault',
    index: '02',
    title: 'PayVault',
    tagline: 'Fault-Tolerant Digital Wallet & Financial Ledger',
    categories: ['Backend', 'Full-Stack', 'Cloud'],
    status: 'Completed',
    summary:
      'Distributed digital wallet powered by 4 domain microservices, centralized API Gateway routing, Eureka service discovery, and immutable double-entry accounting.',
    highlights: [
      'Architected 4 independent domain microservices (Authentication, Wallet, Transaction, Ledger) plus API Gateway routing and Eureka service registry.',
      'Implemented JWT authentication, idempotent transaction workflows, and immutable double-entry ledger entries (Debit / Credit) backed by PostgreSQL.',
      'Containerized and independently deployed all service endpoints on Render alongside a React client interface.',
    ],
    stack: ['Java 25', 'Spring Boot', 'Spring Cloud', 'React', 'PostgreSQL', 'Docker'],
    metrics: [
      { value: '4 + 2', label: 'Domain + infra svcs' },
      { value: 'Double-Entry', label: 'Ledger model' },
      { value: 'Render', label: 'Live deployment' },
    ],
    github: 'https://github.com/lazy0ne369/pay-vault',
    live: { label: 'Live Gateway', url: 'https://pay-vault-gateway.onrender.com/' },
    extraLinks: [
      { label: 'Eureka Registry', url: 'https://pay-vault-eureka.onrender.com/' },
      { label: 'Auth Service', url: 'https://pay-vault-auth.onrender.com/' },
      { label: 'Wallet Service', url: 'https://pay-vault-wallet.onrender.com/' },
      { label: 'Transaction Service', url: 'https://pay-vault-transaction.onrender.com/' },
      { label: 'Ledger Service', url: 'https://pay-vault-ledger.onrender.com/' },
    ],
  },
  {
    id: 'entity-forge',
    index: '03',
    title: 'Entity Forge',
    tagline: 'Business Entity Resolution · Amazon ML Challenge 2026',
    categories: ['AI/ML'],
    status: 'Completed',
    summary:
      'Memory-efficient entity-matching pipeline using inverted-index blocking, a 19-dimensional similarity feature space, LightGBM, and DuckDB.',
    highlights: [
      'Developed an inverted-index blocking stage and 19-dimensional similarity feature space to identify duplicate business records at scale.',
      'Achieved 95.1% candidate recall while keeping average candidate sets below 6 candidates per entity.',
      'Trained LightGBM classifiers atop DuckDB partitioned ingestion, holding peak RAM below 400 MB per country shard.',
    ],
    stack: ['Python', 'LightGBM', 'DuckDB', 'RapidFuzz', 'Pandas'],
    metrics: [
      { value: '95.1%', label: 'Candidate recall' },
      { value: '19-D', label: 'Feature space' },
      { value: '< 400 MB', label: 'Peak RAM / shard' },
    ],
    github: 'https://github.com/lazy0ne369/entity-forge',
  },
  {
    id: 'inventro',
    index: '04',
    title: 'Inventro',
    tagline: 'Inventory & Supplier Management System',
    categories: ['Backend', 'Full-Stack', 'Web'],
    status: 'Completed',
    summary:
      'Full-stack inventory and supplier platform with relational mapping, CRUD workflows, search, filtering, low-stock alerts, and Eureka service discovery.',
    highlights: [
      'Developed 2 core management modules (Inventory and Suppliers) with relational schema mapping, CRUD APIs, search, and filtering.',
      'Added configurable low-stock detection (default threshold below 10 units), centralized exception handling, and input validation.',
      'Built a live analytics dashboard tracking 4 key indicators: Items, Suppliers, Low Stock, and Inventory Valuation.',
    ],
    stack: ['Java 25', 'Spring Boot', 'React', 'MySQL', 'Netflix Eureka'],
    metrics: [
      { value: '2', label: 'Core modules' },
      { value: '4', label: 'Dashboard KPIs' },
      { value: '< 10 units', label: 'Low-stock alert' },
    ],
    github: 'https://github.com/sparknity02/inventro',
  },
  {
    id: 'truedelivery',
    index: '05',
    title: 'TrueDelivery',
    tagline: 'Parametric Income Insurance Platform',
    categories: ['AI/ML', 'Backend', 'Full-Stack'],
    status: 'Completed',
    summary:
      'Automated parametric insurance platform for delivery partners triggered by extreme weather and pollution, combining 5 ML modules with 7-layer anti-spoofing.',
    highlights: [
      'Automated income-loss assessment and payouts using zone-based extreme weather and pollution disruption triggers.',
      'Structured 5 AI/ML modules covering risk profiling, dynamic premium calculation, fraud detection, behavioral modeling, and disruption forecasting.',
      'Designed a 7-layer anti-spoofing architecture to protect claim integrity across gig-economy worker interfaces.',
    ],
    stack: ['Flutter', 'React', 'Node.js', 'Firebase', 'Python', 'scikit-learn', 'XGBoost'],
    metrics: [
      { value: '5', label: 'ML modules' },
      { value: '7-Layer', label: 'Anti-spoofing' },
      { value: 'Zone-based', label: 'Trigger logic' },
    ],
    github: 'https://github.com/lazy0ne369/TrueDelivery_Guidewiredevtrails',
    live: { label: 'Live Demo', url: 'https://true-delivery-frontend.vercel.app/' },
  },
  {
    id: 'vpc-flow-logs',
    index: '06',
    title: 'AWS VPC Flow Logs Analysis',
    tagline: 'Serverless Network Traffic Auditing Pipeline',
    categories: ['Cloud', 'Backend', 'AI/ML'],
    status: 'Completed',
    summary:
      'Event-driven serverless pipeline ingesting VPC Flow Logs from S3 into DynamoDB with 3 GSIs, SNS security alerts, and a least-privilege querying API.',
    highlights: [
      'Built a serverless traffic-auditing pipeline processing VPC Flow Logs from S3 into DynamoDB with automated SNS alerting.',
      'Designed 3 DynamoDB Global Secondary Indexes targeting action, source IP, and destination port lookups.',
      'Exposed an API Gateway endpoint supporting 3 traffic-filtering parameters, pagination up to 100 records/request, and least-privilege IAM policies.',
    ],
    stack: ['AWS VPC', 'S3', 'Lambda', 'DynamoDB', 'API Gateway', 'SNS', 'IAM'],
    metrics: [
      { value: '3 GSIs', label: 'Indexed queries' },
      { value: '100 / req', label: 'API pagination' },
      { value: '3 Filters', label: 'Query params' },
    ],
    github: 'https://github.com/lazy0ne369/AWS_Team832',
  },
  {
    id: 'pylearn',
    index: '07',
    title: 'PyLearn',
    tagline: 'Interactive Python & Data Science Learning Platform',
    categories: ['Web'],
    status: 'Completed',
    summary:
      'Browser-based learning platform featuring guided NumPy, Pandas, and Matplotlib lessons, quizzes, local progress persistence, and Pyodide execution.',
    highlights: [
      'Built 3 interactive learning modules covering NumPy, Pandas, and Matplotlib with guided lessons and quizzes.',
      'Integrated Pyodide to execute Python directly in the browser with zero dedicated execution backend.',
      'Implemented local progress persistence for a fast, self-contained learning experience.',
    ],
    stack: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS', 'Pyodide'],
    metrics: [
      { value: '3', label: 'Learning modules' },
      { value: 'In-browser', label: 'Pyodide runtime' },
      { value: 'Zero', label: 'Backend needed' },
    ],
    github: 'https://github.com/lazy0ne369/PyLearn',
  },
  {
    id: 'sp-studio',
    index: '08',
    title: 'SP Studio',
    tagline: 'Responsive Studio Website & Design Showcase',
    categories: ['Web'],
    status: 'Completed',
    summary:
      'Lightweight responsive static showcase featuring custom layouts, interactive navigation, and 2 standalone café concept demo pages built with Vite.',
    highlights: [
      'Designed and built custom responsive layouts and interactive navigation without heavy framework runtime overhead.',
      'Created 2 standalone café concept demo pages optimized as a static Vite production bundle.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Vite'],
    metrics: [
      { value: '2', label: 'Demo pages' },
      { value: 'Static', label: 'Zero backend' },
    ],
    github: 'https://github.com/lazy0ne369/sp_studio',
    live: { label: 'Live Website', url: 'https://sp-studios.vercel.app/' },
  },
  {
    id: 'floraguide-ai',
    index: '09',
    title: 'FloraGuide AI',
    tagline: 'AI-Powered Plant Identification & Care Assistant',
    categories: ['Full-Stack', 'Web', 'AI/ML'],
    status: 'In Progress',
    summary:
      'Responsive botanical assistant in active development for AI-assisted plant identification, care guidance, species comparison, and offline-friendly field use.',
    highlights: [
      'Developing a responsive web application emphasizing clean component architecture and intuitive image-upload workflows.',
      'Designing interactive botanical Q&A, side-by-side species comparison, and offline-friendly client-side state persistence.',
    ],
    stack: ['Interactive Web App', 'AI API Integration', 'Responsive UI', 'Client-Side Persistence'],
    metrics: [
      { value: 'Active', label: 'Current status' },
      { value: 'Offline-first', label: 'Field UX goal' },
    ],
  },
  {
    id: 'helios',
    index: '10',
    title: 'HELIOS',
    tagline: 'Solar Flare Forecasting Model · ISRO Bharatiya Antariksh 2026',
    categories: ['AI/ML'],
    status: 'Completed',
    summary:
      'Deep learning forecasting pipeline pairing a CNN + Transformer backbone with a custom Neupert Cross-Attention module on Aditya-L1 satellite data.',
    highlights: [
      'Built a CNN + Transformer model featuring a custom Neupert Cross-Attention module to forecast solar flare risk from ISRO Aditya-L1 satellite data.',
      'Integrated Monte Carlo Dropout uncertainty estimation inside an end-to-end Flask inference pipeline.',
      'Developed for the ISRO Bharatiya Antariksh Hackathon 2026.',
    ],
    stack: ['PyTorch', 'Flask', 'CNN + Transformer', 'Monte Carlo Dropout'],
    metrics: [
      { value: 'Aditya-L1', label: 'Satellite data' },
      { value: 'MC Dropout', label: 'Uncertainty est.' },
      { value: 'ISRO 2026', label: 'Hackathon' },
    ],
  },
  {
    id: 'taskflow',
    index: '11',
    title: 'Enterprise TaskFlow',
    tagline: 'Microservices Task & Workflow Platform',
    categories: ['Backend', 'Cloud'],
    status: 'Completed',
    summary:
      'Event-driven Java microservices architecture with JWT authentication, Kafka/Redis infrastructure, GitHub Actions CI/CD, and Spring Boot Actuator observability.',
    highlights: [
      'Designed a microservices architecture using Java, Spring Boot, PostgreSQL, Kafka, Redis, and Docker.',
      'Implemented JWT authentication, REST APIs, automated testing, and CI/CD pipelines via GitHub Actions.',
      'Added service health and observability endpoints with Spring Boot Actuator.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Redis', 'Docker', 'GitHub Actions'],
    metrics: [
      { value: 'CI / CD', label: 'GitHub Actions' },
      { value: 'Kafka + Redis', label: 'Messaging / cache' },
      { value: 'Actuator', label: 'Observability' },
    ],
  },
  {
    id: 'yorisoi-ai',
    index: '12',
    title: 'Yorisoi AI',
    tagline: 'Multi-Agent Eldercare Platform · FarAway Hackathon Round 2',
    categories: ['AI/ML', 'Full-Stack'],
    status: 'Completed',
    summary:
      '4-agent LLM workflow coordinating health, safety, care, and orchestration with role-secured dashboards and real-time updates.',
    highlights: [
      'Built a 4-agent LLM orchestration workflow covering health monitoring, safety checks, care coordination, and central routing.',
      'Shipped role-secured dashboards with real-time updates powered by Next.js, TypeScript, Groq, Gemini, and PostgreSQL.',
      'Collaborated in a 4-person team from concept to working demo, advancing to FarAway Hackathon Round 2.',
    ],
    stack: ['Next.js', 'TypeScript', 'Groq', 'Gemini API', 'PostgreSQL'],
    metrics: [
      { value: '4 Agents', label: 'LLM workflow' },
      { value: 'Round 2', label: 'FarAway Hackathon' },
      { value: '4-Person', label: 'Team build' },
    ],
  },
  {
    id: 'void',
    index: '13',
    title: 'VOID',
    tagline: 'Privacy-First Real-Time Communication Platform',
    categories: ['Web', 'Full-Stack'],
    status: 'Completed',
    summary:
      'Event-driven communication app offering anonymous messaging, peer-to-peer WebRTC voice chat, and zero-persistence ephemeral rooms.',
    highlights: [
      'Built a privacy-first chat platform with anonymous messaging, peer-to-peer voice chat, and zero-persistence rooms.',
      'Engineered an event-driven real-time architecture using React, Socket.io, and WebRTC.',
    ],
    stack: ['React', 'Socket.io', 'WebRTC'],
    metrics: [
      { value: 'P2P Voice', label: 'WebRTC media' },
      { value: 'Zero-Store', label: 'Ephemeral rooms' },
    ],
  },
];
