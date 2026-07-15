export const personalInfo = {
  name: "Garapati Srimanikanta",
  title: "Full-Stack Developer",
  email: "srimanikantagarapati12@gmail.com",
  phone: "+91-8917611699",
  linkedin: "https://linkedin.com/in/srimanikanta",
  github: "https://github.com/mani5140",
  summary:
    "Full-Stack Developer with 2+ years shipping scalable web applications across React.js, Next.js, NestJS, and FastAPI. Hands-on experience integrating GenAI features using LangChain, LangGraph, and Amazon Bedrock into production SaaS platforms.",
};

export const skills = {
  Languages: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "HTML5", "CSS"],
  Frontend: ["React.js", "Next.js", "Angular", "Redux Toolkit", "RTK Query", "Tailwind CSS"],
  Backend: ["FastAPI", "NestJS", "Express.js", "Node.js", "REST APIs", "JWT", "OAuth 2.0"],
  "AI/GenAI": ["LangChain", "LangGraph", "LangSmith", "RAG Pipelines", "Tool-based Agents", "pgvector", "Amazon Bedrock"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  "Tools & DevOps": ["Git", "Docker", "Kafka", "CI/CD", "AWS (EC2, S3, API Gateway, Lambda, Step Functions, SQS)"],
};

export const experience = [
  {
    company: "InfoObjects",
    role: "Full-Stack Developer",
    location: "Jaipur, Rajasthan",
    period: "Apr. 2024 – Present",
    highlights: [
      "Led a React 18 migration with code splitting and lazy loading, resulting in noticeably faster page loads and measurable improvement in user satisfaction scores.",
      "Shipped production GenAI features across client projects using LangChain, LangGraph, and Amazon Bedrock — designed tool-based agentic systems with RAG pipelines, pgvector semantic search, and context-aware LLM orchestration.",
      "Engineered scalable backend services in FastAPI and NestJS with RESTful APIs, PostgreSQL data models, RBAC middleware, and multi-tenant schema isolation.",
      "Designed AI-powered document validation workflows on AWS serverless infrastructure (Lambda, SQS, Step Functions, S3), handling asynchronous pipelines for high-volume document workloads.",
      "Integrated RTK Query for server-state management across Angular and React codebases, reducing redundant API calls and improving data-fetch performance on complex dashboards.",
    ],
  },
  {
    company: "Netefie",
    role: "Software Development Intern",
    location: "Remote",
    period: "Sep. 2023 – Mar. 2024",
    highlights: [
      "Worked on NQure, a multi-tenant Hospital Management SaaS — contributed to schema-per-tenant architecture and OAuth 2.0 + JWT authentication flows across the full stack.",
      "Developed CRUD APIs for appointment booking, billing, and prescriptions in Express.js; implemented role-aware UI components in Next.js with protected routing based on session context.",
      "Handled database lifecycle tasks including migrations, tenant data seeding, and automated schema provisioning as part of new hospital onboarding workflows.",
    ],
  },
];

export const projects = [
  {
    title: "IDEA AI Proofing (Epsilon)",
    tech: ["React.js", "FastAPI", "AWS Bedrock", "pgvector", "Lambda", "S3", "SQS"],
    description:
      "Enterprise document validation platform on AWS enforcing rule-based compliance with RAG-powered retrieval and a tool-based agentic system using LangGraph.",
    highlights: [
      "Architected a fully serverless platform with RAG-powered retrieval via pgvector and tool-based agentic system using LangGraph.",
      "Engineered asynchronous document processing pipelines (Lambda, Step Functions, SQS, S3) handling 1000+ page PDFs via batch processing and parallel execution.",
      "Delivered 20+ custom AI tools for validation tasks including QR/barcode verification, structured data extraction, website validation, and external data reconciliation.",
      "Developed an AI Playground frontend for prompt testing, document interactions, and real-time LLM response streaming via Server-Sent Events (SSE).",
    ],
    featured: true,
  },
  {
    title: "Azure Sprint Automation",
    tech: ["React.js", "TypeScript", "RTK Query", "Azure DevOps REST API"],
    description:
      "React SPA to automate Azure DevOps sprint planning with GenAI-powered user story and task generation, cutting sprint setup time from hours to minutes.",
    highlights: [
      "Developed GenAI-powered user story and task generation, cutting sprint setup time from hours to minutes.",
      "Leveraged RTK Query for server-state management with intelligent caching, eliminating redundant API calls across 200+ nested work items.",
      "Designed a real-time sprint analytics dashboard with interactive visualizations, team effort breakdowns, and resource allocation tracking.",
    ],
    featured: true,
  },
  {
    title: "NQure – Hospital Management System",
    tech: ["Next.js", "Express.js", "TypeORM", "PostgreSQL", "MongoDB"],
    description:
      "Multi-tenant Hospital Management SaaS with schema-per-tenant architecture, OAuth 2.0 authentication, and RBAC middleware.",
    highlights: [
      "Implemented tenant-resolution middleware extracting JWT claims to identify organizations and route requests to correct isolated PostgreSQL schemas.",
      "Integrated Google OAuth 2.0 and JWT authentication with RBAC middleware scoping access for patients, doctors, nurses, and administrators.",
      "Introduced per-tenant database connection caching and authored TypeORM migration scripts to automate schema creation on new hospital onboarding.",
    ],
    featured: true,
  },
];

export const education = {
  university: "Lovely Professional University",
  location: "Jalandhar, Punjab",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  period: "Sep. 2020 – Jun. 2024",
};
