// Central content source for the portfolio.
// Everything shown across the site is derived from this file.

export const profile = {
  name: "Sneha Singh",
  initials: "SS",
  title: "Data Annotator · LLM Evaluator · AI/ML & Generative AI Enthusiast",
  shortTitle: "AI Data Annotator & LLM Evaluator",
  location: "Ghazipur, Uttar Pradesh, India",
  phone: "8858107018",
  email: "singsneha2326@gmail.com",
  photo: "/sneha.jpg",
  resume: "/Sneha_Singh_Resume.pdf",
  languages: ["Hindi", "English"],
  summary:
    "Dynamic and results-driven professional with 4+ years of combined experience across AI Data Annotation, LLM Evaluation, Digital Marketing, Sales, and Education Technology (EdTech). Experienced in working on AI-related projects with platforms such as Mercor and AfterQuery, with exposure to data labeling, text classification, AI response evaluation, content assessment, and data quality assurance.",
  summaryExtended:
    "Strong expertise in communication, academic counselling, student engagement, and customer relationship management. Demonstrates excellent analytical thinking, attention to detail, and the ability to work with complex guidelines while maintaining accuracy and quality. Passionate about Artificial Intelligence, Machine Learning, Generative AI, and building high-quality datasets to support AI model development and evaluation.",
  socials: [
    { label: "Email", href: "mailto:singsneha2326@gmail.com", icon: "mail" },
    { label: "Phone", href: "tel:+918858107018", icon: "phone" },
  ],
};

export const stats = [
  { value: "4+", label: "Years of Experience" },
  { value: "2", label: "AI Platforms (Mercor, AfterQuery)" },
  { value: "4", label: "Core Projects Delivered" },
  { value: "100%", label: "Focus on Data Quality" },
];

export const highlights = [
  {
    icon: "tag",
    title: "AI Data Annotation",
    text: "Text annotation, data labeling and classification with strict adherence to project guidelines.",
  },
  {
    icon: "check",
    title: "LLM Evaluation",
    text: "Rubric-based evaluation of AI responses for accuracy, relevance, clarity and completeness.",
  },
  {
    icon: "shield",
    title: "Data Quality Assurance",
    text: "Quality checks, validation and consistency reviews across large labeled datasets.",
  },
  {
    icon: "spark",
    title: "Generative AI & NLP",
    text: "Hands-on exposure to LLMs, NLP and AI training-data preparation for model development.",
  },
];

export const experience = [
  {
    role: "AI Data Annotator",
    company: "Mercor",
    meta: "Project-Based · Remote",
    period: "Project-Based",
    points: [
      "Worked on AI data annotation and evaluation-related projects, contributing to the training and improvement of AI models.",
      "Performed text annotation, data labeling, and classification tasks, sorting content into the correct categories as per project requirements.",
      "Reviewed AI-generated responses for accuracy, relevance, and quality, and identified responses that needed improvement.",
      "Followed project-specific guidelines and annotation instructions carefully to deliver consistent and reliable work.",
      "Evaluated text-based content and maintained consistency across labeled datasets.",
      "Conducted quality checks and reviewed annotated data to catch mistakes and keep the data accurate.",
      "Supported AI/ML model training and evaluation workflows by providing clean, well-labeled data and clear feedback.",
    ],
  },
  {
    role: "AI Data Annotator",
    company: "AfterQuery",
    meta: "Project-Based · Remote",
    period: "Project-Based",
    points: [
      "Worked on data annotation and AI-related evaluation tasks in a remote, project-based setup.",
      "Performed data categorization, text labeling, and content classification to organize data for AI use.",
      "Reviewed and evaluated data according to project guidelines, checking that each item met the required standards.",
      "Identified inconsistencies in data and maintained annotation quality throughout the project.",
      "Worked on structured data review and validation tasks to confirm that data was correct and complete.",
      "Followed quality standards and accuracy requirements to ensure dependable output.",
    ],
  },
  {
    role: "Educator",
    company: "Careerfixx (EdTech Company)",
    meta: "EdTech · Remote",
    period: "2023 – 2025",
    points: [
      "Conducted interactive educational sessions and student engagement activities to keep learners involved and motivated.",
      "Addressed student queries and explained complex concepts in simple language so students could understand them easily.",
      "Delivered educational content through presentations and interactive teaching methods.",
      "Prepared handwritten notes and learning materials to help students revise and understand topics better.",
      "Supported students through academic guidance and doubt resolution, helping them move forward with confidence.",
      "Maintained an effective and positive virtual learning environment for online classes.",
    ],
  },
  {
    role: "Digital Marketing & Sales Executive",
    company: "Incomeshala",
    meta: "Sales & Marketing",
    period: "2022 – 2023",
    points: [
      "Managed end-to-end sales activities and customer interactions, from first contact through follow-up.",
      "Implemented basic business automation workflows to make communication faster and more organized.",
      "Supported digital marketing and promotional activities to increase reach and interest in the company's offerings.",
      "Assisted with customer engagement and lead management, keeping track of potential customers and following up on them.",
      "Contributed to improving sales and marketing processes through day-to-day support and feedback.",
    ],
  },
];

