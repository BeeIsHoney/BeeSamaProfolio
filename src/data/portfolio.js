export const profile = {
  name: 'Kyaw Su Hein',
  initials: 'KH',
  email: 'kyawsuhein4379@gmail.com',
  github: 'Beeishoney',
  telegram: '@UzuiTengen0',
  avatars: [
    '/profile/Minatonamikaze.jpg',
    '/profile/Minatonamikaze.jpg',
  ],
};

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['HTML', 'CSS', 'JavaScript', 'Core Java'],
  },
  {
    title: 'Frameworks',
    skills: ['Spring', 'Spring Boot'],
  },
  {
    title: 'CSS Frameworks',
    skills: ['Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Libraries',
    skills: ['React'],
  },
  {
    title: 'Database',
    skills: ['MySQL'],
  },
  {
    title: 'Tools',
    skills: ['VS Code', 'Intellij IDEA', 'Git Hub', 'Post Man'],
  },
];

export const projects = [
  {
    title: 'JiaFu Game Store',
    slug: 'jiafu-game-store',
    category: 'Full-Stack Web Application',
    description:
      'A full-stack game top-up store with product browsing, ordering, wallet top-ups, and backend integrations.',
    tags: ['React', 'Java', 'Spring Boot', 'MySQL', 'REST API'],
    image: '/jiafufront.jpg',
    liveUrl: 'https://jiafu-game.store',
    details: {
      overview:
        'JiaFu Game Store is a full-stack digital game top-up platform built around a fast purchase flow, wallet and recharge handling, automated provider integrations, and an admin system for managing day-to-day store operations.',
      technologies: ['React', 'Java', 'Spring Boot', 'MySQL', 'REST API'],
      features: [
        'Multi-game top-up and digital product catalog with a responsive purchase flow.',
        'Wallet and recharge system for customer balance, top-ups, and transaction history.',
        'Automated order processing through multiple external provider API integrations.',
        'Player ID validation and game-specific input handling before purchase.',
        'Order status tracking with failed/refunded handling and user notifications.',
        'Admin controls for products, pricing, payments, stock, recharge orders, and service availability.',
      ],
    },
    caseStudy: {
      challenge: 'A digital top-up store needs a clear purchase flow while coordinating wallet activity, product availability, customer orders, and external providers.',
      approach: 'Built a React storefront and Java/Spring Boot backend for catalog browsing, wallet top-ups, order processing, and administrative operations.',
      highlights: [
        'Game-specific player information is collected and validated before purchase.',
        'Order status tracking communicates processing, failure, and refund outcomes.',
        'Admin tooling supports pricing, payments, stock, and service availability.',
      ],
    },
  },
  {
    title: 'The Silent Legacy',
    slug: 'the-silent-legacy',
    category: 'Interactive Frontend Experience',
    description:
      'An interactive 2.5D pixel-art space journey exploring NASA equipment left on the Moon and Mars.',
    tags: ['React', 'JavaScript', 'Vite', '2.5D Pixel Art', 'Interactive UI'],
    image: 'https://res.cloudinary.com/bvoft2ib/image/upload/f_auto,q_auto,w_1000/v1794922236/bee-portfolio/the-silent-legacy-demo.png',
    liveUrl: 'https://silent-legacy-orbit-live.vercel.app/',
    sourceUrl: 'https://github.com/sithuaunglife/the-silent-legacy',
    details: {
      overview:
        'Created for the 2026 NASA Space Apps Challenge, The Silent Legacy invites visitors on a story-driven journey from Earth into space and onto the Moon and Mars. Players explore 2.5D pixel-art environments, inspect historic spacecraft hardware, and discover the stories of equipment left behind after exploration missions.',
      technologies: ['React', 'JavaScript', 'Vite', 'CSS', '2.5D Pixel Art'],
      features: [
        'Earth-to-orbit launch sequence and interactive space navigation.',
        'Explore detailed 2.5D pixel-art lunar and Martian environments.',
        'Walk as an astronaut and inspect mission artifacts up close.',
        'Discover historical information about NASA exploration equipment.',
        'Interactive landing, mission briefing, and return-to-orbit sequences.',
      ],
    },
    caseStudy: {
      challenge: 'Historic exploration equipment left on the Moon and Mars is difficult to experience through static information alone.',
      approach: 'Created a story-driven browser experience combining pixel-art space navigation, astronaut exploration, and artifact inspection.',
      highlights: [
        'React and Vite provide the interactive application foundation.',
        '2.5D scenes connect Earth launch, orbit, Moon, and Mars.',
        'Interactive inspection and briefings introduce visitors to mission artifacts.',
      ],
    },
  },
  {
    title: 'Student Management API',
    slug: 'student-management-api',
    category: 'Basic Backend REST API',
    description:
      'An independently built Spring Boot CRUD API for managing student records, with JPA, validation, custom queries, search, filtering, and pagination.',
    tags: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'REST API'],
    image: '/projects/student-management-api/cover.svg',
    sourceUrl: 'https://github.com/BeeIsHoney/simple_crud',
    details: {
      overview:
        'A backend-focused learning project built to strengthen Java and Spring Boot fundamentals through a complete student management REST API. The application separates controllers, service logic, repositories, entities, and DTO mapping while persisting records in MySQL.',
      technologies: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Maven', 'Postman'],
      features: [
        'Create, retrieve, partially update, and delete student records.',
        'Request and response DTOs using Java records and reusable entity mapping.',
        'Bean Validation with structured error responses and global exception handling.',
        'Custom JPQL queries for duplicate checks, case-insensitive search, and optional filters.',
        'Pagination and sorting through Spring Data JPA.',
        'REST API requests tested manually with Postman, with a focused sorting regression test included.',
      ],
    },
    caseStudy: {
      challenge: 'Build a small API independently while applying clean backend architecture and improving database access beyond basic CRUD.',
      approach: 'Started with controller, service, and repository layers, then added DTO mapping, request validation, custom exceptions, targeted JPQL queries, and pageable results.',
      highlights: [
        'Database uniqueness and a targeted query help prevent duplicate student IDs.',
        'Partial updates preserve unchanged fields.',
        'Pagination and sorting support manageable, ordered API responses.',
      ],
    },
  },
  {
    "title": "Task Management API",
    "slug": "task-management-api",
    "category": "Authenticated Backend REST API",
    "description": "A relational Spring Boot REST API for projects and tasks, with stateless JWT authentication, role-based access control, resource ownership, and transactional service logic.",
    "tags": [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Spring Data JPA",
      "MySQL"
    ],
    "image": "/projects/task-management-api/cover.svg",
    "sourceUrl": "https://github.com/BeeIsHoney/TaskManagementApi",
    "details": {
      "overview": "A backend-focused learning project that builds on relational data modeling and REST API design. The API manages users, projects, and tasks using MySQL, with database-backed authentication, signed JWT bearer tokens, and authorization checks based on roles and resource ownership.",
      "technologies": [
        "Java 21",
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "JWT",
        "Spring Data JPA",
        "Hibernate",
        "MySQL",
        "Maven",
        "JUnit",
        "Mockito",
        "Postman"
      ],
      "features": [
        "User registration and login with BCrypt password hashing and signed, short-lived JWT access tokens.",
        "Project and task CRUD with one-to-many relationships, status, priority, and due dates.",
        "Role-based access and owner-scoped resource queries: users access their own projects while administrators can access all.",
        "Stateless bearer-token validation, including signature, issuer, audience, and expiration.",
        "Request and response DTOs, mappers, validation, and global error handling.",
        "Transactional service operations and prevention of project deletion while tasks remain.",
        "Nine focused JUnit/Mockito ownership-authorization test methods in the repository."
      ]
    },
    "caseStudy": {
      "challenge": "Extend a basic CRUD backend into a relational application that requires authenticated identities, ownership isolation, and consistent project/task operations.",
      "approach": "Implemented user, project, and task entities, separated controller and service responsibilities, moved authorization into owner-scoped service queries, and integrated Spring Security's JWT resource server support.",
      "highlights": [
        "A project owner is derived from the authenticated identity rather than a client-supplied owner ID.",
        "Task access follows the parent project's ownership, with administrative access handled explicitly.",
        "Signed access tokens and stateless security protect the REST endpoints; ownership tests cover key cross-user access scenarios."
      ]
    }
  },
];
