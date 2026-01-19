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
import aiwebsite from "./assets/work_logo/ai-website.png";
import googlegemini from "./assets/work_logo/google-gemini.png";
import adminDashboard from "./assets/work_logo/admin-dashboard.png";
import bookstore from "./assets/work_logo/book-store.png";
import digitalmarketing from "./assets/work_logo/digital-marketing-website.png";
import githubdetLogo from "./assets/work_logo/github_det.png";
import weatherapp from "./assets/work_logo/weather-app.png";
import taskstodolist from "./assets/work_logo/tasks-to-do-list.png";
import removebg from "./assets/work_logo/remove_bg.png";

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
    role: "UI React Developer",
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
    title: "AI Website Builder Platform",
    description:
      "This AI Website Builder platform helps users create modern, responsive websites effortlessly using AI-powered automation. Built on the PERN stack, it offers seamless customization, real-time previews, and secure data handling, making website creation faster, smarter, and accessible for individuals, startups, and businesses.",
    image: aiwebsite,
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "AI APIs",
      "Open-AI APIs",
      "JWT",
      "Tailwind CSS",
      "CSS Modules",
    ],
    github: "https://github.com/yeshakushwaha/ai-website-builder",
    webapp: "https://aisitebuilder.dev/",
  },
  {
    id: 1,
    title: "Google Gemini Clone",
    description:
      "The Google Gemini Clone is an AI-powered conversational web application that replicates the core features of Google Gemini. It enables users to interact with an intelligent chatbot, generate responses in real time, and explore AI-driven assistance through a clean, responsive interface built for usability and performance.",
    image: googlegemini,
    tags: [
      "React.js",
      "Google Gemini API",
      "JavaScript (ES6+)",
      "REST APIs",
      "CSS / Tailwind CSS",
      "Environment Variables",
    ],
    github: "https://github.com/yeshakushwaha/clone-google-project-gemini",
    webapp: "https://clone-gemini.vercel.app/",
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
    title: "Ecommerce Website For A Book Store",
    description:
      "This eCommerce website for a book store provides a seamless online shopping experience for discovering and purchasing books. It features intuitive navigation, secure checkout, product categorization, and responsive design, allowing users to browse collections, view details, and manage orders efficiently across all devices.",
    image: bookstore,
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "E-commerce Website",
      "Shopping Cart",
      "Responsive Design",
      "Frontend Development",
      "LocalStorage",
    ],
    github: "https://github.com/yeshakushwaha/ecommerce-book-store-website",
    webapp: "https://ecommerce-book-store-website.vercel.app/",
  },
  {
    id: 4,
    title: "Digital Marketing Website",
    description:
      "This Digital Marketing website showcases services focused on boosting online presence and business growth. It highlights SEO, social media marketing, content strategy, and analytics through a modern, responsive design, helping brands attract, engage, and convert their target audience effectively across digital platforms.",
    image: digitalmarketing,
    tags: ["HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Design",
      "Frontend Development"],
    github: "https://github.com/yeshakushwaha/vpromote_website",
    webapp: "https://vpromote.org/",
  },
  {
    id: 5,
    title: "GitHub Profile Detective",
    description:
      "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
    image: githubdetLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github:
      "https://github.com/yeshakushwaha/GitHub-Profile-Search-App-Using-React-JS",
    webapp: "https://github-profile-search-app-using-react.netlify.app/",
  },
    {
    id: 6,
    title: "Real Time Weather Check App",
    description:
      "This project is a weather checking web application built using React.js. It allows users to search for any city and get real-time weather information instantly. The app connects to a public weather API (like OpenWeatherMap) to fetch live data such as Temperature, Weather condition (sunny, cloudy, rainy, etc.), Wind speed, Humidity, Local time and date.",
    image: weatherapp,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github:
      "https://github.com/yeshakushwaha/Real-Time-Weather-App",
    webapp: "https://real-time-weather-app-pi.vercel.app/",
  },
      {
    id: 7,
    title: "Task To Do List",
    description:
      "The Task To-Do List website helps users organize, track, and manage daily tasks efficiently. It offers a simple, user-friendly interface for creating, updating, and prioritizing tasks, improving productivity and time management while ensuring a smooth, responsive experience across devices.",
    image: taskstodolist,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github:"https://github.com/yeshakushwaha/tasks-to-do-list",
    webapp: "https://task-todo-listproject.netlify.app/",
  },
    {
    id: 8,
    title: "Image Background Remover",
    description:
      "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
    image: removebg,
    tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
    github:
      "https://github.com/yeshakushwaha/Image-Background-Remover",
    webapp: "https://remove-bg-image.netlify.app/",
  },
];