export const projects = [
  {
    no: "01",
    title: "AI Data Annotation & Text Classification",
    tags: ["Annotation", "Text Classification", "QA"],
    points: [
      "Performed text-based data annotation, labeling, and categorization for AI-related tasks.",
      "Classified textual information according to predefined annotation guidelines.",
      "Reviewed annotated datasets to identify errors and inconsistencies.",
      "Maintained data accuracy and quality throughout the annotation process.",
    ],
  },
  {
    no: "02",
    title: "LLM Response Evaluation & Quality Assessment",
    tags: ["LLM Eval", "Rubrics", "Factuality"],
    points: [
      "Evaluated AI-generated responses based on accuracy, relevance, clarity, and completeness.",
      "Assessed instruction-following capabilities and response quality.",
      "Identified factual inconsistencies and potentially misleading AI-generated content.",
      "Applied structured evaluation criteria to assess language model outputs.",
    ],
  },
  {
    no: "03",
    title: "AI-Powered Educational Content Evaluation",
    tags: ["EdTech", "Generative AI", "Content Review"],
    points: [
      "Reviewed AI-generated educational content for accuracy and readability.",
      "Evaluated academic responses related to Biology and Science subjects.",
      "Assessed content relevance, conceptual clarity, and educational usefulness.",
      "Explored applications of Generative AI in personalized learning and student support.",
    ],
  },
  {
    no: "04",
    title: "Biological Data Classification & Research",
    tags: ["Biotech", "Research", "Classification"],
    points: [
      "Explored classification and organization of biological information.",
      "Worked with concepts related to Botany, Zoology, Genetics, and Microbiology.",
      "Studied biological data categorization and scientific information validation.",
      "Applied analytical and research skills to organize scientific information.",
    ],
  },
];

export const projectDomains = [
  "AI Data Annotation",
  "LLM Evaluation",
  "Text Classification",
  "AI Response Assessment",
  "Educational AI",
  "Biological Data Classification",
  "Content Quality Assurance",
];

export const education = [
  {
    degree: "Master's Degree in Biotechnology (Pursuing)",
    school: "Meerut Institute of Engineering & Technology (MIET), Meerut",
    period: "Expected Graduation: 2028",
    coursework: [
      "Molecular Biology",
      "Genetic Engineering",
      "Bioinformatics",
      "Immunology",
      "Bioprocess Engineering",
      "Industrial Biotechnology",
      "Biostatistics",
      "Research Methodology",
    ],
  },
  {
    degree: "Bachelor's Degree – Botany & Zoology",
    school: "Purvanchal University",
    period: "2024",
    coursework: [
      "Botany and Plant Science",
      "Zoology and Animal Biology",
      "Cell Biology and Molecular Biology",
      "Genetics and Evolution",
      "Microbiology",
      "Biotechnology Fundamentals",
      "Ecology and Environmental Science",
      "Plant Physiology",
      "Animal Physiology",
      "Biodiversity and Taxonomy",
      "Biological Research Methods",
      "Biochemistry and Life Sciences",
    ],
  },
];

export const skillGroups = [
  {
    category: "AI & Data Annotation",
    skills: [
      "Data Annotation",
      "Data Labeling",
      "Text Classification",
      "Data Categorization",
      "Data Validation",
      "Dataset Review",
      "Data Quality Assurance",
      "Content Moderation",
    ],
  },
  {
    category: "AI / LLM Evaluation",
    skills: [
      "LLM Response Evaluation",
      "AI Output Assessment",
      "Factuality Checking",
      "Instruction Following",
      "Response Relevance",
      "Content Quality Assessment",
      "AI Model Evaluation",
      "Rubric-Based Evaluation",
    ],
  },
  {
    category: "Data Processing",
    skills: [
      "Data Cleaning",
      "Data Organization",
      "Data Verification",
      "Quality Control",
      "Annotation Guidelines",
      "Accuracy Assessment",
      "Structured Data Review",
    ],
  },
  {
    category: "Artificial Intelligence",
    skills: [
      "AI Fundamentals",
      "Machine Learning Fundamentals",
      "Generative AI",
      "Natural Language Processing (NLP)",
      "Large Language Models (LLMs)",
      "AI Training Data Preparation",
    ],
  },
  {
    category: "Digital Marketing & Sales",
    skills: [
      "Lead Generation",
      "Customer Relationship Management (CRM)",
      "Sales Management",
      "Digital Marketing",
      "Customer Engagement",
      "Business Communication",
    ],
  },
  {
    category: "Education & Training",
    skills: [
      "Academic Counselling",
      "Student Mentoring",
      "Educational Content Development",
      "Virtual Classroom Management",
      "Language Training",
      "Presentation Skills",
    ],
  },
  {
    category: "Professional Skills",
    skills: [
      "Communication",
      "Analytical Thinking",
      "Attention to Detail",
      "Problem-Solving",
      "Critical Thinking",
      "Time Management",
      "Research",
      "Team Collaboration",
    ],
  },
];

export const expertiseAreas = [
  "AI Data Annotation",
  "LLM Evaluation",
  "AI Model Training",
  "Data Labeling",
  "Text Classification",
  "AI Response Evaluation",
  "Generative AI",
  "Natural Language Processing",
  "Data Quality Assurance",
  "Dataset Validation",
  "Content Evaluation",
  "AI Training Data",
  "Academic Counselling",
  "Digital Marketing",
  "Sales & Customer Engagement",
  "EdTech",
  "Educational Content Development",
  "Student Mentoring",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];
