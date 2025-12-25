import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, FileText } from "lucide-react";

export const DATA = {
  name: "Abhishek Dhekane",
  initials: "AD",
  url: "https://abhishek-dhekane.vercel.app",
  location: "Pune, India",
  locationLink: "https://www.google.com/maps/place/Pune",
  description:
    "Software Engineer & HPC Enthusiast. BITS Pilani Undergrad. Optimizing algorithms and building Agentic AI systems.",
  summary:
    "I am a final year Computer Science student at [BITS Pilani](https://www.bits-pilani.ac.in/). My passion lies in **High-Performance Computing (CUDA)** and **AI Agents**. I have interned at Dover and Software Tree, where I reduced manual workflows by 90% and built distributed microservices. Currently improving quantum simulations using GPU parallelism.",
  avatarUrl: "/me.jpg",
  skills: [
    "C++",
    "Python",
    "CUDA",
    "React",
    "FastAPI",
    "Docker",
    "MongoDB",
    "Git",
    "Linux",
    "AEM",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/resume.pdf", icon: FileText, label: "Resume" },
  ],
  contact: {
    email: "abhisheks.dhekane@gmail.com",
    tel: "+919370689214",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/asdhekane",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/abhishek-dhekane-6639b1264/",
        icon: Icons.linkedin,
        navbar: true,
      },
      // ERROR FIX: The template requires this "X" entry to exist.
      // I have mapped it to your LinkedIn so it doesn't break, 
      // or you can put a real Twitter URL if you have one.
      X: {
        name: "X",
        url: "https://www.linkedin.com/in/abhishek-dhekane-6639b1264/",
        icon: Icons.linkedin,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "mailto:abhisheks.dhekane@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "Dover India Innovation Center",
      href: "https://www.dovercorporation.com",
      badges: [],
      location: "Bangalore, India",
      title: "Software Engineering Intern",
      logoUrl: "",
      start: "May 2025",
      end: "July 2025",
      description:
        "Architected a full-stack web application to automate domain categorization, reducing manual effort by over 90%. Engineered a high-performance backend with Python FastAPI and multithreading. Powered a BERT-based NLP engine improving classification precision by 50%.",
    },
    {
      company: "Software Tree",
      href: "https://softwaretree.com",
      badges: ["Remote"],
      location: "Campbell, California",
      title: "Software Development Intern",
      logoUrl: "",
      start: "May 2024",
      end: "July 2024",
      description:
        "Engineered microservices enabling seamless data migration between relational and NoSQL databases. Built robust data pipelines from local JSON sources and optimized distributed architecture.",
    },
  ],
  education: [
    {
      school: "BITS Pilani, K.K. Birla Goa Campus",
      href: "https://www.bits-pilani.ac.in/goa/",
      degree: "B.E. in Computer Science",
      logoUrl: "",
      start: "2022",
      end: "2026",
    },
  ],
  projects: [
    {
      title: "Agentic AI Cybersecurity System",
      href: "https://github.com/asdhekane/agentic-cybersec",
      dates: "Jan 2025 - Feb 2025",
      active: true,
      description:
        "Architected a multi-agent cybersecurity ecosystem on the Model-Context-Protocol (MCP) framework to automate the full incident response lifecycle. Integrated a rule-based anomaly detection engine with a pre-trained LLM (distilgpt2) to perform real-time NLP threat simulation and generate autonomous countermeasures, reducing critical response latency from minutes to seconds.",
      technologies: [
        "Python",
        "React",
        "Docker",
        "Redis",
        "LLMs",
        "MCP",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/asdhekane",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "HPC Quantum Solvers (DMRG & ED)",
      href: "https://github.com/asdhekane",
      dates: "Jan 2025 - Present",
      active: true,
      description:
        "Accelerating Density Matrix Renormalization Group (DMRG) and Exact Diagonalization (ED) algorithms for quantum many-body simulations. Leveraged CUDA and MAGMA libraries within Julia to implement distributed parallel approaches, significantly optimizing kernel throughput and scaling matrix operations across GPU nodes.",
      technologies: [
        "Julia",
        "CUDA",
        "MAGMA",
        "Distributed Computing",
        "MPI",
        "HPC",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/asdhekane",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Konkani Keyboard NLP",
      href: "https://github.com/asdhekane",
      dates: "Aug 2024 - Dec 2024",
      active: true,
      description:
        "Implemented Roman-to-Devanagari transliteration with natural language preprocessing for regional keyboard support using AWK and Lex.",
      technologies: [
        "Python",
        "AWK",
        "Lex",
        "NLP",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/asdhekane",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Vue.js & Firebase Auth",
      href: "https://github.com/asdhekane", // Update this to the specific repo link
      dates: "July 2024 - Aug 2024",
      active: true,
      description:
        "Implemented a secure authentication system using Vue.js and Google Firebase. Leveraged Vuex for global state management of user sessions and Vue Router navigation guards to protect sensitive routes. Integrated FirebaseUI for a seamless multi-provider sign-in experience.",
      technologies: [
        "Vue.js",
        "Vuex",
        "Vue Router",
        "Firebase",
        "FirebaseUI",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/asdhekane",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "AIAA Design Build Fly",
      dates: "Sept 2023 - April 2024",
      location: "Wichita, Kansas (USA)",
      description:
        "Fabricated competition aircraft as part of Team Pegasus. Secured 26th Global Rank, 3rd in Asia, and 1st in India.",
      image: "",
      links: [],
    },
    {
      title: "JEE Advanced",
      dates: "2022",
      location: "India",
      description:
        "Secured All India Rank 3662 in one of the most competitive engineering entrance exams in the world.",
      image: "",
      links: [],
    },
    {
      title: "JEE Mains",
      dates: "2022",
      location: "India",
      description:
        "Secured All India Rank 4569 in one of the most competitive engineering entrance exams in the world.",
      image: "",
      links: [],
    },
    {
      title: "MHT-CET",
      dates: "2022",
      location: "Maharashtra, India",
      description:
        "Secured Rank 150 in the state-level engineering entrance exam.",
      image: "",
      links: [],
    }
  ],
} as const;