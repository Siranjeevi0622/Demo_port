export const projects = [
  {
    id: 1,
    title: "ShopNest — E-Commerce Platform",
    description:
      "A full-featured e-commerce web application with product listings, shopping cart, order management, and secure payment integration. Supports both customer and admin flows.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "Stripe API"],
    features: [
      "Product catalog with search, filter & pagination",
      "JWT-based user authentication & role management",
      "Cart, wishlist, and order tracking",
      "Admin dashboard with analytics",
      "Stripe payment gateway integration",
    ],
    github: "https://github.com/Siranjeevi0622",
    live: "https://shopnest.demo.com",
    category: "Full Stack",
    featured: true,
    image: "/sareesilk.png",
    color: "#22d3ee"
  },
  {
    id: 2,
    title: "AuthVault — Authentication System",
    description:
      "A production-ready authentication and authorization system supporting JWT tokens, OAuth (Google), email verification, password reset, and role-based access control.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "OAuth 2.0", "Nodemailer"],
    features: [
      "JWT access & refresh token management",
      "Google OAuth 2.0 social login",
      "Email verification & password reset",
      "Role-based access control (RBAC)",
      "Rate limiting & brute-force protection",
    ],
    github: "https://github.com/psanjay",
    live: "https://authvault.demo.com",
    category: "Backend",
    featured: true,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f59e0b;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23d97706;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad1)'/%3E%3Crect x='80' y='60' width='80' height='100' fill='none' stroke='white' stroke-width='3' rx='8'/%3E%3Crect x='180' y='60' width='80' height='100' fill='none' stroke='white' stroke-width='3' rx='8'/%3E%3Ccircle cx='120' cy='200' r='20' fill='white' opacity='0.8'/%3E%3Ccircle cx='220' cy='200' r='20' fill='white' opacity='0.8'/%3E%3C/svg%3E",
    color: "#f59e0b"
  },
  {
    id: 3,
    title: "Nexus — Admin Dashboard",
    description:
      "A responsive admin panel with real-time data visualization, user management, analytics charts, and CRUD operations backed by a RESTful API.",
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Recharts"],
    features: [
      "Real-time charts and KPI cards",
      "Full CRUD user management",
      "Data export to CSV / PDF",
      "Responsive sidebar & dark mode",
      "REST API integration with loading states",
    ],
    github: "https://github.com/psanjay",
    live: "https://nexus-dash.demo.com",
    category: "Full Stack",
    featured: true,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23a78bfa;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%237c3aed;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad2)'/%3E%3Cline x1='50' y1='100' x2='350' y2='100' stroke='white' stroke-width='2' opacity='0.6'/%3E%3Cpolyline points='60,120 120,80 180,100 240,60 300,90 340,70' fill='none' stroke='white' stroke-width='3'/%3E%3Ccircle cx='60' cy='120' r='4' fill='white'/%3E%3Ccircle cx='120' cy='80' r='4' fill='white'/%3E%3Ccircle cx='180' cy='100' r='4' fill='white'/%3E%3Ccircle cx='240' cy='60' r='4' fill='white'/%3E%3Ccircle cx='300' cy='90' r='4' fill='white'/%3E%3Ccircle cx='340' cy='70' r='4' fill='white'/%3E%3C/svg%3E",
    color: "#a78bfa"
  },
  {
    id: 4,
    title: "ApiForge — RESTful Backend Services",
    description:
      "A scalable RESTful API service built with Express.js and MongoDB, following MVC architecture with comprehensive documentation, validation, and error handling.",
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Joi", "Swagger"],
    features: [
      "MVC architecture with modular routing",
      "Request validation with Joi schemas",
      "Swagger / OpenAPI documentation",
      "Centralized error handling middleware",
      "Pagination, filtering & sorting utilities",
    ],
    github: "https://github.com/psanjay",
    live: "https://apiforge.demo.com",
    category: "Backend",
    featured: false,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='grad3' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2334d399;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%2310b981;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad3)'/%3E%3Crect x='70' y='80' width='260' height='140' fill='white' opacity='0.2' rx='8' stroke='white' stroke-width='2'/%3E%3Ctext x='200' y='160' font-size='28' fill='white' text-anchor='middle' font-family='monospace' font-weight='bold'%3E%7B%7D%3C/text%3E%3C/svg%3E",
    color: "#34d399"
  },
  {
    id: 5,
    title: "Folio — Portfolio Management System",
    description:
      "A dynamic portfolio CMS that lets developers showcase projects, skills, and experience with a full admin panel to manage content without touching code.",
    techStack: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    features: [
      "Admin CMS for managing projects & skills",
      "Server-side rendering with Next.js",
      "Image upload with Cloudinary integration",
      "SEO-optimized dynamic meta tags",
      "Contact form with email notifications",
    ],
    github: "https://github.com/psanjay",
    live: "https://folio.demo.com",
    category: "Full Stack",
    featured: false,
    image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='grad4' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23fb7185;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23f43f5e;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23grad4)'/%3E%3Crect x='60' y='70' width='120' height='140' fill='white' opacity='0.3' rx='4'/%3E%3Crect x='210' y='70' width='120' height='140' fill='white' opacity='0.3' rx='4'/%3E%3Cline x1='200' y1='100' x2='200' y2='190' stroke='white' stroke-width='3' opacity='0.5'/%3E%3C/svg%3E",
    color: "#fb7185"
  },
];

export const categories = ["All", "Full Stack", "Backend", "Frontend"];