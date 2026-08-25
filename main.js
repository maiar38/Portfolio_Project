/* ========================================================
   Data — Update skills and projects here
   ======================================================== */

const DATA = {
  person: {
    name:     'Fathy Mohamed',
    role:     'Backend Developer',
    location: 'Cairo, Egypt',
    email:    'fathymhmed11@gmail.com',
    phone:    '0103-389-9622',
    linkedin: 'https://linkedin.com/in/fathymohamed11',
    github:   'https://github.com/fathymhmedx',
    summary:  [
      `Software engineering graduate specializing in <strong>backend development</strong>,
       focused on building efficient, scalable, and well-structured server-side systems.`,
      `Experienced in designing <strong>RESTful APIs</strong>, implementing
       <strong>authentication and authorization</strong> systems, and applying
       software architecture principles such as <strong>Clean Architecture</strong>
       and <strong>layered service patterns</strong> to real-world projects.`,
      `Comfortable working across the full backend stack — from database design
       and ORM integration to security middleware and API documentation.`
    ]
  },

  skills: [
    {
      category: 'Languages',
      items: [
        { label: 'TypeScript',        primary: true  },
        { label: 'JavaScript (ES6+)', primary: true  },
        { label: 'SQL',               primary: false },
        { label: 'C#',                primary: false },
        { label: 'C++',               primary: false },
      ]
    },
    {
      category: 'Backend & Frameworks',
      items: [
        { label: 'Node.js',    primary: true  },
        { label: 'NestJS',     primary: true  },
        { label: 'Express.js', primary: true  },
      ]
    },
    {
      category: 'Databases & ORMs',
      items: [
        { label: 'MongoDB',   primary: true  },
        { label: 'MySQL',     primary: true  },
        { label: 'Redis',     primary: true  },
        { label: 'Supabase',  primary: false },
        { label: 'Firebase',  primary: false },
        { label: 'Mongoose',  primary: false },
        { label: 'Prisma',    primary: false },
        { label: 'Sequelize', primary: false },
      ]
    },
    {
      category: 'API, Auth & Security',
      items: [
        { label: 'RESTful APIs', primary: true  },
        { label: 'JWT',          primary: true  },
        { label: 'RBAC',         primary: true  },
        { label: 'Swagger/OpenAPI', primary: false },
        { label: 'Zod',          primary: false },
        { label: 'Rate Limiting',primary: false },
        { label: 'Postman',      primary: false },
      ]
    },
    {
      category: 'Architecture & Patterns',
      items: [
        { label: 'Clean Architecture',        primary: true  },
        { label: 'Modular Monolith',          primary: false },
        { label: 'Layered Architecture',      primary: false },
        { label: 'Dependency Injection',      primary: false },
        { label: 'SOLID Principles',          primary: false },
        { label: 'Repository Pattern',        primary: false },
        { label: 'Design Patterns',           primary: false },
      ]
    },
    {
      category: 'Tools & Deployment',
      items: [
        { label: 'Git',      primary: false },
        { label: 'GitHub',   primary: false },
        { label: 'VPS',      primary: false },
        { label: 'Railway',  primary: false },
        { label: 'ESLint',   primary: false },
        { label: 'Prettier', primary: false },
        { label: 'Husky',    primary: false },
      ]
    }
  ],

  projects: [
    {
      name:     'Ibram AI — Legal AI Platform',
      subtitle: 'Freelance Project · 2026',
      badge:    'Freelance',
      featured: true,
      icon:     'brain',
      description:
        'Backend API for an AI-powered legal platform, built with Clean Architecture. ' +
        'Implements a Retrieval-Augmented Generation (RAG) pipeline for legal Q&A, ' +
        'combining vector search with LLM completions to deliver context-aware answers.',
      highlights: [
        'Designed a modular Clean Architecture REST API covering AI, auth, payments, plans, and subscriptions modules with strict Zod validation.',
        'Built a RAG pipeline: embeddings via OpenRouter, vector search with Supabase pgvector, and GPT-4o completions in DIRECT / ANALYSIS / REFUSE modes.',
        'Implemented an LRU in-memory embedding cache to reduce redundant API calls and optimize latency for repeated queries.',
        'Developed plan-aware JWT authentication and RBAC middleware; payments module uses a Factory Pattern.',
        'Deployed on a VPS with production-grade middleware: Helmet, CORS, compression, logging, ESLint, Prettier, and Husky.'
      ],
      stack: ['Node.js', 'Express 5', 'TypeScript', 'Supabase', 'pgvector', 'OpenRouter', 'GPT-4o', 'Zod', 'Pino', 'Helmet', 'JWT'],
      links: [
        { label: 'Live Platform', url: 'https://smartibram.com/', icon: 'external' }
      ]
    },
    {
      name:     'Obstructive Sleep Apnea Monitoring System',
      subtitle: 'Graduation Project · Oct 2024 – May 2025',
      badge:    'Graduation',
      featured: false,
      icon:     'monitor',
      description:
        'Real-time backend API for monitoring OSA patients, supporting live vitals ' +
        'streaming and automated AI-driven health reports for doctors.',
      highlights: [
        'Designed a real-time backend architecture for monitoring OSA patients.',
        'Implemented secure JWT auth with Redis token blacklisting for role-based access.',
        'Engineered real-time vitals streaming using Firebase Realtime Database and Socket.IO for instant doctor notifications.',
        'Integrated AI-driven analysis for automated health reports and treatment recommendations.',
        'Applied layered architecture (Repository → Service → Controller) with Swagger API documentation.'
      ],
      stack: ['Node.js', 'Express.js', 'MySQL', 'Sequelize', 'Firebase', 'Socket.IO', 'Redis', 'JWT', 'Swagger'],
      links: [
        { label: 'Source Code', url: 'https://github.com/fathymhmedx/backend_OPHIUC', icon: 'github' }
      ]
    },
    {
      name:     'Ecommerce RESTful API',
      subtitle: '2025',
      badge:    null,
      featured: false,
      icon:     'shopping',
      description:
        'Full-featured modular e-commerce API with feature-based architecture, ' +
        'Redis caching, Stripe payment integration, and role-based access control.',
      highlights: [
        'Built modular architecture with reusable Factory Handlers and a configurable Rate Limiter Factory.',
        'Implemented JWT authentication and role-based access control.',
        'Integrated Redis caching for high-traffic product queries.',
        'Implemented Stripe checkout with webhook-based order processing.',
        'Built core modules: cart, wishlist, coupons, reviews, orders, and multi-address support.'
      ],
      stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Redis', 'JWT', 'Stripe'],
      links: [
        { label: 'Source Code', url: 'https://github.com/fathymhmedx/nodejs-ecommerce-api-v1', icon: 'github' }
      ]
    },
    {
      name:     'Express TypeScript API Template',
      subtitle: 'Open Source Boilerplate · 2025',
      badge:    null,
      featured: false,
      icon:     'template',
      description:
        'Production-ready REST API boilerplate following Clean Architecture principles, ' +
        'designed for scalability and easy database swapping without impacting business logic.',
      highlights: [
        'Architected a scalable template following Clean Architecture principles.',
        'Designed a database-agnostic repository layer for seamless database switching.',
        'Built a reusable BaseRepository abstraction to standardize CRUD logic across modules.',
        'Implemented Dependency Injection via tsyringe for loose coupling.',
        'Integrated Zod validation, centralized error handling, JWT-ready structure, and i18n (EN/AR).',
        'Established Git workflow with ESLint, Prettier, Husky, lint-staged, and Conventional Commits.'
      ],
      stack: ['Node.js', 'Express.js', 'TypeScript', 'MongoDB', 'Prisma', 'Zod', 'tsyringe', 'JWT'],
      links: [
        { label: 'Source Code', url: 'https://github.com/fathymhmedx/express-ts-api-template', icon: 'github' }
      ]
    }
  ],

  experience: [
    {
      date:  '2026',
      title: 'Backend Developer',
      org:   'Ibram AI (Freelance)',
      body:  'Designed and deployed a full backend for a legal AI platform, including a RAG pipeline, JWT authentication, RBAC, and production-grade infrastructure on a VPS.'
    }
  ],

  education: [
    {
      date:  'Oct 2021 – July 2025',
      title: 'Bachelor of Computer and Information Sciences',
      org:   'Mansoura University',
      body:  'Software Engineering specialization. Mansoura, Egypt.'
    }
  ]
};

