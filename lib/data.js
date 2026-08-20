// lib/data.js
// Single source of truth for portfolio content.
// Edit the values below to update the entire site.

export const profile = {
  name: "Varsha Rajeev",
  role: "Full Stack Developer & AI Enthusiast",
  tagline: "Code. Create. Innovate.",
  objective:
    "Aspiring Full Stack Developer pursuing an MCA at CHRIST (Deemed to be University), passionate about building intelligent, scalable web applications that merge clean design with powerful functionality. Eager to apply skills in full-stack development and AI-driven problem solving to create real-world impact through technology.",
  bio: "Varsha Rajeev is a Full Stack Developer and MCA student at CHRIST (Deemed to be University), Bangalore, with a strong foundation in computer applications built during her undergraduate studies at Yenepoya University. She thrives at the intersection of design and logic — turning complex problems into intuitive, user-friendly applications. From building AI-powered tools like sentiment analyzers and fraud detectors to crafting community-driven web platforms, Varsha brings curiosity, precision, and a builder's mindset to every project she takes on. She believes great software should be both smart and simple to use.",
  location: "Bangalore, India",
  status: "Open to opportunities",
};

export const education = [
  {
    id: "edu-1",
    degree: "Master of Computer Applications (MCA)",
    institution: "CHRIST (Deemed to be University), Bangalore",
    period: "Currently Pursuing",
    note: "Focused on full-stack development, AI/ML, and modern software engineering practices.",
  },
  {
    id: "edu-2",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Yenepoya University",
    period: "Completed",
    note: "Built a strong foundation in programming, data structures, and computer fundamentals.",
  },
];

export const skills = {
  languages: ["Python", "Java", "JavaScript", "C"],
  fullStack: [
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Tailwind CSS",
    "REST APIs",
    "Git & GitHub",
  ],
};

export const projects = [
  {
    id: "1",
    slug: "community-webpage",
    title: "Community Webpage",
    category: "Web",
    summary:
      "A community engagement platform where members connect, share updates, and participate in discussions and events.",
    description:
      "A full-stack community platform built to bring people together around shared interests. Members can create profiles, post updates, join discussion threads, and RSVP to community events. The app focuses on a clean, welcoming interface and real-time-feeling interactions, backed by a REST API and a document database for flexible content modeling.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    link: "",
    github: "https://github.com/Varsharajeev/communityspherecia",
  },
  {
    id: "2",
    slug: "emosense-pro",
    title: "EmoSense Pro",
    category: "AI",
    summary:
      "An AI-powered sentiment analysis tool that reads text and detects the emotion behind it in real time.",
    description:
      "EmoSense Pro uses natural language processing to classify text input into sentiment categories (positive, negative, neutral) and surface the underlying emotional tone. Built to help understand customer feedback, reviews, and social posts at a glance, it processes text through a trained NLP pipeline and returns instant, easy-to-read sentiment insights.",
    tech: ["Python", "NLP", "Flask", "Machine Learning"],
    link: "",
    github: "",
  },
  {
    id: "3",
    slug: "pet-adoption-website",
    title: "Pet Adoption Website",
    category: "Web",
    summary:
      "A platform connecting shelters and adopters — browse pets, view profiles, and submit adoption requests.",
    description:
      "Built to make pet adoption simple and personal. Shelters can list pets with photos and details, while adopters can browse by species, breed, and age, then submit adoption requests directly through the platform. The app includes a clean listing grid, detailed pet profile pages, and a request-tracking flow.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "",
    github: "",
  },
  {
    id: "4",
    slug: "ai-resume-scanner",
    title: "AI Resume Scanner",
    category: "AI",
    summary:
      "Parses resumes and scores them against job descriptions using AI-driven text analysis.",
    description:
      "An intelligent screening tool that parses uploaded resumes, extracts key skills and experience, and scores the match against a given job description using NLP techniques. Designed to give job seekers instant feedback on how well their resume aligns with a role, and to help recruiters shortlist faster.",
    tech: ["Python", "NLP", "Flask", "Text Parsing"],
    link: "",
    github: "",
  },
  {
    id: "5",
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    category: "AI",
    summary:
      "A machine learning model that flags potentially fraudulent transactions from transaction data.",
    description:
      "A classification model trained on transaction data to identify patterns associated with fraudulent activity. The pipeline includes data preprocessing to handle class imbalance, feature scaling, and evaluation of multiple classification algorithms to maximize fraud-detection accuracy while minimizing false positives.",
    tech: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
    link: "",
    github: "",
  },
];

export const achievements = {
  certifications: [
    { title: "Power BI", issuer: "Coursera", year: "" },
    { title: "Full Stack Development", issuer: "Coursera", year: "" },
    { title: "Python Programming", issuer: "Coursera", year: "" },
    { title: "Oracle SQL", issuer: "Coursera", year: "" },
  ],
  internships: [
    { title: "Virtual Internship", issuer: "IBM", year: "" },
    { title: "Virtual Internship", issuer: "TCS", year: "" },
  ],
  awards: [
    // Add your awards / recognitions here, e.g.:
    // { title: "Best Project Award", issuer: "CHRIST University", year: "2025" },
  ],
};

export const contact = {
  email: "varsharajeev34@gmail.com",
  linkedin: "https://www.linkedin.com/in/varsha-rajeev-077974212/",
  github: "https://github.com/Varsharajeev",
  location: "Bangalore, India",
};
