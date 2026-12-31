// Single source of truth for every fact published on dar4datascience.com.
// Derived from ~/Documents/Curriculum-Vitae (candidate-facts.md, detailed_cv.qmd).
// Do NOT add claims that are not confirmed there.

export const SITE_URL = "https://dar4datascience.com";

export const person = {
  name: "Daniel Amieva Rodriguez",
  givenName: "Daniel",
  familyName: "Amieva Rodriguez",
  jobTitle: "Senior Data Engineer",
  headline:
    "Senior Full-Stack Data Engineer | Data Lakes from Scratch | Multi-Cloud (AWS, GCP, Azure) | Backend-to-Analytics Delivery",
  tagline:
    "I own the whole data path: backend modules that emit the data, third-party API integrations that enrich it, the lake or warehouse that stores it, and the BI and AI layer that serves it. I architect data lakes from scratch or take over and optimize existing ones, across AWS, GCP, and Azure.",
  location: { city: "Mexico City", country: "Mexico", countryCode: "MX" },
  email: "danielamieva@dar4datascience.com",
  linkedin: "https://www.linkedin.com/in/dar-4-ds",
  github: "https://github.com/dar4datascience",
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Fluent" },
  ],
  yearsOfExperience: "7",
  summary:
    "Daniel Amieva Rodriguez is a Senior Full-Stack Data Engineer based in Mexico City with 7 years of experience delivering data platforms end to end across AWS, GCP, and Azure. He architects data lakes from scratch (a medallion lake on AWS Glue, Step Functions, Lambda, and DMS at TeamStation AI) and takes over existing platforms to optimize them (BigQuery tuning and asset decommissioning worth USD 1M+ per year at Rackspace Technology; 40% faster Spark SQL at DiDi Food). He works the full stack of the data path: FastAPI and Django backend modules that send application data into the lake, integrations with 10+ third-party services and APIs (Azure Monitor, ServiceNow, LeanIX, SharePoint, Power BI, CleverTap, ThoughtSpot), cross-cloud streaming (AWS to BigQuery via Kafka), CI/CD and infrastructure as code, and LLM/MCP integration so business users and AI agents can query governed data. Previous roles: Rackspace Technology, Baz Super App, DiDi Food, and DGTIC UNAM.",
  differentiators: [
    "Architects data lakes from scratch (medallion architecture on AWS serverless) and optimizes inherited platforms (BigQuery, Spark, Databricks).",
    "Full-stack ownership: builds the FastAPI/Django backend modules that emit data, the pipelines that move it, and the BI/AI layer that serves it.",
    "Connects third-party services into the platform: 10+ enterprise APIs at Rackspace (Azure Monitor SDK, LeanIX OData, ServiceNow, SharePoint, Power BI), CleverTap at Baz, ThoughtSpot at TeamStation AI.",
    "Multi-cloud delivery: AWS (Glue, Lambda, Step Functions, DMS, SAM), GCP (BigQuery, Dataform, Dataproc, Dataflow, Pub/Sub), Azure (AD, Monitor, Fabric), including cross-cloud streaming from AWS to BigQuery with Kafka.",
    "Self-starter with measurable outcomes: USD 1M+ annual savings, deployments cut from 60 to 2 minutes, ~40% compute cost and ~60% processing-time reductions.",
  ],
} as const;

export type Role = {
  company: string;
  title: string;
  start: string; // ISO yyyy-mm or yyyy
  end: string | null; // null = present
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
};

