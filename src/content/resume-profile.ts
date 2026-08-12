/**
 * Resume-derived factual content — extracted from `resume.pdf` at project root.
 *
 * Source of truth: replace `resume.pdf`, re-run extraction, update this file.
 * Do not parse the PDF at runtime.
 *
 * Last extracted: August 2026 PDF (13 pages).
 */

export type ResumePersonal = {
  name: string;
  title: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
};

export type ResumeSkillGroups = {
  programmingLanguages: string[];
  webTechnologies: string[];
  frameworks: string[];
  databases: string[];
  orm: string[];
  toolsAndPlatforms: string[];
  testing: string[];
  other: string[];
};

export type ResumeExperienceEntry = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | "present";
  location?: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
};

export type ResumeProjectEntry = {
  slug: string;
  name: string;
  duration: string;
  role: string;
  technologies: string[];
  responsibilities: string[];
  featured: boolean;
};

export type ResumeEducationEntry = {
  id: string;
  institution: string;
  credential: string;
  field: string;
  startDate: string;
  endDate: string;
  location?: string;
};

export const resumePersonal: ResumePersonal = {
  name: "Satyaranjan Swain",
  title: "Fullstack Engineer · Senior Python Developer",
  summary:
    "Results-driven Fullstack Engineer with 6 years of experience developing and maintaining robust web applications with Python and React. Proficient in designing RESTful APIs, optimizing database interactions, and implementing scalable solutions, with demonstrated expertise in cloud infrastructure management and delivering high-quality software in collaborative team environments.",
  location: "Gujarat, India",
  email: "satyaranjan8866@gmail.com",
  phone: "+91 8160019741",
  linkedin: "https://linkedin.com/in/satyaranjan-swain-964252142",
};

export const resumeSkillGroups: ResumeSkillGroups = {
  programmingLanguages: ["Python", "JavaScript", "SQL"],
  webTechnologies: ["React", "HTML", "CSS", "Flutter", "REST API"],
  frameworks: ["Django", "Flask", "Redux", "Node.js", "FastAPI"],
  databases: ["MySQL", "PostgreSQL", "MongoDB"],
  orm: ["SQLAlchemy", "Django ORM"],
  toolsAndPlatforms: ["Git", "Docker", "AWS", "Azure", "GCP"],
  testing: ["Robot Framework", "Squish", "PyTest", "Selenium"],
  other: [
    "Object-Oriented Programming (OOP)",
    "Design Patterns",
    "Multi-process architecture",
    "Threading in Python",
    "RESTful APIs",
    "Jupyter Notebook",
    "Tableau",
    "Snowflake",
    "Payment gateway",
    "OAuth2",
    "Celery",
  ],
};

