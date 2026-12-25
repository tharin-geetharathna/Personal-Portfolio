export const profile = {
  name: "Tharin Geetharathna",
  github: "https://github.com/tharin-geetharathna",
  linkedin: "https://www.linkedin.com/in/tharin-geetharathna/",
};

export const certifications = [
  { code: "AI-102", name: "Azure AI Engineer Associate", level: "associate", url: "https://learn.microsoft.com/api/credentials/share/en-us/TharinGeetharathna-7043/8011FDBCCFFB6707?sharingId=51BDC2220E0AAAF4" },
  { code: "AB-620", name: "AI Agent Builder Associate", level: "associate", url: "https://learn.microsoft.com/api/credentials/share/en-us/TharinGeetharathna-7043/3AB6E248319E3109?sharingId=51BDC2220E0AAAF4" },
  { code: "AI-200", name: "Azure AI Cloud Developer Associate", level: "associate", url: "https://learn.microsoft.com/api/credentials/share/en-us/TharinGeetharathna-7043/E2B7E30EAF640A9B?sharingId=51BDC2220E0AAAF4" },
  { code: "AI-900", name: "Azure AI Fundamentals", level: "fundamentals", url: "https://learn.microsoft.com/api/credentials/share/en-us/TharinGeetharathna-7043/1CC27DD6DD06CF3E?sharingId=51BDC2220E0AAAF4" },
] as const;

export const projectCategories = ["AI & agents", "Data & ML", "Full stack"] as const;
type ProjectCategory = (typeof projectCategories)[number];

type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  summary: string;
  goal: string;
  contribution: string[];
  stack: string[];
  flow: [string, string, string];
  visual: "pipeline" | "forecast" | "search" | "report";
  repositoryUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "careerscope",
    name: "CareerScope",
    subtitle: "AI job matching and résumé optimization",
    category: "AI & agents",
    summary: "Matches a résumé to live job listings and explains the skills and experience behind the match.",
    goal: "Help candidates understand why a role fits and what they could improve before applying.",
    contribution: [
      "Built a retrieval pipeline that chunks résumé PDFs, embeds the text, and stores vectors in Qdrant with a separate index for each user.",
      "Developed an asynchronous FastAPI backend that aggregates listings from multiple job APIs and ranks them by embedding similarity.",
      "Designed a LangGraph workflow for fit scoring, skill-gap analysis, and résumé bullet suggestions, with structured output from GPT-OSS 120B (openai/gpt-oss-120b) through Groq’s OpenAI-compatible API.",
    ],
    stack: ["Python", "LangGraph", "LangChain", "Qdrant", "Groq", "GPT-OSS 120B", "FastAPI"],
    flow: ["Résumé PDF", "Retrieve & rank", "Fit explanation"],
    visual: "pipeline",
  },
  {
    slug: "lankamind",
    name: "LankaMIND",
    subtitle: "Manufacturing intelligence for Sri Lanka",
    category: "Data & ML",
    summary: "Forecasts manufacturing output using economic indicators and makes the results available in charts and reports.",
    goal: "Help manufacturers, policymakers, and investors explore trends across Sri Lankan manufacturing subsectors. My contribution was the manufacturing production index forecasting module.",
    contribution: [
      "Engineered and preprocessed economic features such as national consumer prices and GDP data.",
      "Trained and evaluated XGBoost, LightGBM, Prophet, and SARIMA for subsector forecasts.",
      "Tracked experiment parameters and model versions in MLflow, and generated downloadable charts and reports.",
    ],
    stack: ["Python", "XGBoost", "LightGBM", "Prophet", "SARIMA", "MLflow"],
    flow: ["Economic indicators", "Compare models", "Subsector forecasts"],
    visual: "forecast",
  },
  {
    slug: "stocksense-cse",
    name: "StockSense CSE",
    subtitle: "AI financial report analysis",
    category: "Data & ML",
    summary: "Turns Colombo Stock Exchange reports into structured figures that can be compared across reporting periods.",
    goal: "Make it easier to compare financial statements that arrive as PDFs with different reporting periods, units, and formats.",
    contribution: [
      "Built a Gemini pipeline with constrained JSON output to extract statement line items and 13 key metrics.",
      "Handled consolidated versus standalone statements, quarterly versus cumulative figures, and fiscal years that differ from the calendar year.",
      "Added unit normalization, anomaly detection, deterministic recomputation, and human review. Built trend charts and CSV export for the resulting data.",
    ],
    stack: ["React", "Tailwind CSS", "Supabase", "PostgreSQL", "Gemini", "Vercel"],
    flow: ["Financial report", "Extract & validate", "Compare periods"],
    visual: "report",
  },
  {
    slug: "hotel-recommender",
    name: "Hotel Recommender",
    subtitle: "Semantic hotel discovery",
    category: "Full stack",
    summary: "Lets travelers describe the kind of stay they want and discover relevant hotels through semantic search.",
    goal: "Make hotel discovery work with everyday language and combine that with conventional listing filters.",
    contribution: [
      "Built the React interface, Express REST API, and MongoDB data layer.",
      "Embedded hotel descriptions, locations, and pricing for semantic search with MongoDB Atlas Vector Search.",
      "Designed responsive search, results, and hotel detail views with Tailwind CSS and shadcn/ui.",
    ],
    stack: ["React", "Express", "Node.js", "MongoDB Atlas", "Tailwind CSS", "shadcn/ui"],
    flow: ["Natural-language query", "Vector search", "Hotel matches"],
    visual: "search",
  },
];

export type ToolSymbol = "inference" | "api";

export type PlatformTool = { name: string; logo?: string; symbol?: ToolSymbol };

export const platformGroups: { title: string; tools: PlatformTool[] }[] = [
  { title: "Microsoft & cloud", tools: [{ name: "Microsoft Azure", logo: "azure" }, { name: "Microsoft Foundry", logo: "foundry" }, { name: "Copilot Studio", logo: "copilot-studio" }, { name: "Power Platform", logo: "power-platform" }, { name: "Power Automate", logo: "power-automate" }, { name: "Microsoft Entra ID", logo: "entra-id" }, { name: "AWS", logo: "aws" }] },
  { title: "AI & machine learning", tools: [{ name: "Python", logo: "python" }, { name: "LangGraph", logo: "langgraph" }, { name: "TensorFlow", logo: "tensorflow" }, { name: "scikit-learn", logo: "scikitlearn" }, { name: "MLflow", logo: "mlflow" }, { name: "OpenAI API & SDK", symbol: "api" }, { name: "Groq", symbol: "inference" }] },
  { title: "Data & retrieval", tools: [{ name: "Qdrant", logo: "qdrant" }, { name: "MongoDB", logo: "mongodb" }, { name: "PostgreSQL", logo: "postgresql" }, { name: "Redis", logo: "redis" }, { name: "Supabase", logo: "supabase" }] },
  { title: "Web & engineering", tools: [{ name: "FastAPI", logo: "fastapi" }, { name: "React", logo: "react" }, { name: "Node.js", logo: "nodejs" }, { name: "Docker", logo: "docker" }, { name: "Git", logo: "git" }] },
  { title: "AI coding tools", tools: [{ name: "Claude Code", logo: "claude-code" }, { name: "Cursor", logo: "cursor" }] },
];

export type { Project };