export const experience: Role[] = [
  {
    company: "TeamStation AI",
    title: "Senior Data Engineer",
    start: "2025-05",
    end: null,
    location: "Remote (Mexico City) — consultancy for international clients",
    summary:
      "Architected an enterprise medallion data lake from scratch on AWS serverless and shipped self-service, natural-language analytics for business stakeholders.",
    highlights: [
      "Architected a ground-up medallion data lake (bronze/silver/gold) with custom Python packages and AWS Glue, Step Functions, Lambda, and DMS streaming.",
      "Replaced Spark-heavy jobs with a DuckDB + Lambda architecture, cutting compute costs ~40% and processing time ~60% versus the equivalent Glue cluster approach.",
      "Moved the lakehouse onto Apache Iceberg tables queried through DuckDB, replacing the previous table format to cut storage and compute cost while keeping the gold layer query-ready.",
      "Owned the analytics domain across 12+ customer accounts: dimensional models (star schema, slowly changing dimensions), governed metric definitions, and curated feature and training datasets reused across teams.",
      "Ran shell automation on Linux (bash, cron, SSH, log analysis) alongside MWAA and Step Functions orchestration, with CloudWatch monitoring and Great Expectations checks wired into CI.",
      "Developed REST API endpoints with FastAPI and contributed to the Django backend, owning features end to end from API design to production deployment.",
      "Offloaded analytics from the main application database into a dedicated PostgreSQL data warehouse and integrated ThoughtSpot BI for natural-language querying (NLQ).",
      "Built an AI-enhanced Quarto documentation system covering Step Functions, Lambdas, and custom packages to speed up team onboarding.",
      "Implemented CI/CD with GitHub Actions and infrastructure as code with AWS SAM, CloudFormation, and Terraform.",
    ],
    technologies: [
      "Python",
      "SQL",
      "PostgreSQL",
      "AWS Glue",
      "AWS Step Functions",
      "AWS Lambda",
      "AWS DMS",
      "DuckDB",
      "FastAPI",
      "Django",
      "ThoughtSpot",
      "GitHub Actions",
      "AWS SAM",
      "CloudFormation",
      "Terraform",
      "Quarto",
      "AWS MWAA",
      "AWS Redshift",
      "CloudWatch",
      "Glue Data Catalog",
      "Iceberg",
      "dbt Cloud",
      "Great Expectations",
      "LangChain",
      "Bash",
    ],
  },
  {
    company: "Rackspace Technology",
    title: "Business Intelligence Engineer IV",
    start: "2024",
    end: "2025",
    location: "Remote (Mexico City)",
    summary:
      "Built enterprise ETL automation on BigQuery, created the organization's first Power BI CI/CD pipeline, and led a cost-optimization initiative worth over USD 1,000,000 per year.",
    highlights: [
      "Built Python ETL pipelines executing SQL against BigQuery and connecting 10+ enterprise APIs (Azure Monitor SDK, LeanIX OData, ServiceNow, SharePoint, Power BI); the AskHR pipeline ran hourly with zero manual intervention.",
      "Independently designed and shipped an end-to-end Power BI CI/CD pipeline (Python + GitHub Actions + Azure AD service principals) for 90+ dashboards across 70+ workspaces, cutting deployment time from 60 minutes to 2 minutes.",
      "Led BigQuery SQL performance tuning and decommissioning of stale assets, delivering estimated annual savings exceeding USD 1,000,000 and freeing 1,500+ engineering hours per year.",
      "Built LLM-based applications for HR and BI use cases with OpenAI, Gemini, and agentic AI frameworks.",
      "Worked with Databricks, Delta Lake, Unity Catalog, and GCP Dataproc/Dataflow for large-scale processing.",
      "Built and operated the Databricks analytics platform: Unity Catalog row-level filters and column masks, Databricks SQL, Workflows and Delta Live Tables, model lifecycle in MLflow, models served through Model Serving, and embeddings retrieved through Vector Search.",
      "Designed dimensional models (star schema, slowly changing dimensions) and a governed semantic layer of business metric definitions, validated with Great Expectations suites and A/B test analysis.",
      "Automated pipeline operations with bash and cron on Linux (file staging, reprocesses, log analysis) and monitored runs in CloudWatch.",
    ],
    technologies: [
      "Python",
      "SQL",
      "BigQuery",
      "Dataform",
      "GitHub Actions",
      "Power BI",
      "Azure AD",
      "Databricks",
      "Delta Lake",
      "PySpark",
      "GCP Dataproc",
      "GCP Dataflow",
      "OpenAI API",
      "Gemini API",
      "Tableau",
      "Jira",
      "MLflow",
      "Model Serving",
      "Vector Search",
      "Databricks SQL",
      "Workflows / DLT",
      "Great Expectations",
      "dbt Cloud",
      "AWS Redshift",
      "CloudWatch",
      "Glue Data Catalog",
      "LangChain",
      "Bash",
    ],
  },
  {
    company: "Baz Super App",
    title: "Senior BI Engineer",
    start: "2023",
    end: "2024",
    location: "Mexico City",
    summary:
      "Led cross-cloud financial data streaming and automated marketing analytics on GCP.",
    highlights: [
      "Led sensitive financial data replication from AWS to BigQuery through a Kafka streaming pipeline, coordinating security, cloud, and data teams for compliant real-time availability.",
      "Built and automated a Python ETL pipeline ingesting CleverTap marketing events into BigQuery, scheduled with GitHub Actions cron, enabling self-serve campaign reporting.",
      "Implemented data validation and monitoring across cloud environments; worked with Databricks, Dataproc, Dataflow/Apache Beam, Pub/Sub, Cloud Functions, and Looker.",
      "Tracked experiments in MLflow and served models and embeddings through Model Serving and Vector Search for the models built on the curated datasets.",
      "Modeled finance and marketing domains dimensionally (star schema, slowly changing dimensions) with governed metric definitions, validated with Great Expectations and A/B test analysis of campaign performance.",
    ],
    technologies: [
      "Python",
      "SQL",
      "BigQuery",
      "Kafka",
      "AWS",
      "GCP",
      "Cloud Composer",
      "Pub/Sub",
      "Apache Beam",
      "Databricks",
      "Looker",
      "CleverTap",
      "GitHub Actions",
      "MLflow",
      "Model Serving",
      "Vector Search",
      "AWS MWAA",
      "Great Expectations",
      "dbt Cloud",
      "Parquet",
    ],
  },
  {
    company: "DiDi Food",
    title: "Data Engineer / BI Lead",
    start: "2021",
    end: "2023",
    location: "Mexico City",
    summary:
      "Optimized Spark SQL workloads, automated analyst reporting, and led a SQL competency program for the team.",
    highlights: [
      "Tuned Spark SQL jobs via Python profiling and choke-point debugging, achieving a 40% reduction in job execution time.",
      "Parameterized and automated SQL queries previously run manually by business users, saving ~100+ analyst hours per quarter.",
      "Maintained data governance across customer-experience analytics pipelines spanning SQL Server and AWS sources (Athena, Glue, S3).",
      "Modeled customer-experience analytics with dbt Core and Parquet data partitioned in S3, and automated the operational side with bash and cron on Linux.",
      "Designed and led a query competency program that raised the team's internal performance score and unlocked additional compute allocation.",
    ],
    technologies: [
      "Python",
      "SQL",
      "Spark",
      "Presto",
      "Hive",
      "AWS Athena",
      "AWS Glue",
      "AWS S3",
      "Airflow",
      "dbt Core",
      "Tableau",
      "SQL Server",
      "GitLab",
      "Linux",
      "Bash",
    ],
  },
  {
    company: "DGTIC UNAM",
    title: "Data Engineer",
    start: "2019",
    end: "2021",
    location: "Mexico City",
    summary:
      "Built the organization's first data warehouse for online lectures and pioneered Spark adoption for MOOC analytics.",
    highlights: [
      "Pioneered Spark adoption and built the first data warehouse for online lectures during the pandemic.",
      "Collaborated with IT on database architecture and queried MOOC data from PostgreSQL for Big Data analytics.",
    ],
    technologies: ["Python", "SQL", "R", "Spark", "PostgreSQL", "Docker", "Linux"],
  },
];

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Python", "SQL", "PySpark", "R", "JavaScript", "Bash"],
  },
  {
    category: "AWS",
    items: [
      "Glue",
      "Glue Data Catalog",
      "Lambda",
      "Step Functions",
      "MWAA",
      "DMS",
      "S3",
      "Athena",
      "Redshift",
      "RDS",
      "ECS",
      "DynamoDB",
      "IAM",
      "CloudWatch",
      "SAM",
      "CloudFormation",
    ],
  },
  {
    category: "GCP",
    items: [
      "BigQuery",
      "Dataform",
      "Dataproc",
      "Dataflow / Apache Beam",
      "Pub/Sub",
      "Cloud Functions",
      "Cloud Composer",
      "Cloud Storage",
      "Cloud Logging",
    ],
  },
  {
    category: "Data Platforms & Processing",
    items: [
      "Databricks",
      "Databricks SQL",
      "Workflows / Delta Live Tables",
      "MLflow",
      "Model Serving",
      "Vector Search",
      "Delta Lake",
      "Unity Catalog",
      "Apache Iceberg",
      "Spark",
      "DuckDB",
      "Kafka",
      "Presto",
      "Hive",
      "PostgreSQL",
      "Microsoft Fabric",
      "DynamoDB",
      "MongoDB",
      "Parquet",
    ],
  },
  {
    category: "Architecture & Modeling",
    items: [
      "Medallion architecture",
      "ETL/ELT pipeline design",
      "Streaming pipelines",
      "Dimensional modeling (star / snowflake schema)",
      "Slowly changing dimensions (SCD)",
      "Data Vault",
      "Semantic layer and metric definitions",
      "S3 partitioning and compaction",
      "Data governance",
      "Data quality with Great Expectations",
      "dbt Cloud and dbt Core",
    ],
  },
  {
    category: "DevOps & IaC",
    items: [
      "GitHub Actions",
      "GitLab CI",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Bash / cron / SSH",
      "Git / GitHub / GitLab / Bitbucket",
      "Jira",
      "Confluence",
    ],
  },
  {
    category: "BI & Analytics",
    items: ["Power BI", "Tableau", "Looker", "ThoughtSpot (NLQ)", "Quarto"],
  },
  {
    category: "AI Engineering",
    items: [
      "LLM integration (OpenAI, Gemini, Vertex AI)",
      "Agentic frameworks: LangGraph, LangChain, CrewAI, Google ADK",
      "Model Context Protocol (MCP)",
      "OpenRouter",
      "Ollama",
      "RAG and vector search",
      "Structured outputs",
      "Natural-language querying",
    ],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Django", "REST APIs", "OOP"],
  },
];

