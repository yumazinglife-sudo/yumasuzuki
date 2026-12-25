import portrait from './assets/profile.jpg'
import sonarioImage from './assets/sonario.png'
import finsentryImage from './assets/finsentry.png'

export const profile = {
  name: 'Yuma Suzuki',
  portrait,
  portraitAlt: 'Yuma Suzuki in a Japanese street with cherry blossoms',
  role: 'Senior Software Engineer',
  specialties: ['Python, TypeScript & Next.js', 'AI applications & LLM evaluation'],
  location: 'Tokyo, Japan',
  lead: 'I build dependable backend services, data-intensive systems, and intelligent applications.',
  about: [
    'Software engineer focused on dependable service architecture, data-intensive applications and delivery automation.',
    'Experienced in designing API contracts, improving database access patterns and integrating intelligent processing into business systems. I combine Python and TypeScript development with container-based delivery, testing and operational troubleshooting.',
  ],
}

export const education = { school: 'Tokyo Denki University', japanese: '東京電機大学', period: '2015 – 2019' }

export const contacts = [
  { icon: 'mail', label: 'Email', value: 'yumazinglife@gmail.com', href: 'mailto:yumazinglife@gmail.com' },
  { icon: 'github', label: 'GitHub', value: 'yumazinglife-sudo', href: 'https://github.com/yumazinglife-sudo', external: true },
  { icon: 'linkedin', label: 'LinkedIn', value: 'Yuma Suzuki', href: 'https://www.linkedin.com/in/yuma-suzuki-22918b455/', external: true },
]

export const career = [
  {
    role: 'Senior Backend & Platform Engineer',
    company: 'SCSK Corporation',
    employment: 'Permanent',
    period: 'Jun 2024 – Present',
    location: 'Tokyo, Japan · Hybrid',
    current: true,
  },
  {
    role: 'Backend Software Engineer',
    company: 'NTT DATA',
    employment: 'Permanent',
    period: 'Aug 2020 – May 2024',
    location: 'Tokyo, Japan · On-site',
  },
  {
    role: 'Junior Software Engineer',
    company: 'System Support Inc',
    employment: 'Contract',
    period: 'Oct 2019 – Jul 2020',
    location: 'Tokyo, Japan · On-site',
  },
]

export const skills = [
  { icon: 'skills', title: 'Languages & frameworks', items: ['Python', 'TypeScript', 'Next.js', 'React', 'FastAPI'] },
  { icon: 'server', title: 'Backend & platform', items: ['API design', 'Service architecture', 'Database optimization', 'Container-based delivery', 'Testing & automation'] },
  { icon: 'ai', title: 'AI & intelligent systems', items: ['AI applications', 'LLM evaluation', 'LangGraph', 'Ollama', 'Document analysis', 'Explainable ML'] },
]

export const projects = [
  {
    type: 'AI application',
    title: 'Sonario',
    image: sonarioImage,
    imageWidth: 2200,
    imageHeight: 920,
    imageAlt: 'Sonario interface for document collection analysis and summarization',
    description: 'A local-first document analysis application that identifies recurring themes across collections and summarizes documents, web pages, and videos.',
    highlights: ['Collection-level analysis', 'Local and cloud AI models', 'Markdown and PDF report exports'],
    stack: ['Python', 'Ollama', 'Qwen3', 'OpenAI', 'Gemini'],
    url: 'https://github.com/yumazinglife-sudo/Sonario',
  },
  {
    type: 'Python research automation',
    title: 'Research Agent',
    description: 'A research assistant that decomposes questions, retrieves web and academic sources, and synthesizes findings into structured research reports.',
    highlights: ['Research planning and retrieval', 'Document summarization', 'Source citations and confidence scores'],
    stack: ['Python', 'LangGraph', 'Groq', 'Tavily', 'Streamlit'],
    url: 'https://github.com/yumazinglife-sudo/Research-Agent',
  },
  {
    type: 'Full-stack application',
    title: 'FinSentry',
    image: finsentryImage,
    imageWidth: 1918,
    imageHeight: 907,
    imageAlt: 'FinSentry investigation dashboard with a transaction network graph',
    description: 'A financial crime investigation platform that converts transaction data into investigative context through risk detection, graph analytics, and explainable machine learning.',
    highlights: ['Transaction risk detection', 'Graph-based investigation', 'Case management and SAR generation'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'NetworkX', 'SHAP'],
    url: 'https://github.com/yumazinglife-sudo/FinSentry',
  },
]
