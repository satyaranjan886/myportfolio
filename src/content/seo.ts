/**
 * Page meta descriptions — the only place to edit them.
 *
 * Every route in the sitemap gets a UNIQUE, specific description
 * (under 160 chars). No fabricated claims: copy is fact-based from
 * the site content (services, projects, experience).
 */
export const PAGE_META_DESCRIPTIONS: Record<string, string> = {
  "/":
    "Fullstack engineer with 6 years in production building Python backends, React products, and AI-powered systems on cloud infrastructure.",
  "/about":
    "How I work: fullstack engineering across Python backends, React frontends, and cloud deployments, with team leadership and production AI integrations.",
  "/projects":
    "Filterable index of projects across AI, SaaS, backend, web, mobile, and automation — from RAG and generative AI to data platforms and live streaming.",
  "/case-studies":
    "Outcome-first write-ups of featured work: streaming platforms, generative AI tools, security systems, and data pipelines — client details under NDA.",
  "/experience":
    "Professional timeline: team-lead and senior roles in Python/React delivery, database and backend design, and cloud deployments over six years.",
  "/services":
    "Freelance engineering for AI/LLM integrations, Python backends, SaaS foundations, full-stack products, and Flutter mobile — scoped to the problem.",
  "/resume":
    "Full résumé of Satyaranjan Swain: skills, experience, education, and projects. Download the PDF or print this page.",
  "/contact":
    "Start a project — share the problem, constraints, and what done looks like. I reply within 24 hours; email and direct contact are also listed.",
};

/**
 * Unique meta description per project detail page, keyed by slug.
 * Descriptive of what was built (facts from the project data) — no invented
 * outcomes. Falls back to the project's shortDescription when absent.
 */
export const PROJECT_META_DESCRIPTIONS: Record<string, string> = {
  "real-time-video-streaming-with-wowza-and-python":
    "Real-time live video streaming platform — Wowza Streaming Engine, Django/Flask backend, automated stream management via the Wowza REST API, deployed to AWS.",
  "text-to-image-generator-using-generative-ai":
    "Text-to-image generation app — React and FastAPI wired to Stable Diffusion and DALL·E, with JWT auth, PostgreSQL, and AWS S3 storage.",
  "machine-vault-security-management-system":
    "Security management SaaS for machine vault products — JWT-secured REST APIs, encrypted vault data, CI/CD to AWS/Azure, and Prometheus/Grafana monitoring.",
  "real-time-object-detection-using-opencv-and-yolo":
    "Real-time object detection with OpenCV and YOLO — frame capture and preprocessing, model fine-tuning for varied environments, and an overlaid results UI.",
  "supply-chain-management-system":
    "Supply chain management system — Flask backend, PostgreSQL, and Matplotlib analytics for inventory, orders, and suppliers with role-based authentication.",
  "enterprise-data-warehouse-implementation":
    "Enterprise data warehouse on AWS — Oracle SQL and Informatica ETL into S3, Glue, Redshift, and EMR, with Tableau reporting and Snowflake scale-out.",
  "cloud-data-lake-migration":
    "On-premises data lake migration to AWS S3 — Glue ETL pipelines, data governance and security controls, Redshift/RDS/EMR, and Elasticsearch/Athena access.",
  "web-application-development-for-wind-turbine-performance-prediction":
    "Wind turbine performance prediction — Flask services, PostgreSQL, and machine learning over telemetry, with Matplotlib analytics and role-based access.",
  "data-analytics-platform-for-supply-chain-optimization":
    "Data analytics platform for supply chain optimization — Flask backend, Snowflake and Tableau, Matplotlib insights, and role-based authentication.",
  "iot-data-analysis-for-dairy-refrigerator-temperature-monitoring":
    "IoT temperature monitoring for dairy refrigerators — Flask backend and PostgreSQL with real-time analysis of sensor data and spoilage-risk alerts.",
  "ai-bill-system":
    "AI billing system — Flask and TensorFlow models that analyze billing data and generate invoices, with PostgreSQL, payment-gateway integration, and analytics.",
  "ai-try-dress":
    "Virtual try-on app — TensorFlow and OpenCV computer-vision models let shoppers preview clothes, served through a Flask backend and PostgreSQL.",
};

export function getPageDescription(path: string): string | undefined {
  // The home route resolves with an empty path; its map key is "/".
  const key = path.trim() === "" ? "/" : path;
  return PAGE_META_DESCRIPTIONS[key];
}

export function getProjectDescription(slug: string): string | undefined {
  return PROJECT_META_DESCRIPTIONS[slug];
}