export const certifications = [
  {
    name: "LLM Engineering with Structured Outputs",
    issuer: "Weights & Biases",
    year: 2025,
  },
  {
    name: "CI/CD for Machine Learning (GitOps)",
    issuer: "Weights & Biases",
    year: 2024,
  },
  {
    name: "Microsoft Certified: Azure AI Engineer Associate (AI-102)",
    issuer: "Microsoft",
    year: 2025,
  },
  {
    name: "Applying Machine Learning and AI Services on AWS",
    issuer: "Cloud Academy",
    year: 2023,
  },
  {
    name: "31 Google Cloud skill badges, Data Engineering and ML paths",
    issuer: "Google Cloud Skills Boost",
    year: 2023,
  },
];

export const education = [
  {
    institution: "Universidad Nacional Autónoma de México (UNAM)",
    degree: "Specialization, Data Science",
    start: 2019,
    end: 2020,
  },
  {
    institution: "Universidad Nacional Autónoma de México (UNAM)",
    degree: "Bachelor's degree, Economics",
    start: 2015,
    end: 2021,
  },
];

export const projects: {
  name: string;
  description: string;
  url: string;
  demo?: string;
  featured?: boolean;
  tags: string[];
}[] = [
  {
    name: "AI-POC — Agentic Stack Showcase",
    description:
      "Runs the same research-brief agent pipeline across CrewAI, LangGraph, and Google ADK plus raw OpenRouter model access, unified behind one FastAPI backend streaming live Server-Sent Events (steps, tool calls, guardrail triggers, human-in-the-loop interrupts, token and cost metrics) to a React frontend, documented as a Quarto site.",
    url: "https://github.com/dar4datascience/AI-POC",
    featured: true,
    tags: ["Python", "CrewAI", "LangGraph", "Google ADK", "FastAPI", "React"],
  },
  {
    name: "Presidio Cross-Sector Data Privacy POC",
    description:
      "End-to-end proof of concept built on Microsoft Presidio that de-identifies realistic data across four regulated industries (banking, marketing, logistics, healthcare) with a LangGraph-orchestrated privacy pipeline and a deterministic release gate before any payload reaches an external LLM.",
    url: "https://github.com/dar4datascience/presidio-poc",
    featured: true,
    tags: ["Python", "Microsoft Presidio", "LangGraph", "Data privacy", "PII de-identification"],
  },
  {
    name: "Local LLM for Bank Statements",
    description:
      "Runs a local model (Ollama) with structured output over sensitive bank statements, so records are extracted without sending financial data to a third party.",
    url: "https://github.com/dar4datascience/Local-LLM-4-MX-Bank-Statements",
    featured: true,
    tags: ["R", "Ollama", "Local LLM", "Structured outputs"],
  },
  {
    name: "OpenSearch Vector Database",
    description:
      "Vector database built on OpenSearch for embedding retrieval (Python, Jupyter).",
    url: "https://github.com/dar4datascience/opensearch-vector-db",
    tags: ["Python", "OpenSearch", "Vector search", "Jupyter"],
  },
  {
    name: "DatosMex",
    description:
      "Python client for Mexico's open statistical databases, handling pagination and rate limits so the public APIs can be queried like a normal data source.",
    url: "https://github.com/dar4datascience/DatosMex",
    tags: ["Python", "REST API", "Open data"],
  },
  {
    name: "Quacky DENUE",
    description:
      "Ingests historical DENUE open data (Mexico's national statistics directory) into DuckDB for analysis.",
    url: "https://github.com/dar4datascience/Quacky-DENUE",
    tags: ["Python", "DuckDB", "Open data"],
  },
  {
    name: "Equal Earth Poipoi",
    description:
      "R Shiny dashboard that compares the area of any two countries under Mercator (EPSG:3395) and Equal Earth (EPSG:8857) projections, overlays each country's Mercator outline on its true shape to quantify distortion (e.g. Greenland ~16×), and compares Latin America as a block against the United States. Projections are re-centred on each country's meridian to avoid antimeridian splits.",
    url: "https://github.com/dar4datascience/Equal-Earth-Poipoi",
    demo: "https://connect.posit.cloud/dar4datascience/content/01a0d67a-ee27-1f9e-1bd8-18a09de36d01",
    featured: true,
    tags: ["R", "Shiny", "sf", "Geospatial", "Posit Connect Cloud"],
  },
  {
    name: "Demo SNIIM Mexico",
    description:
      "End-to-end retrieval example for Mexico's SNIIM market-price system (Secretaría de Economía): discovers available markets, builds date-range queries, downloads the HTML results and parses them into a clean pandas DataFrame with optional CSV export. Documented as a Quarto site.",
    url: "https://github.com/dar4datascience/Demo-SNIIM-Mexico",
    demo: "https://dar4datascience.github.io/Demo-SNIIM-Mexico/",
    featured: true,
    tags: ["Python", "Web scraping", "BeautifulSoup", "pandas", "Quarto"],
  },
  {
    name: "Catálogo Películas Biblioteca Vasconcelos",
    description:
      "Data pipeline that turns the Biblioteca Vasconcelos film collection, published only as PDFs, into a searchable catalog: compares regex, Camelot and hybrid PDF table-extraction methods, enriches titles with TMDB/OMDb metadata and director filmographies, routes hard matches to fuzzy review, and publishes an interactive Quarto + ObservableJS site via GitHub Actions.",
    url: "https://github.com/dar4datascience/Catalogo-Peliculas-Biblioteca-Vasconcelos",
    demo: "https://dar4datascience.github.io/Catalogo-Peliculas-Biblioteca-Vasconcelos/",
    tags: ["Python", "PDF extraction", "TMDB API", "Quarto", "ObservableJS", "GitHub Actions"],
  },
  {
    name: "DuckDB Eurostat MCP Server",
    description:
      "Model Context Protocol server that answers natural-language questions over Eurostat data by translating them to SQL and executing them with the DuckDB Eurostat extension (filter pushdown). Supports Anthropic, OpenAI, Azure OpenAI or local Ollama models, plus dataset discovery and schema inspection.",
    url: "https://github.com/dar4datascience/duckdb-eurostat-mcp",
    tags: ["Python", "MCP", "DuckDB", "LLM", "Text-to-SQL"],
  },
  {
    name: "DuckDB INEGI Extension",
    description:
      "Native DuckDB extension written in C++ that fetches statistical indicators from INEGI (Mexico's national statistics institute) APIs directly in SQL, with token-based authentication and JSON-Stat parsing.",
    url: "https://github.com/dar4datascience/duck_inegi",
    tags: ["C++", "DuckDB", "CMake", "vcpkg", "REST API"],
  },
  {
    name: "Catálogo VideoClub",
    description:
      "Migration of a video-club catalog from an R/targets/Google Sheets pipeline to Python + Parquet: incremental Parquet lookup cache, title matching through an MCP server and OMDb/TMDB APIs, an interactive Quarto + ObservableJS site, and Playwright tests on the rendered output.",
    url: "https://github.com/dar4datascience/Catalogo-VideoClub",
    demo: "https://dar4datascience.github.io/Catalogo-VideoClub/",
    tags: ["Python", "Parquet", "MCP", "Quarto", "ObservableJS", "Playwright"],
  },
  {
    name: "Movie List Maker",
    description:
      "Python app that processes videos of movie covers with spoken titles: OpenCV + Tesseract OCR and OpenAI Whisper extract titles, string-similarity validation reconciles them, and a numbered, timestamped list is published as a Quarto website on GitHub Pages.",
    url: "https://github.com/dar4datascience/Movie-List-Maker",
    demo: "https://dar4datascience.github.io/Movie-List-Maker/",
    tags: ["Python", "OpenCV", "Tesseract OCR", "Whisper", "Quarto"],
  },
  {
    name: "Random YMList Worker",
    description:
      "Cloudflare Worker that serves random YouTube Music playlist URLs by genre from a bundled markdown source, exposing a JSON API.",
    url: "https://github.com/dar4datascience/random-ymlist-worker",
    tags: ["JavaScript", "Cloudflare Workers", "Serverless", "REST API"],
  },
  {
    name: "Epoxy Shiny Demo",
    description:
      "Movie explorer built with R Shiny, epoxy templating and bslib, compiled with shinylive so it runs entirely in the browser on GitHub Pages with no server.",
    url: "https://github.com/dar4datascience/Epoxy-Shiny-Demo",
    demo: "https://dar4datascience.github.io/Epoxy-Shiny-Demo/",
    tags: ["R", "Shiny", "shinylive", "WebAssembly", "bslib"],
  },
  {
    name: "iCalendar Maker",
    description:
      "Python utility that converts a JSON schedule of workshops into an .ics calendar with reminders, a Todoist import CSV, and a QR code for sharing.",
    url: "https://github.com/dar4datascience/icalendar-maker",
    tags: ["Python", "iCalendar", "Automation"],
  },
  {
    name: "Datos Transporte CDMX",
    description:
      "Open data pipelines for Mexico City public transport (Metrobús, then Metro).",
    url: "https://github.com/dar4datascience/Datos-Transporte-CDMX",
    tags: ["Python", "Open data", "ETL"],
  },
  {
    name: "AWS SAM Cultura CDMX",
    description:
      "Serverless data pipeline for Mexico City cultural events built with AWS SAM.",
    url: "https://github.com/dar4datascience/AWS-SAM-Cultura-CDMX",
    tags: ["AWS SAM", "Lambda", "Serverless"],
  },
  {
    name: "Dynamic QR Code on a Shoestring",
    description: "Low-cost dynamic QR code redirect service.",
    url: "https://github.com/dar4datascience/Dynamic-QR-code-on-a-shoestring",
    tags: ["Serverless", "Cost optimization"],
  },
  {
    name: "Demo Shiny Gemini",
    description: "R Shiny application integrated with the Gemini API.",
    url: "https://github.com/dar4datascience/Demo-Shiny-Gemini",
    tags: ["R", "Shiny", "Gemini"],
  },
  {
    name: "Observable Movie Showcase",
    description: "Interactive movie data visualization with Observable.",
    url: "https://github.com/dar4datascience/Observable-Movie-Showcase",
    tags: ["JavaScript", "Observable", "Data viz"],
  },
  {
    name: "Measuring Inequality with Satellite Images",
    description:
      "Research using NASA Black Marble (VNP46) night-light imagery to estimate inequality.",
    url: "https://github.com/dar4datascience/Measuring-Inequality-with-Satellite-Images",
    tags: ["Remote sensing", "Economics", "Python"],
  },
];