/* ========================================================
   SVG Icons
   ======================================================== */
const ICONS = {
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  githubSmall: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  email: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 7L2 7"/></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14v2.92z"/></svg>`,
  arrow: `<svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`,
  location: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="18" r="1" fill="currentColor"/></svg>`,
  brain: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-1.1 0-2 .9-2 2v1H8c-1.1 0-2 .9-2 2v1c-1.1 0-2 .9-2 2s.9 2 2 2h.5c.3 1.7 1.9 3 3.5 3h4c1.6 0 3.2-1.3 3.5-3H18c1.1 0 2-.9 2-2s-.9-2-2-2v-1c0-1.1-.9-2-2-2h-2V7c0-1.1-.9-2-2-2z"/></svg>`,
  monitor: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
  shopping: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`,
  template: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
};

/* ========================================================
   Build Navbar
   ======================================================== */
function buildNavbar() {
  const nav = document.getElementById('navbar');
  nav.innerHTML = `
    <div class="container">
      <div class="nav-inner">
        <a href="#hero" class="nav-logo">
          <span>&lt;</span>FM<span>/&gt;</span>
        </a>
        <nav class="nav-links" id="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <a href="#contact" class="nav-cta">Let's Talk</a>
        </nav>
        <button class="nav-hamburger" id="hamburger" aria-label="Toggle menu">
          <!-- Grid icon: closed state -->
          <svg class="icon-menu" width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            <rect x="0"    y="0"    width="7.5" height="7.5" rx="1.5"/>
            <rect x="10.5" y="0"    width="7.5" height="7.5" rx="1.5"/>
            <rect x="0"    y="10.5" width="7.5" height="7.5" rx="1.5"/>
            <rect x="10.5" y="10.5" width="7.5" height="7.5" rx="1.5"/>
          </svg>
          <!-- X icon: open state -->
          <svg class="icon-close" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" style="display:none;">
            <line x1="2" y1="2"  x2="16" y2="16"/>
            <line x1="16" y1="2" x2="2"  y2="16"/>
          </svg>
        </button>
      </div>
    </div>
    <nav class="nav-mobile" id="nav-mobile">
      <a href="#about"      onclick="closeMenu()">About</a>
      <a href="#skills"     onclick="closeMenu()">Skills</a>
      <a href="#projects"   onclick="closeMenu()">Projects</a>
      <a href="#experience" onclick="closeMenu()">Experience</a>
      <a href="#contact"    onclick="closeMenu()">Contact</a>
      <a href="#contact" class="nav-cta" onclick="closeMenu()">Let's Talk</a>
    </nav>
  `;
}

function closeMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  if (!hamburger || !mobileNav) return;
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
  hamburger.querySelector('.icon-menu').style.display = 'block';
  hamburger.querySelector('.icon-close').style.display = 'none';
}

/* ========================================================
   Build Hero
   ======================================================== */
function buildHero() {
  const p = DATA.person;
  document.getElementById('hero').innerHTML = `
    <div class="hero-grid-bg"></div>
    <div class="hero-grid-fade"></div>
    <div class="container">
      <div class="hero-content">
        <div class="hero-badge">Available for opportunities</div>
        <h1 class="hero-name">${p.name}</h1>
        <p class="hero-role">Backend Developer</p>
        <p class="hero-desc">
          Building scalable, well-architected server-side systems with
          Node.js, NestJS, and TypeScript. Focused on clean code, 
          solid API design, and real-world backend engineering.
        </p>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">View Projects</a>
          <a href="#contact"  class="btn btn-secondary">Contact Me</a>
        </div>
        <div class="hero-socials">
          <a href="${p.github}" target="_blank" rel="noopener">
            ${ICONS.github}
            <span>GitHub</span>
          </a>
          <div class="sep"></div>
          <a href="${p.linkedin}" target="_blank" rel="noopener">
            ${ICONS.linkedin}
            <span>LinkedIn</span>
          </a>
          <div class="sep"></div>
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--text-muted);">
            ${ICONS.location}
            <span>${p.location}</span>
          </span>
        </div>
      </div>
    </div>
  `;
}

/* ========================================================
   Build About
   ======================================================== */
function buildAbout() {
  const p = DATA.person;
  const paras = p.summary.map(s => `<p>${s}</p>`).join('');
  document.getElementById('about').innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">About</span>
        <h2 class="section-title">Who I Am</h2>
        <div class="divider"></div>
      </div>
      <div class="about-grid">
        <div class="about-text">${paras}</div>
        <div class="about-meta">
          <div class="meta-card">
            <div class="meta-label">Location</div>
            <div class="meta-value">${p.location}</div>
          </div>
          <div class="meta-card">
            <div class="meta-label">Email</div>
            <div class="meta-value">
              <a href="mailto:${p.email}">${p.email}</a>
            </div>
          </div>
          <div class="meta-card">
            <div class="meta-label">GitHub</div>
            <div class="meta-value">
              <a href="${p.github}" target="_blank" rel="noopener">github.com/fathymhmedx</a>
            </div>
          </div>
          <div class="meta-card">
            <div class="meta-label">LinkedIn</div>
            <div class="meta-value">
              <a href="${p.linkedin}" target="_blank" rel="noopener">linkedin.com/in/fathymohamed11</a>
            </div>
          </div>
          <div class="meta-card">
            <div class="meta-label">Languages</div>
            <div class="meta-value">Arabic (Native) · English (Intermediate)</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ========================================================
   Build Skills
   ======================================================== */
function buildSkills() {
  const cats = DATA.skills.map(cat => {
    const tags = cat.items.map(item =>
      `<span class="skill-tag ${item.primary ? 'primary' : ''}">${item.label}</span>`
    ).join('');
    return `
      <div class="skill-category">
        <div class="skill-category-title">${cat.category}</div>
        <div class="skill-tags">${tags}</div>
      </div>
    `;
  }).join('');

  document.getElementById('skills').innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Tech Stack</span>
        <h2 class="section-title">Skills & Technologies</h2>
        <div class="divider"></div>
        <p class="section-desc" style="margin-top:12px;">
          Technologies I work with daily and the concepts I apply when designing backend systems.
        </p>
      </div>
      <div class="skills-grid">${cats}</div>
    </div>
  `;
}

