export const defaultPortfolio = {
  // 1. HERO + ABOUT + CONTACT
  profile: {
    name: "Rounak Yadav",
    introduction: "Hi, I'm Rounak Yadav",
    headline: "Full Stack Developer",
    roles: [
      "Full Stack Developer",
      "Backend Developer",
      "Python Developer",
    ],
    tagline:
      "Building scalable web applications and intelligent solutions.",

    about:
      "I am a Computer Science Engineering student passionate about full stack development, backend technologies, cloud computing and AI.",

    image: "https://raw.githubusercontent.com/Rounakyadav1729/alltrials/refs/heads/main/My%20Image.png",
    resumeUrl: "https://drive.google.com/file/d/1jfopl7780cFYpG_vpLNRbng6LYuOx6VE/view?usp=sharing",

    location: "India",
    email: "",
    availability: "Open to opportunities",

    careerInterests: [
      "Software Development",
      "Backend Development",
      "Cloud Computing",
      "Artificial Intelligence",
    ],

    technicalInterests: [
      "MERN Stack",
      "Python",
      "Machine Learning",
      "IoT",
      "Cloud Technologies",
    ],
  },

  // 2. SKILLS
  skills: [
    {
      _id: "skill1",
      name: "React",
      category: "Frontend",
      proficiency: 85,
      icon: "react",
    },
    {
      _id: "skill2",
      name: "Node.js",
      category: "Backend",
      proficiency: 85,
      icon: "nodejs",
    },
    {
      _id: "skill3",
      name: "MongoDB",
      category: "Database",
      proficiency: 80,
      icon: "mongodb",
    },
    {
      _id: "skill4",
      name: "Python",
      category: "Programming",
      proficiency: 85,
      icon: "python",
    },
    {
      _id: "skill5",
      name: "JavaScript",
      category: "Programming",
      proficiency: 85,
      icon: "javascript",
    },
  ],

  // 3. PROJECTS
  projects: [
    {
      _id: "project1",
      title: "School Management System",
      description:
        "A web-based school management platform for managing students, teachers, fees and administrative operations.",
      details:
        "Developed a school management system featuring an admin dashboard, student management, teacher management and fee tracking.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
      ],
      image: "https://raw.githubusercontent.com/Rounakyadav1729/alltrials/refs/heads/main/Screenshot%202026-12-23%20212428.png",
      githubUrl: "",
      liveUrl: "https://schoolclient-three.vercel.app/",
    },
    {
      _id: "project2",
      title: "Stock Sense",
      description:
        "Smart inventory management and demand forecasting system.",
      details:
        "An inventory management application that uses historical sales data to forecast product demand and monitor stock levels.",
      technologies: [
        "React",
        "Python",
        "Machine Learning",
      ],
      image: "https://github.com/Rounakyadav1729/alltrials/blob/main/Screenshot%202026-12-23%20213021.png?raw=true",
      githubUrl: "",
      liveUrl: "https://smart-inv-ckwn.vercel.app/",
    },
  ],

  // 4. EDUCATION
  education: [
    {
      _id: "education1",
      degree: "B.Tech",
      institution: "MJP Rohilkhand University",
      field: "Computer Science and Engineering",
      startYear: "2023",
      endYear: "2027",
      description: "Undergraduate studies in Computer Science.",
    },
  ],

  // 5. EXPERIENCE
  // experience: [],

  // 6. CERTIFICATIONS
  // certifications: [],

  // 7. SOCIAL LINKS
  social: [],

  // 8. SETTINGS
  settings: {
    siteTitle: "Rounak Yadav | Portfolio",
    logoText: "Rounak",
    footerText: "Building ideas into digital experiences.",

    sections: {
      hero: true,
      about: true,
      skills: true,
      projects: true,
      experience: true,
      services: true,
      contact: true,
    },

    services: [
      {
        title: "Web Development",
        description:
          "Building responsive and modern web applications.",
        icon: "code",
      },
      {
        title: "Backend Development",
        description:
          "Developing APIs, databases and server-side applications.",
        icon: "server",
      },
      {
        title: "Database Management",
        description:
          "Designing and managing application databases.",
        icon: "database",
      },
      {
        title: "AI & Automation",
        description:
          "Exploring intelligent systems and workflow automation.",
        icon: "brain",
      },
    ],

    navigation: [
      { label: "Home", href: "#home", enabled: true },
      { label: "About", href: "#about", enabled: true },
      { label: "Skills", href: "#skills", enabled: true },
      { label: "Projects", href: "#projects", enabled: true },
      { label: "Experience", href: "#experience", enabled: true },
      { label: "Services", href: "#services", enabled: true },
      { label: "Contact", href: "#contact", enabled: true },
    ],
  },
};