export const services = [
  {
    name: "Data lake architecture — from scratch or takeover",
    description:
      "Design and build data lakes and warehouses on AWS (Glue, Lambda, Step Functions, DMS) or GCP (BigQuery, Dataform, Dataproc, Dataflow) with medallion architecture and infrastructure as code, or audit and optimize an existing platform for cost and performance.",
  },
  {
    name: "Backend-to-lake integration",
    description:
      "End-to-end backend modules (FastAPI, Django, REST APIs) that emit application data into the lake, plus connectors for third-party services and enterprise APIs (ServiceNow, SharePoint, Azure Monitor, CleverTap, BI platforms).",
  },
  {
    name: "Multi-cloud and cross-cloud pipelines",
    description:
      "Production delivery across AWS, GCP, and Azure, including cross-cloud streaming and replication (for example AWS to BigQuery via Kafka) with security and compliance coordination.",
  },
  {
    name: "ETL/ELT pipeline engineering",
    description:
      "Python and SQL pipelines with CI/CD, testing, monitoring, and cost optimization; batch and streaming (Kafka, DMS, Pub/Sub).",
  },
  {
    name: "Analytics engineering & BI automation",
    description:
      "Self-service analytics with Power BI, Tableau, Looker, or ThoughtSpot, including BI deployment pipelines and natural-language querying.",
  },
  {
    name: "AI integration for data teams",
    description:
      "LLM and MCP integrations that let agents and business users query governed data safely; AI-enhanced documentation and automation.",
  },
  {
    name: "Cost & performance optimization",
    description:
      "Query tuning, workload right-sizing, and asset decommissioning with measurable savings (USD 1M+ annual at Rackspace; ~40% compute reduction at TeamStation AI).",
  },
];

