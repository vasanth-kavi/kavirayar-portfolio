export interface Profile {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  resumeSummary: string;
  aboutHighlight: string;
  quote: string;
  github: string;
  linkedin: string;
  portfolio: string;
  resumePath: string;
  idNo: string;
  dept: string;
  validTill: string;
  signature: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export type SkillFamily =
  | "Languages"
  | "Frameworks"
  | "Markup & Styling"
  | "Database"
  | "Tools & VCS"
  | "Concepts";

export interface SkillItem {
  number: number;
  symbol: string;
  name: string;
  family: SkillFamily;
  logoKey: string;
  projects: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  place: string;
  detail: string;
  kind: "education" | "experience";
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  url?: string;
  urlLabel?: string;
}

export const PROFILE: Profile = {
  name: "Kavirayar Sasikumar",
  firstName: "KAVIRAYAR",
  initials: "KS",
  role: ".NET Developer",
  email: "skavirayar@gmail.com",
  phone: "+91 9597652922",
  phoneHref: "tel:+919597652922",
  location: "Chennai, Tamil Nadu",
  resumeSummary:
    "To choose a responsible career opportunity to fully utilize my training and skills, thereby contributing to the success of the company.",
  aboutHighlight:
    "Developing 2D and 3D modeling software for construction projects using WPF (Windows Presentation Foundation) and C#.",
  quote:
    "Committed to applying hands-on training and engineering skills to build dependable software that contributes directly to the team's success.",
  github: "https://github.com/vasanth-kavi",
  linkedin: "https://www.linkedin.com/in/kavirayar-sasikumar/",
  portfolio: "https://vasanth-kavi.github.io/SKAVI-portfolio/",
  resumePath: "/resume.pdf",
  idNo: "KS-2024-NET",
  dept: "B.E. ECE",
  validTill: "2024",
  signature: "S. KAVIRAYAR",
};

export const NAV: NavItem[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const SKILL_FAMILIES: SkillFamily[] = [
  "Languages",
  "Frameworks",
  "Markup & Styling",
  "Database",
  "Tools & VCS",
  "Concepts",
];

export const SKILL_GROUPS: SkillItem[] = [
  {
    number: 1,
    symbol: "Cs",
    name: "C#",
    family: "Languages",
    logoKey: "csharp",
    projects: ["2D/3D Construction Modeling (RGS)"],
  },
  {
    number: 2,
    symbol: "C",
    name: "C",
    family: "Languages",
    logoKey: "c",
    projects: ["Core Programming Foundation"],
  },
  {
    number: 3,
    symbol: "Py",
    name: "Python",
    family: "Languages",
    logoKey: "python",
    projects: ["Scripting & Problem Solving"],
  },
  {
    number: 4,
    symbol: "Js",
    name: "JavaScript",
    family: "Languages",
    logoKey: "javascript",
    projects: ["Sustainability Dashboard (TCS)", "Personal Portfolio Website"],
  },
  {
    number: 5,
    symbol: "Nt",
    name: ".NET",
    family: "Frameworks",
    logoKey: "dotnet",
    projects: ["2D/3D Construction Modeling (RGS)"],
  },
  {
    number: 6,
    symbol: "Re",
    name: "React.js",
    family: "Frameworks",
    logoKey: "react",
    projects: ["Sustainability Dashboard & MAYA AI UI (TCS)"],
  },
  {
    number: 7,
    symbol: "Ht",
    name: "HTML",
    family: "Markup & Styling",
    logoKey: "html5",
    projects: ["Personal Portfolio Website"],
  },
  {
    number: 8,
    symbol: "Ss",
    name: "CSS",
    family: "Markup & Styling",
    logoKey: "css3",
    projects: ["Personal Portfolio Website"],
  },
  {
    number: 9,
    symbol: "Bs",
    name: "Bootstrap",
    family: "Markup & Styling",
    logoKey: "bootstrap",
    projects: ["Personal Portfolio Website"],
  },
  {
    number: 10,
    symbol: "Tw",
    name: "Tailwind CSS",
    family: "Markup & Styling",
    logoKey: "tailwindcss",
    projects: ["Sustainability Dashboard & MAYA AI UI (TCS)"],
  },
  {
    number: 11,
    symbol: "Sq",
    name: "SQL",
    family: "Database",
    logoKey: "sql",
    projects: ["Data Management & Queries"],
  },
  {
    number: 12,
    symbol: "Vs",
    name: "Visual Studio",
    family: "Tools & VCS",
    logoKey: "visualstudio",
    projects: ["WPF & .NET Development (RGS)"],
  },
  {
    number: 13,
    symbol: "Vc",
    name: "Visual Studio Code",
    family: "Tools & VCS",
    logoKey: "vscode",
    projects: ["React.js & Web Projects"],
  },
  {
    number: 14,
    symbol: "Gh",
    name: "GitHub",
    family: "Tools & VCS",
    logoKey: "github",
    projects: ["Personal Portfolio Website", "Version Control"],
  },
  {
    number: 15,
    symbol: "Wp",
    name: "WPF",
    family: "Concepts",
    logoKey: "wpf",
    projects: ["2D/3D Construction Modeling (RGS)"],
  },
  {
    number: 16,
    symbol: "Mv",
    name: "MVVM",
    family: "Concepts",
    logoKey: "mvvm",
    projects: ["2D/3D Construction Modeling (RGS)"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: ".NET Developer",
    company: "RGS Construction Technologies Pvt Ltd",
    location: "Maduravoyal, Chennai, Tamil Nadu",
    period: "August 2024 – Present",
    bullets: [
      "Developing 2D and 3D modeling software for construction projects using WPF (Windows Presentation Foundation) and C#.",
      "Implementing the MVVM (Model-View-ViewModel) design pattern to enhance the modularity and scalability of the software.",
      "Creating dynamic user interfaces and ensuring high-performance rendering for complex visual models.",
      "Contributing to the development of innovative features for real-time model visualization and interaction.",
    ],
  },
  {
    role: "Hyper Innovation Intern",
    company: "Tata Consultancy Services (TCS)",
    location: "Siruseri, Chennai, Tamil Nadu",
    period: "February 2024 – April 2024",
    bullets: [
      "Developed and implemented a sustainability dashboard to visualize and track environmental performance metrics, enabling informed, data-driven decision-making for sustainability initiatives.",
      "Designed and optimized the user interface (UI) using React.js and Tailwind CSS, enhancing user experience (UX), accessibility, and collaboration for the MAYA AI robot project while ensuring seamless user interaction.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.E. in Electronics and Communication Engineering (ECE)",
    institution: "Mailam Engineering College, Villupuram",
    period: "June 2020 – April 2024",
    score: "CGPA: 8.18",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Siga Higher Secondary School, Villupuram",
    period: "June 2019 – April 2020",
    score: "Percentage: 77%",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "Municipal High School, Villupuram",
    period: "June 2017 – April 2018",
    score: "Percentage: 79.2%",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "sslc",
    period: "June 2017 – April 2018",
    title: "Secondary School Leaving Certificate (SSLC)",
    place: "Municipal High School, Villupuram",
    detail: "Percentage: 79.2%",
    kind: "education",
  },
  {
    id: "hsc",
    period: "June 2019 – April 2020",
    title: "Higher Secondary Certificate (HSC)",
    place: "Siga Higher Secondary School, Villupuram",
    detail: "Percentage: 77%",
    kind: "education",
  },
  {
    id: "be-ece",
    period: "June 2020 – April 2024",
    title: "B.E. in Electronics and Communication Engineering (ECE)",
    place: "Mailam Engineering College, Villupuram",
    detail: "CGPA: 8.18",
    kind: "education",
  },
  {
    id: "tcs-intern",
    period: "February 2024 – April 2024",
    title: "Hyper Innovation Intern",
    place: "Tata Consultancy Services (TCS), Siruseri, Chennai",
    detail:
      "Built a sustainability dashboard to visualize environmental performance metrics and designed the React.js & Tailwind CSS UI for the MAYA AI robot project.",
    kind: "experience",
  },
  {
    id: "rgs-dotnet",
    period: "August 2024 – Present",
    title: ".NET Developer",
    place: "RGS Construction Technologies Pvt Ltd, Maduravoyal, Chennai",
    detail:
      "Developing 2D and 3D construction modeling software using WPF and C# with the MVVM pattern, dynamic UIs, and real-time model visualization.",
    kind: "experience",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "agrocraft",
    index: "01",
    title: "AGROCRAFT",
    kicker: "Farmer Registration & Market Insights",
    description:
      "Developed a user-friendly online registration system tailored for farmers that simplifies product and service registration, eliminating paperwork and reducing administrative burdens while providing market insights on demand, pricing, and consumer preferences.",
    features: [
      "Online product & service registration for farmers",
      "Eliminates paperwork & administrative burdens",
      "Market insights on demand and pricing",
      "Consumer preference visibility",
    ],
    tech: [],
  },
  // {
  //   id: "skavi-portfolio",
  //   index: "02",
  //   title: "Personal Portfolio Website",
  //   kicker: "Responsive Web Portfolio",
  //   description:
  //     "Built a responsive portfolio website from scratch using HTML, CSS, Bootstrap, and media queries, optimized for user experience and accessibility, attracting 50% more visitors while showcasing skills and accomplishments effectively.",
  //   features: [
  //     "Built from scratch with HTML, CSS & Bootstrap",
  //     "Responsive layout using media queries",
  //     "Optimized for user experience & accessibility",
  //     "Attracted 50% more visitors",
  //   ],
  //   tech: ["HTML", "CSS", "Bootstrap"],
  //   url: "https://vasanth-kavi.github.io/SKAVI-portfolio/",
  //   urlLabel: "Visit live site ↗",
  // },
  {
  id: "skavi-capture",
  index: "02",
  title: "Personal Photography Website",
  kicker: "Photography Portfolio",
  description:
    "Designed and developed a personal photography portfolio website to showcase captured moments, creative photography, and visual storytelling. Built with a responsive layout to provide a seamless browsing experience across desktop, tablet, and mobile devices.",
  features: [
    "Designed and developed a photography portfolio from scratch",
    "Showcased photography collections and captured moments",
    "Responsive design for desktop, tablet & mobile",
    "Clean UI with smooth and user-friendly navigation",
  ],
  tech: ["HTML", "CSS", "JavaScript"],
  url: "https://vasanth-kavi.github.io/skavi_capture/",
  urlLabel: "Visit live site ↗",
},
];
