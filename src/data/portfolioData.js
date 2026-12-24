export const profileData = {
  name: "Mukerem (Mukee)",
  role: "Junior Full-Stack Web Developer",
  location: "Addis Ababa, Ethiopia",
  summary:
    "Full-stack developer building React, Node.js/Express, and MySQL web applications. Experienced in deploying live apps across Vercel, Render, and TiDB Cloud with transactional data integrity.",
  email: "mukeremnesru01@gmail.com",
  github: "https://github.com/Muke-devp",
  linkedin: "https://www.linkedin.com/in/mukerem-nesru-15b3492b6/",
};

export const projects = [
  {
    id: "amazon-clone",
    title: "Amazon Clone (Full-Stack E-Commerce)",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "TiDB Cloud (MySQL)"],
    liveUrl: "https://amazon-clone-rho-sooty.vercel.app",
    backendUrl: "https://amazon-clone-llcv.onrender.com",
    repoUrl: "https://github.com/Muke-devp/amazon-clone",
    summary:
      "End-to-end storefront featuring authentication, product filtering, cart state, and cloud MySQL persistence.",
    architecture: "Vercel (SPA) -> Render (Express API) -> TiDB Cloud (SSL MySQL)",
    keyFix:
      "Resolved duplicate /api/products path concatenation (404) by normalizing VITE_API_URL to the root backend origin and adding vercel.json SPA rewrites.",
    statusNote: "Render free tier may cold-start on initial request.",
  },
  {
    id: "inventory-master",
    title: "Inventory Master (B2B Warehouse & Stock)",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL Transactions"],
    liveUrl: "https://inventory-master-front.vercel.app/",
    repoUrl: "https://github.com/Muke-devp/inventory-master",
    summary:
      "Warehouse inventory and stock-movement system built around atomic SQL transactions.",
    architecture: "React Client -> Express REST API -> TiDB Cloud (BEGIN / COMMIT / ROLLBACK)",
    keyFix:
      "Prevented partial stock mutations during failed updates using explicit transaction rollbacks and centralized Axios base URL configuration.",
    statusNote: "Deployed on cloud hosting with live MySQL backing.",
  },
  {
    id: "legacy-bootstrap-portfolio",
    title: "Early Static Portfolio (Archive)",
    stack: ["HTML5", "CSS3", "Bootstrap"],
    liveUrl: "",
    repoUrl: "",
    summary:
      "Initial responsive portfolio built at the end of foundational frontend training before moving to full-stack apps.",
    architecture: "Static frontend layout",
    keyFix: "Replaced as primary showcase after shipping full-stack deployments.",
    statusNote: "Archived milestone",
  },
];

export const skillGroups = [
  {
    category: "Frontend",
    items: ["React", "Vite", "Tailwind CSS", "JavaScript (ES6+)", "Axios", "HTML/CSS"],
  },
  {
    category: "Backend & Database",
    items: ["Node.js", "Express", "MySQL / MariaDB", "TiDB Cloud", "PostgreSQL", "REST APIs"],
  },
  {
    category: "Tooling & Deployment",
    items: ["Git & GitHub", "Linux / Bash", "Vercel", "Render", "VS Code"],
  },
];