// Answer-first FAQ. Questions mirror likely Google / AI Overview queries.
export const faq: { question: string; answer: string }[] = [
  {
    question: "Who is Daniel Amieva Rodriguez?",
    answer:
      "Daniel Amieva Rodriguez is a Senior Data Engineer from Mexico City, Mexico, with 7 years of experience building data platforms on AWS and GCP. He currently works at TeamStation AI and previously held data and BI engineering roles at Rackspace Technology, Baz Super App, DiDi Food, and DGTIC UNAM.",
  },
  {
    question: "What does Daniel Amieva Rodriguez do?",
    answer:
      "He is a full-stack data engineer: he architects cloud data lakes and warehouses from scratch or optimizes existing ones, builds the backend modules (FastAPI, Django) that send application data into the lake, integrates third-party services and APIs, runs Python and SQL ETL/ELT pipelines with CI/CD across AWS, GCP, and Azure, and integrates LLM and MCP tooling so business users and AI agents can query governed data.",
  },
  {
    question: "Is Daniel Amieva Rodriguez a full-stack data engineer?",
    answer:
      "Yes. At TeamStation AI he built a medallion data lake from scratch on AWS (Glue, Step Functions, Lambda, DMS), developed FastAPI endpoints and Django backend features that feed it, and integrated ThoughtSpot for natural-language BI. At Rackspace Technology he connected 10+ enterprise APIs into BigQuery pipelines and shipped a Power BI CI/CD pipeline. At Baz Super App he led AWS-to-BigQuery streaming with Kafka.",
  },
  {
    question: "Can Daniel Amieva Rodriguez build a data lake from scratch?",
    answer:
      "Yes. At TeamStation AI he architected a ground-up medallion data lake (bronze/silver/gold) with custom Python packages on AWS Glue, Step Functions, Lambda, and DMS streaming, replacing Spark-heavy jobs with DuckDB + Lambda for ~40% lower compute cost and ~60% faster processing. At DGTIC UNAM he built the organization's first data warehouse.",
  },
  {
    question: "Does Daniel Amieva Rodriguez work in multi-cloud environments?",
    answer:
      "Yes. He has delivered production work on AWS (Glue, Lambda, Step Functions, DMS, Athena, SAM), GCP (BigQuery, Dataform, Dataproc, Dataflow, Pub/Sub, Cloud Composer), and Azure (Azure AD, Azure Monitor, Microsoft Fabric), including cross-cloud replication of financial data from AWS to BigQuery via Kafka at Baz Super App.",
  },
  {
    question: "Is Daniel Amieva Rodriguez a data engineer?",
    answer:
      "Yes. Daniel Amieva Rodriguez is a Senior Data Engineer. His official titles have included Senior Data Engineer (TeamStation AI), Business Intelligence Engineer IV (Rackspace Technology), Senior BI Engineer (Baz Super App), and Data Engineer / BI Lead (DiDi Food).",
  },
  {
    question: "What technologies does Daniel Amieva Rodriguez specialize in?",
    answer:
      "Python, SQL, PySpark, AWS (Glue, Lambda, Step Functions, MWAA, DMS, S3, Athena, Redshift, SAM), GCP (BigQuery, Dataform, Dataproc, Dataflow), Databricks (Unity Catalog, Delta Lake, MLflow, Model Serving, Vector Search), dbt, Great Expectations, DuckDB, Kafka, PostgreSQL, GitHub Actions, Terraform, and LLM/MCP integration.",
  },
  {
    question: "Where is Daniel Amieva Rodriguez based?",
    answer:
      "Mexico City, Mexico. He works remotely with international clients and is fluent in English and a native Spanish speaker.",
  },
  {
    question: "What is Daniel Amieva Rodriguez's education?",
    answer:
      "A Bachelor's degree in Economics (2015–2021) and a Specialization in Data Science (2019–2020), both from the Universidad Nacional Autónoma de México (UNAM).",
  },
  {
    question: "What measurable results has Daniel Amieva Rodriguez delivered?",
    answer:
      "Estimated annual savings exceeding USD 1,000,000 from BigQuery optimization and asset decommissioning at Rackspace Technology; Power BI deployment time cut from 60 to 2 minutes; ~40% compute cost and ~60% processing-time reduction on AWS at TeamStation AI; 40% faster Spark SQL jobs at DiDi Food.",
  },
  {
    question: "How can I contact Daniel Amieva Rodriguez?",
    answer:
      "Email danielamieva@dar4datascience.com, or connect on LinkedIn at linkedin.com/in/dar-4-ds. Code is on GitHub at github.com/dar4datascience.",
  },
  {
    question: "What is dar4datascience?",
    answer:
      "dar4datascience is the online handle of Daniel Amieva Rodriguez (D.A.R. for data science). It is used for his GitHub account, this website, and his data engineering projects.",
  },
];