export const resumeExperience: ResumeExperienceEntry[] = [
  {
    id: "exaqode-2025",
    company: "Exaqode Infotech Private Limited",
    role: "Team Lead | Python / Full Stack Developer",
    startDate: "2025-12",
    endDate: "present",
    location: "Ahmedabad",
    description:
      "Team lead managing end-to-end delivery of scalable Python and full-stack web applications, backend services, and client-facing technical work.",
    responsibilities: [
      "Lead a team of developers and manage end-to-end project delivery.",
      "Design and develop scalable web applications using Python and modern technologies.",
      "Architect and implement backend services, RESTful APIs, and database integrations.",
      "Review code and ensure coding standards, quality, security, and performance.",
      "Delegate tasks, track progress, and ensure timely completion of project deliverables.",
      "Troubleshoot technical issues and provide effective solutions for development and production environments.",
      "Collaborate with clients and stakeholders to understand requirements and provide technical updates.",
      "Mentor developers through technical guidance, code reviews, and knowledge sharing.",
      "Work with Docker, cloud infrastructure, CI/CD pipelines, and deployment processes.",
      "Drive technical improvements, adopt best practices, and contribute to overall project and business goals.",
    ],
    achievements: [],
    technologies: [
      "Python",
      "Docker",
      "REST APIs",
      "CI/CD",
      "PostgreSQL",
      "AWS",
    ],
  },
  {
    id: "amoghnya-2023",
    company: "Amoghnya Tech Solutions Pvt. Ltd",
    role: "Senior Python Developer | Team Lead",
    startDate: "2023-02",
    endDate: "2025-12",
    location: "Telangana",
    description:
      "Team lead delivering full-stack Python web applications with Django and Flask, client communication, and engineering standards across multiple projects.",
    responsibilities: [
      "Spearheaded a team of developers, driving the successful delivery of multiple high-quality projects on time and within budget.",
      "Established and managed project timelines, deliverables, and client communication, ensuring alignment with client expectations and business objectives.",
      "Conducted regular team meetings to review progress, set priorities, and address roadblocks, ensuring seamless project execution.",
      "Led the design and development of scalable and maintainable web applications using Python, Django, Flask, and other relevant technologies.",
      "Architected and implemented full-stack solutions, integrating front-end components with back-end services and databases.",
      "Ensured code quality and performance optimization through rigorous code reviews, testing, and continuous integration practices.",
      "Delegated tasks effectively, leveraging team strengths and promoting a collaborative environment to achieve project goals.",
      "Monitored individual and team performance, providing constructive feedback and mentorship to foster professional growth.",
      "Addressed technical and interpersonal challenges within the team, facilitating effective problem-solving and conflict resolution.",
      "Acted as the primary point of contact for clients, providing regular project updates and managing expectations.",
      "Developed strong client relationships through proactive communication and delivering tailored solutions.",
      "Conducted post-project reviews with clients to gather feedback and identify areas for improvement.",
      "Managed project resources, including budget allocation, tool selection, and infrastructure setup.",
      "Collaborated with senior management to align project strategies with organizational goals.",
      "Identified opportunities for process improvements and innovation, driving adoption of new technologies and best practices within the team.",
    ],
    achievements: [],
    technologies: ["Python", "Django", "Flask", "PostgreSQL", "Docker", "AWS"],
  },
  {
    id: "itaims-2022",
    company: "Itaims",
    role: "Senior Python Developer",
    startDate: "2022-06",
    endDate: "2023-02",
    location: "Ahmedabad",
    description:
      "Senior Python developer focused on backend systems, database configuration, code quality, and mentoring junior developers.",
    responsibilities: [
      "Reviewed Python code to run troubleshooting test cases and resolve bug issues.",
      "Designed and configured database and backend applications.",
      "Collaborated with cross-functional teams to define project requirements.",
      "Implemented best practices for code quality, performance optimization, and security.",
      "Provided technical support and mentorship to junior developers.",
      "Integrated third-party services and APIs to enhance application functionality.",
    ],
    achievements: [
      "Achieved a 14% increase in efficiency through database and backend application design and configuration.",
    ],
    technologies: ["Python", "Django", "Flask", "PostgreSQL", "MySQL"],
  },
  {
    id: "aim2door-2021",
    company: "Aim2door Technology",
    role: "Junior Python Developer",
    startDate: "2021-12",
    endDate: "2022-06",
    location: "Ahmedabad",
    description:
      "Junior Python developer building Django web applications with MVC architecture and RESTful integrations.",
    responsibilities: [
      "Implemented MVC architecture in web applications using Django.",
      "Developed remote integration with third-party platforms using RESTful web services.",
      "Assisted in the design and development of backend systems.",
      "Conducted unit and integration testing to ensure application reliability.",
      "Documented code and technical processes for knowledge sharing.",
    ],
    achievements: [],
    technologies: ["Python", "Django", "REST APIs", "MySQL"],
  },
  {
    id: "vrinsoft-2020",
    company: "Vrinsoft Technology",
    role: "Junior Python Developer",
    startDate: "2020-01",
    endDate: "2021-12",
    location: "Ahmedabad",
    description:
      "Junior Python developer working on Django applications, REST integrations, and MySQL database management.",
    responsibilities: [
      "Utilized Django to implement MVC architecture in web applications.",
      "Created remote integrations with third-party platforms through RESTful web services.",
      "Managed MySQL databases, executing queries and writing stored procedures for data normalization.",
    ],
    achievements: [],
    technologies: ["Python", "Django", "MySQL", "REST APIs"],
  },
  {
    id: "peanut-square-2019",
    company: "Peanut Square LLP",
    role: "Junior Python Developer",
    startDate: "2019-01",
    endDate: "2020-01",
    location: "Ahmedabad",
    description:
      "Early-career Python developer contributing to team-based software delivery, code reviews, and maintenance.",
    responsibilities: [
      "Collaborated with team members to develop Python-based software solutions.",
      "Participated in code reviews and helped identify areas for improvement.",
      "Analyzed existing code and implemented enhancements or bug fixes.",
    ],
    achievements: [],
    technologies: ["Python"],
  },
];

export const resumeEducation: ResumeEducationEntry[] = [
  {
    id: "gtu-btech-cs",
    institution: "Gujarat Technological University (GTU)",
    credential: "Bachelor of Technology",
    field: "Computer Science",
    startDate: "2016",
    endDate: "2020",
    location: "Ahmedabad",
  },
];

export function getResumePersonal(): ResumePersonal {
  return resumePersonal;
}