/* ========================================================
   Build Projects
   ======================================================== */
function buildProjects() {
  const cards = DATA.projects.map(proj => {
    const badge   = proj.badge ? `<span class="project-badge">${proj.badge}</span>` : '';
    const icon    = ICONS[proj.icon] || ICONS.server;
    const highlights = proj.highlights.map(h => `<li>${h}</li>`).join('');
    const stackTags  = proj.stack.map(s => `<span class="stack-tag">${s}</span>`).join('');
    const actionBtns = (proj.links || []).map(link => {
      const iconSvg = link.icon === 'external' ? ICONS.external : ICONS.githubSmall;
      return `
        <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="project-btn">
          ${iconSvg}
          <span>${link.label}</span>
        </a>
      `;
    }).join('');

    const actionsHtml = actionBtns ? `<div class="project-actions">${actionBtns}</div>` : '';

    return `
      <div class="project-card ${proj.featured ? 'featured' : ''}">
        <div class="project-header">
          <div class="project-icon">${icon}</div>
          ${badge}
        </div>
        <h3 class="project-name">${proj.name}</h3>
        <p class="project-subtitle">${proj.subtitle}</p>
        <p class="project-desc">${proj.description}</p>
        <ul class="project-highlights">${highlights}</ul>
        ${actionsHtml}
        <div class="project-stack">${stackTags}</div>
      </div>
    `;
  }).join('');

  document.getElementById('projects').innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Work</span>
        <h2 class="section-title">Projects</h2>
        <div class="divider"></div>
        <p class="section-desc" style="margin-top:12px;">
          Backend systems and APIs I've designed and built — from freelance production work to graduation projects.
        </p>
      </div>
      <div class="projects-grid">${cards}</div>
    </div>
  `;
}

/* ========================================================
   Build Experience / Education
   ======================================================== */
function buildExperience() {
  const expItems = DATA.experience.map(e => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-date">${e.date}</div>
      <div class="timeline-title">${e.title}</div>
      <div class="timeline-org">${e.org}</div>
      <div class="timeline-body">${e.body}</div>
    </div>
  `).join('');

  const eduItems = DATA.education.map(e => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-date">${e.date}</div>
      <div class="timeline-title">${e.title}</div>
      <div class="timeline-org">${e.org}</div>
      <div class="timeline-body">${e.body}</div>
    </div>
  `).join('');

  document.getElementById('experience').innerHTML = `
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Background</span>
        <h2 class="section-title">Experience & Education</h2>
        <div class="divider"></div>
      </div>
      <div class="exp-layout">
        <div>
          <div class="exp-col-label">Experience</div>
          <div class="timeline">${expItems}</div>
        </div>
        <div>
          <div class="exp-col-label">Education</div>
          <div class="timeline">${eduItems}</div>
        </div>
      </div>
    </div>
  `;
}

/* ========================================================
   Build Contact
   ======================================================== */
function buildContact() {
  const p = DATA.person;
  document.getElementById('contact').innerHTML = `
    <div class="container">
      <div class="contact-inner">
        <div class="section-header" style="margin-bottom:0;">
          <span class="section-tag">Contact</span>
          <h2 class="section-title">Get In Touch</h2>
          <div class="divider"></div>
          <p class="section-desc" style="margin-top:16px;">
            Open to backend engineering roles, freelance projects, and collaborations.
            Feel free to reach out through any of the channels below.
          </p>
        </div>
        <div class="contact-links">
          <a href="mailto:${p.email}" class="contact-link">
            <div class="contact-link-icon">${ICONS.email}</div>
            <div class="contact-link-info">
              <div class="contact-link-label">Email</div>
              <div class="contact-link-value">${p.email}</div>
            </div>
            ${ICONS.arrow}
          </a>
          <a href="${p.linkedin}" target="_blank" rel="noopener" class="contact-link">
            <div class="contact-link-icon">${ICONS.linkedin}</div>
            <div class="contact-link-info">
              <div class="contact-link-label">LinkedIn</div>
              <div class="contact-link-value">linkedin.com/in/fathymohamed11</div>
            </div>
            ${ICONS.arrow}
          </a>
          <a href="${p.github}" target="_blank" rel="noopener" class="contact-link">
            <div class="contact-link-icon">${ICONS.github}</div>
            <div class="contact-link-info">
              <div class="contact-link-label">GitHub</div>
              <div class="contact-link-value">github.com/fathymhmedx</div>
            </div>
            ${ICONS.arrow}
          </a>
          <a href="tel:${p.phone}" class="contact-link">
            <div class="contact-link-icon">${ICONS.phone}</div>
            <div class="contact-link-info">
              <div class="contact-link-label">Phone</div>
              <div class="contact-link-value">${p.phone}</div>
            </div>
            ${ICONS.arrow}
          </a>
        </div>
      </div>
    </div>
  `;
}

/* ========================================================
   Build Footer
   ======================================================== */
function buildFooter() {
  const year = new Date().getFullYear();
  document.querySelector('footer').innerHTML = `
    <div class="container">
      <div class="footer-inner">
        <span class="footer-copy">© ${year} Fathy Mohamed. All rights reserved.</span>
        <span class="footer-mono">Backend Developer · Cairo, Egypt</span>
      </div>
    </div>
  `;
}

/* ========================================================
   Navbar Scroll + Active Link
   ======================================================== */
function initNavScroll() {
  const navbar   = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#nav-links a:not(.nav-cta)');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${current}`
      );
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ========================================================
   Mobile Menu
   ======================================================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const iconMenu  = hamburger.querySelector('.icon-menu');
  const iconClose = hamburger.querySelector('.icon-close');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    iconMenu.style.display  = isOpen ? 'none'  : 'block';
    iconClose.style.display = isOpen ? 'block' : 'none';
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      closeMenu();
    }
  });
}

/* ========================================================
   Init
   ======================================================== */
document.addEventListener('DOMContentLoaded', () => {
  buildNavbar();
  buildHero();
  buildAbout();
  buildSkills();
  buildProjects();
  buildExperience();
  buildContact();
  buildFooter();
  initNavScroll();
  initMobileMenu();
});
