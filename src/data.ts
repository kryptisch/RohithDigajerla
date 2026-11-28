const careerStart = new Date(2022, 1, 1)

function yearsOfExperience(now = new Date()) {
  const years = (now.getTime() - careerStart.getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  const half = Math.floor(years * 2) / 2
  return `${half % 1 === 0 ? half.toFixed(0) : half.toFixed(1)}+`
}

export const profile = {
  name: 'Rohith Digajerla',
  experience: yearsOfExperience(),
  summary: 'years of experience in production web apps and enterprise GenAI, I build AI agents, RAG and MCP tools on Azure AI Foundry and AWS Bedrock, with Python (FastAPI) backends and React / Next.js frontends.',
  email: 'rohithdigajerla4@gmail.com',
  github: 'https://github.com/kryptisch',
  linkedin: 'https://linkedin.com/in/rohith-digajerla',
  hackerrank: 'https://www.hackerrank.com/kryptischfunk',
  resume: '/Rohith_Digajerla_Resume.pdf',
}

export const roles = [
  {
    title: 'AI Agent Developer',
    line: 'Agentic AI, RAG & MCP tools on Azure AI Foundry and AWS Bedrock.',
    icon: 'bot',
  },
  {
    title: 'Full Stack Developer',
    line: 'FastAPI backends with React / Next.js frontends.',
    icon: 'code',
  },
  {
    title: 'Cloud GenAI Engineer',
    line: 'Azure, AWS & GCP with IaC, CI/CD and keyless security.',
    icon: 'cloud',
  },
] as const

export type Category = 'Agentic AI' | 'Full Stack' | 'Cloud'

export interface Project {
  id: string
  title: string
  org: string
  categories: Category[]
  blurb: string
  metrics: { value: string; label: string }[]
  highlights: string[]
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 'agent-platform',
    title: 'Enterprise AI Agent Platform',
    org: 'EY · Azure AI Foundry',
    categories: ['Agentic AI', 'Full Stack'],
    blurb: 'Full stack platform to build, evaluate and ship AI agents across the enterprise.',
    metrics: [
      { value: '25+', label: 'agents live' },
      { value: '500+', label: 'eval cases' },
      { value: '15 min', label: 'audit packs' },
    ],
    highlights: [
      'FastAPI + Next.js platform powering 25+ production AI agents across 5 teams.',
      'RAG knowledge bases on Azure AI Search grounding agents on 10K+ documents.',
      'LLM-as-judge evaluation gates that block weak agents from release.',
    ],
    stack: ['Python', 'FastAPI', 'Azure AI Foundry', 'Azure OpenAI', 'AI Search', 'Next.js', 'PostgreSQL'],
  },
  {
    id: 'es-review',
    title: 'Agentic RAG Document Reviewer',
    org: 'EY · AWS Bedrock',
    categories: ['Agentic AI', 'Cloud'],
    blurb: 'Claude agent that reviews 100+ page ESIA packages and cites the evidence.',
    metrics: [
      { value: '85%', label: 'retrieval hit' },
      { value: '<10s', label: 'per answer' },
      { value: '-70%', label: 'manual search' },
    ],
    highlights: [
      'Bedrock Agent + Knowledge Bases over OpenSearch Serverless.',
      'Citation-backed findings with page anchors in under 10 s.',
      'One-command boto3 provisioning of new environments in <30 min.',
    ],
    stack: ['Python', 'AWS Bedrock', 'Claude', 'OpenSearch', 'S3', 'boto3'],
  },
  {
    id: 'report-portal',
    title: 'AI Report Generator',
    org: 'EY · Foundry Agents',
    categories: ['Agentic AI', 'Full Stack'],
    blurb: 'Next.js app where 15+ dedicated agents co-write client reports.',
    metrics: [
      { value: '50+', label: 'consultants' },
      { value: '15+', label: 'agents' },
      { value: '2d → 2h', label: 'first draft' },
    ],
    highlights: [
      'One Foundry agent per report template, section-level generate & regenerate.',
      'In-app AI assistant plus grounded uploads and draft versioning.',
      'Shipped via GitHub Actions to Azure App Service.',
    ],
    stack: ['Next.js', 'TypeScript', 'Azure AI Foundry', 'Material UI', 'GitHub Actions'],
  },
  {
    id: 'rag-accelerator',
    title: 'RAG Agent Accelerator',
    org: 'EY · Microsoft Agent Framework',
    categories: ['Agentic AI', 'Cloud'],
    blurb: 'Installable, keyless RAG agent with MCP tools for client Azure tenants.',
    metrics: [
      { value: '2w → 1d', label: 'setup' },
      { value: '0', label: 'API keys' },
      { value: 'MCP', label: 'tooling' },
    ],
    highlights: [
      'Azure AI Search exposed to the agent as an MCP tool.',
      'Managed Identity + RBAC everywhere, zero secrets.',
      'Bicep + azd IaC with private networking and OpenTelemetry.',
    ],
    stack: ['Python', 'Agent Framework', 'MCP', 'AI Search', 'Bicep', 'azd'],
  },
  {
    id: 'healthcare-portal',
    title: 'Healthcare Portal',
    org: 'Egen · Google Cloud',
    categories: ['Full Stack', 'Cloud'],
    blurb: 'Angular + FastAPI portal with BigQuery analytics.',
    metrics: [
      { value: '20+', label: 'APIs' },
      { value: '<300ms', label: 'p95' },
      { value: '1K+', label: 'users' },
    ],
    highlights: [
      '20+ FastAPI REST APIs behind an Angular UI.',
      '10+ Looker Studio dashboards on BigQuery.',
      'Cloud Run + Cloud Build CI/CD with Pytest & Playwright.',
    ],
    stack: ['Angular', 'FastAPI', 'BigQuery', 'Cloud Run', 'Playwright'],
  },
  {
    id: 'chatbot',
    title: 'Conversational AI Chatbot',
    org: 'Egen · Dialogflow CX',
    categories: ['Agentic AI', 'Full Stack'],
    blurb: 'Website assistant with Python webhooks and a React UI.',
    metrics: [
      { value: '5K+', label: 'chats / mo' },
      { value: '<2s', label: 'replies' },
      { value: '40%', label: 'self-served' },
    ],
    highlights: [
      '30+ intents with entity extraction and fallbacks.',
      'Python webhooks for live fulfilment.',
      'React chat widget on the public site.',
    ],
    stack: ['Dialogflow CX', 'Python', 'React'],
  },
]

