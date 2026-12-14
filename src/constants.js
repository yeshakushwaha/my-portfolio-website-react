// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import xdLogo from "./assets/tech_logo/xd.png";
import photoshopLogo from "./assets/tech_logo/photoshop.png";
import illustratorLogo from "./assets/tech_logo/illustrator.png";

// Experience Section Logo's
import atcLogo from "./assets/company_logo/atc_logo.png";
import btmLogo from "./assets/company_logo/btm_logo.png";
import entersliceLogo from "./assets/company_logo/enterslice_logo.png";
import epsLogo from "./assets/company_logo/eps_logo.png";

// Education Section Logo's
import clgLogo from "./assets/education_logo/clg_logo.png";
import interLogo from "./assets/education_logo/up_logo.png";
import highLogo from "./assets/education_logo/up_logo.png";

// Project Section Logo's
import lmswebsite from "./assets/work_logo/lms-website.png";
import quickdineweb from "./assets/work_logo/quickdine-website.png";
import adminDashboard from "./assets/work_logo/admin-dashboard.png";
import restroweb from "./assets/work_logo/restro-website.png";
import hotelweb from "./assets/work_logo/hotel-website.png";
import authorweb from "./assets/work_logo/author-website.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "MySQL", logo: mysqlLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
      { name: "Figma", logo: figmaLogo },
      { name: "XD", logo: xdLogo },
      { name: "Photoshop", logo: photoshopLogo },
      { name: "Illustrator", logo: illustratorLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: atcLogo,
    role: "Software Developer",
    company: "Aarna Tech Consultant Pvt Ltd",
    date: "July 2023 - Present",
    desc: "Developed dynamic and scalable web applications using React JS, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "TypeScript",
      "Node JS",
      "Tailwind CSS",
      "Redux",
      " Next Js",
    ],
  },
  {
    id: 1,
    img: btmLogo,
    role: "Front End UI Developer",
    company: "BTM FINANCIAL LLC",
    date: "Jan 2021 - Jun 2023",
    desc: "Contributed to innovative projects as a Front End Developer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
    skills: [
      "ReactJS",
      "Redux",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Bootstrap",
      "Material UI",
    ],
  },
  {
    id: 2,
    img: entersliceLogo,
    role: "Frontend Developer",
    company: "Enterslice Private Limited",
    date: "May 2019 - Dec 2020",
    desc: "Experienced in developing and maintaining responsive websites optimized for performance across a wide range of devices and browsers. Proficient in implementing cross-browser compatibility and ensuring seamless user experiences on different screen sizes. Skilled in building interactive and user-friendly web features, including dynamic buttons, forms, and navigation menus that enhance usability and engagement.",
    skills: ["HTML", "CSS", "Javascript", "Bootstrap", "Figma", "Adobe XD"],
  },
  {
    id: 3,
    img: epsLogo,
    role: "Frontend Web Developer",
    company: "EPixelSoft®",
    date: "Oct 2018 - Apr 2019",
    desc: "Worked as a Frontend Web Developer, designing and implementing scalable UI and responsive websites using HTML, CSS, JavaScript, Bootstrap, and JQuery. Collaborated with the design team to translate wireframes and prototypes from Adobe XD into interactive, user-friendly web pages.",
    skills: [
      "HTML",
      "CSS",
      "Javascript",
      "Bootstrap",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Adobe XD",
      "Video Editor",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: clgLogo,
    school: "Sachdeva Institute Of Technology, Mathura",
    date: "July 2010 - June 2014",
    grade: "A+",
    desc: "I have completed my Bachelor's degree (B.Tech) in Computer Science and Engineering from Sachdeva Institute Of Technology, Mathura. During my time, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering.",
    degree: "Bachelor of Technology - B.Tech",
  },
  {
    id: 1,
    img: interLogo,
    school: "SGCSSD Girls School, Agra",
    date: "July 2009 - March 2010",
    grade: "A+",
    desc: "I completed my class Intermediate education from SGCSSD Girls School, Agra, under the UP board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "Intermediate Education with PCM Subjects",
  },
  {
    id: 2,
    img: highLogo,
    school: "SGCSSD Girls School, Agra",
    date: "July 2007 - March 2008",
    grade: "A+",
    desc: "I completed my class HighSchool education from SGCSSD Girls School, Agra, under the UP board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "HighSchool Education with PCM Subjects",
  },
];

export const projects = [
  {
    id: 0,
    title: "Learning Management System (LMS)",
    description:
      "An online learning platform that enables users to explore courses, access educational content and manage their learning journey. Designed to provide an interactive and user-friendly e-learning experience.",
    image: lmswebsite,
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "AI APIs",
      "Open-AI APIs",
      "JavaScript",
      "Tailwind CSS",
      "CSS Modules",
    ],
    github: "https://github.com/yeshakushwaha/Learning_Management_System",
    webapp: "https://lms-greatstack.vercel.app/",
  },
  {
    id: 1,
    title: "QuickDine Restaurant Platform",
    description:
      "A restaurant management and dining platform designed to simplify restaurant operations and enhance customer experience. Includes restaurant discovery, menu browsing, table reservations and an intuitive user interface.",
    image: quickdineweb,
    tags: [
      "React.js",
      "JavaScript (ES6+)",
      "REST APIs",
      "Node.js",
      "Express.js",
      "AI APIs",
      "CSS / Tailwind CSS",
    ],
    github: "https://github.com/yeshakushwaha/QuickDine-main",
    webapp: "https://quickdineout.com/",
  },
  {
    id: 2,
    title: "SaaS Admin Dashboard",
    description:
      "The SaaS Admin Dashboard provides a modern, user-friendly interface for managing application data, users, and analytics efficiently. Built with React, TypeScript, and Shadcn UI, it offers responsive design, reusable components, and scalable architecture suitable for real-world SaaS products and administrative workflows.",
    image: adminDashboard,
    tags: [
      "React.js",
      "TypeScript",
      "shadcn/ui",
      "Tailwind CSS",
      "TanStack Table",
      "Lucide Icons",
      "REST APIs",
    ],
    github: "https://github.com/yeshakushwaha/sass-admin-dashboard",
    webapp: "https://admindashboard-sass.netlify.app/",
  },
  {
    id: 3,
    title: "Restro Restaurant Website",
    description:
      "A modern and responsive restaurant website showcasing food menus, restaurant information and dining experiences. Features an attractive UI with easy navigation and a user-friendly browsing experience.",
    image: restroweb,
    tags: [
      "React.js",
      "JavaScript",
      "Responsive Design",
      "Node.js",
      "Express.js",
      "Frontend Development",
    ],
    github: "https://github.com/yeshakushwaha/Restro-Restaurant-Website",
    webapp: "https://restroe.com/",
  },
  {
    id: 4,
    title: "Hotel Reservation Platform",
    description:
      "A full-stack hotel booking application that allows users to explore hotels, check room availability and make reservations online. Includes booking management, user authentication and secure online payment integration.",
    image: hotelweb,
    tags: [
      "JavaScript",
      "ReactJs",
      "NodeJs",
      "MongoDB",
      "Responsive Design",
      "Frontend Development"],
    github: "https://github.com/yeshakushwaha/vpromote_website",
    webapp: "https://vpromote.org/",
  },
  {
    id: 5,
    title: "Author Portfolio Website",
    description:
      "A professional personal portfolio website showcasing an individual's profile, expertise, achievements and professional journey. Features a clean, responsive design with intuitive navigation to highlight personal branding and professional accomplishments.",
    image: authorweb,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github:
      "https://github.com/yeshakushwaha/author-website",
    webapp: "https://meenakshimehta.com/",
  },
];
