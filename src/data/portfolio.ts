export interface Project {
  id: string
  title: string
  category: string
  year: string
  summary: string
  architecture: string
  keyDetails: string[]
  stack: string[]
  links: Array<{ label: string; url: string }>
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  description: string
}

export interface StackRow {
  category: string
  items: string[]
}

export interface ContactLink {
  label: string
  display: string
  url: string
}

export const projects: Project[] = [
  {
    id: 'ai-macro-tracker',
    title: 'AI Macro Tracker',
    category: 'FULL-STACK / MCP',
    year: '2025–2026',
    summary: 'Multi-client nutrition and training platform sharing a single Python, FastMCP, and PostgreSQL backend.',
    architecture: 'Originally Notion-backed, migrated 1,444 nutrition and fitness records to Render PostgreSQL (asyncpg) served via a FastMCP + Starlette API. Powers three interfaces simultaneously: conversational food logging over iMessage via Poke MCP (/mcp), a passcode-gated Next.js + Capacitor PWA on Vercel, and a native SwiftUI iOS client (Macro-Bit).',
    keyDetails: [
      'Enforces nutrition integrity with USDA, CoFID, and restaurant lookups, mandatory macro-source validation, and Atwater sanity checks (4p + 4c + 9f).',
      'Handles 4:00 AM America/New_York day rollovers and a 1,542-exercise training database across web and iOS.',
    ],
    stack: ['Python', 'FastMCP', 'Starlette', 'PostgreSQL', 'Next.js', 'React', 'Tailwind CSS', 'SwiftUI'],
    links: [
      { label: 'GitHub', url: 'https://github.com/MattMass1/ai-macro-tracker' },
      { label: 'Live App', url: 'https://ai-macro-tracker-swart.vercel.app/' },
    ],
  },
  {
    id: 'bay-area-chest',
    title: 'Bay Area Chest Physicians - Web & Clinical AI',
    category: 'HEALTHCARE / INFRA',
    year: '2025–2026',
    summary: 'Production Next.js web migration, M365 email hardening, and HIPAA-conscious patient intake and billing automations.',
    architecture: 'Migrated a Tampa Bay pulmonology practice (bayareachest.com) from WP Engine to Next.js on Vercel with SSL, hardened Microsoft 365 email authentication (SPF, DKIM, DMARC), and restored Google Search Console indexing. Alongside web infrastructure, built a RAG-backed patient intake assistant (Supabase / pgvector + Claude API) and automated insurance eligibility pipelines.',
    keyDetails: [
      'De-identifies and tokenizes PHI prior to the LLM boundary, backed by Supabase Row-Level Security and immutable audit logs.',
      'Automates Stedi 270/271 real-time insurance eligibility checks and exception routing via n8n, webhooks, and PostgreSQL.',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'pgvector', 'Claude API', 'n8n', 'Stedi', 'PostgreSQL'],
    links: [
      { label: 'Live Site', url: 'https://bayareachest.com' },
      { label: 'Intake Prototype', url: 'https://bacp-chatbot.vercel.app' },
    ],
  },
  {
    id: 'ecotwin',
    title: 'EcoTwin (GatherZero)',
    category: 'WEB APP / MODELING',
    year: '2026',
    summary: 'Event sustainability planner modeling travel, catering, materials, waste, and energy footprints from cited datasets.',
    architecture: 'Built at Bay Hacks to let event organizers quantify baseline emissions and test lower-impact scenarios using sourced EPA, Our World in Data, EPA WARM, and EPA eGRID conversion factors, outputting concrete organizer action plans.',
    keyDetails: [
      'Deterministic factor calculation layer in TypeScript with unit tests (Vitest) and transparent data-source attribution.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Vitest'],
    links: [
      { label: 'GitHub', url: 'https://github.com/MattMass1/gatherzero' },
    ],
  },
  {
    id: 'mcp-health-automation',
    title: 'MCP Health & Automation Integrations',
    category: 'AGENTIC TOOLING',
    year: '2025–2026',
    summary: 'Model Context Protocol connectors for personal biometric telemetry and automated multi-vertical web audits.',
    architecture: 'Configured and extended MCP servers (whoop-mcp with OAuth2/PKCE and poke-mcp-examples on FastMCP) to expose WHOOP biometric recovery metrics and personal logs to Claude, alongside white-labelable n8n workflows (SerpAPI + PageSpeed) generating structured SEO and performance audit reports.',
    keyDetails: [
      'Connects real biometric endpoints and external APIs into structured tool schemas for LLM agents.',
    ],
    stack: ['Python', 'TypeScript', 'FastMCP', 'MCP SDK', 'n8n', 'OAuth2'],
    links: [
      { label: 'whoop-mcp', url: 'https://github.com/MattMass1/whoop-mcp' },
      { label: 'poke-mcp-examples', url: 'https://github.com/MattMass1/poke-mcp-examples' },
    ],
  },
]

export const experience: ExperienceItem[] = [
  {
    role: 'Healthcare Administration & AI Systems',
    company: 'Bay Area Chest Physicians',
    period: 'Current',
    location: 'TAMPA BAY, FL',
    description: 'Led the migration of bayareachest.com to Next.js/Vercel, configured SPF/DKIM/DMARC email security, and built HIPAA-conscious clinical intake assistants (Supabase, Claude API) and n8n + Stedi insurance verification workflows.',
  },
  {
    role: 'Independent AI & Web Developer',
    company: 'Biz21 AI / Independent',
    period: '2023 – Present',
    location: 'TAMPA, FL',
    description: 'Ships full-stack Next.js client sites (including booking/Stripe integrations), custom MCP toolchains, automated audit workflows, and local LLM/agent setups.',
  },
]

export const stack: StackRow[] = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'HTML / CSS'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js (App Router)', 'Tailwind CSS'],
  },
  {
    category: 'AI & Agents',
    items: ['Claude API', 'FastMCP / MCP', 'LangChain', 'RAG (pgvector)', 'n8n', 'Local LLMs'],
  },
  {
    category: 'Data & Infra',
    items: ['MySQL Workbench', 'PostgreSQL', 'Supabase (RLS)', 'Vercel', 'Render', 'Git', 'DNS / M365 Auth'],
  },
]

export const contactLinks: ContactLink[] = [
  {
    label: 'GITHUB',
    display: 'github.com/MattMass1',
    url: 'https://github.com/MattMass1',
  },
  {
    label: 'LINKEDIN',
    display: 'linkedin.com/in/matthew-masson',
    url: 'https://www.linkedin.com/in/matthew-masson/',
  },
  {
    label: 'EMAIL',
    display: 'massmatt371@gmail.com',
    url: 'mailto:massmatt371@gmail.com',
  },
]