export interface JobProject {
  name: string
  stack: string
  points: string[]
}

export interface Job {
  role: string
  company: string
  logo: string
  period: string
  current?: boolean
  summary: string
  projects: JobProject[]
  tags: string[]
}

export const experience: Job[] = [
  {
    role: 'Full Stack Python AI Developer',
    company: 'EY GDS',
    logo: '/logos/ey.svg',
    period: 'May 2025 — Now',
    current: true,
    summary: 'Building agentic AI products for enterprise clients on Azure AI Foundry and AWS Bedrock, from Python agents to Next.js UIs.',
    projects: [
      {
        name: 'Enterprise AI Agent Platform',
        stack: 'FastAPI · Azure AI Foundry · AI Search · Next.js',
        points: [
          'Platform behind 25+ production AI agents across 5 business teams.',
          'RAG knowledge bases grounding agents on 10K+ enterprise documents.',
          'LLM-as-judge eval gates on 500+ case datasets block weak agents from release.',
          'Agent lifecycle, tool-grant approvals & audit packs: 2 days → 15 min.',
        ],
      },
      {
        name: 'Agentic RAG Document Reviewer',
        stack: 'AWS Bedrock · Claude · OpenSearch',
        points: [
          'Claude agent reviewing 100+ page ESIA packages with page-cited findings.',
          'Tuned chunking & top-k to ~85% retrieval hit rate; <10 s per answer.',
          'boto3 automation spins up new environments in under 30 minutes.',
        ],
      },
      {
        name: 'AI Report Generator',
        stack: 'Next.js · TypeScript · Foundry Agents',
        points: [
          '15+ report templates, each bound to its own Foundry agent.',
          'In-app AI assistant cut first drafts from ~2 days to <2 hours for 50+ consultants.',
        ],
      },
      {
        name: 'RAG Agent Accelerator',
        stack: 'Agent Framework · MCP · Bicep',
        points: [
          'Installable keyless RAG agent with Azure AI Search as an MCP tool.',
          'Client setup reduced from ~2 weeks to under 1 day.',
        ],
      },
    ],
    tags: ['AI Agents', 'RAG', 'MCP', 'FastAPI', 'Next.js', 'Azure', 'AWS'],
  },
  {
    role: 'Associate Application Developer',
    company: 'Egen.ai',
    logo: '/logos/egen.png',
    period: 'Jul 2022 — May 2025',
    summary: 'Full stack Python and conversational AI on Google Cloud, from event-driven microservices to customer-facing apps.',
    projects: [
      {
        name: 'Healthcare Portal',
        stack: 'Angular · FastAPI · BigQuery',
        points: [
          '20+ FastAPI REST APIs (p95 <300 ms) serving 1,000+ users.',
          '10+ Looker Studio dashboards on BigQuery for operations.',
          'Cloud Run + Cloud Build CI/CD with Pytest & Playwright tests.',
        ],
      },
      {
        name: 'Website Chatbot',
        stack: 'Dialogflow CX · Python · React',
        points: [
          '30+ intents with Python webhooks, handling 5,000+ chats a month.',
          'Resolved ~40% of routine queries without a human.',
        ],
      },
      {
        name: 'Event-driven Microservices',
        stack: 'Flask · FastAPI · Pub/Sub',
        points: ['Python services on Pub/Sub, Cloud Functions, Firestore & Firebase.'],
      },
    ],
    tags: ['FastAPI', 'Angular', 'React', 'GCP', 'Dialogflow CX'],
  },
  {
    role: 'Programmer Analyst Trainee',
    company: 'Cognizant',
    logo: '/logos/cognizant.png',
    period: 'Feb 2022 — Jun 2022',
    summary: 'Started my journey across frontend and backend development.',
    projects: [
      {
        name: 'Full Stack Training',
        stack: 'Spring · Angular · React',
        points: ['Built frontend and backend features using Spring, Angular and React.'],
      },
    ],
    tags: ['Spring', 'Angular', 'React'],
  },
]
export const skillGroups = [
  {
    title: 'AI & Agents',
    icon: 'brain',
    items: ['AI Agents', 'Agentic RAG', 'MCP', 'Tool Calling', 'LangGraph', 'LangChain', 'Azure AI Foundry', 'Azure OpenAI', 'AWS Bedrock', 'Claude', 'LLM Evaluation', 'Prompt Engineering'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: ['Python', 'FastAPI', 'Flask', 'Pydantic', 'REST', 'GraphQL', 'PostgreSQL', 'MySQL'],
  },
  {
    title: 'Frontend',
    icon: 'layers',
    items: ['React', 'Next.js', 'TypeScript', 'Angular', 'Tailwind', 'Material UI'],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    items: ['Azure', 'AWS', 'GCP', 'Docker', 'GitHub Actions', 'Bicep', 'azd'],
  },
  {
    title: 'Testing',
    icon: 'test',
    items: ['Pytest', 'Jest', 'Playwright', 'CodeQL', 'SonarQube'],
  },
] as const

export const certifications = [
  { name: 'Agentic AI Proficient Developer', issuer: 'Microsoft' },
  { name: 'Azure AI Fundamentals', issuer: 'Microsoft' },
  { name: 'Professional Cloud Developer', issuer: 'Google Cloud' },
]

export const education = { degree: 'B.Tech', school: 'MVSR Engineering College', period: '2018 — 2022' }

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Tech' },
  { id: 'contact', label: 'Contact' },
]
