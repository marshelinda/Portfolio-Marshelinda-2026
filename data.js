const PORTFOLIO_DATA_I18N = {
  toolLogos: {
    Figma: `<svg class="w-6 h-6" viewBox="0 0 38 57" fill="none"><path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE"/><path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/></svg>`,
    Canva: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#00C4CC"/><text x="12" y="16" text-anchor="middle" fill="#FFF" font-family="sans-serif" font-weight="bold" font-size="13">C</text></svg>`,
    CorelDRAW: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#2E7D32"/><path d="M12 5L16 14L12 19L8 14L12 5Z" fill="#FFF"/></svg>`,
    'Adobe InDesign': `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#49021F"/><text x="12" y="16" text-anchor="middle" fill="#FF3366" font-family="sans-serif" font-weight="bold" font-size="11">Id</text></svg>`,
    Notion: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="#FFF" stroke="#181818" stroke-width="2"/><text x="12" y="16" text-anchor="middle" fill="#181818" font-family="sans-serif" font-weight="bold" font-size="12">N</text></svg>`,
    Trello: `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0079BF"/><rect x="6" y="6" width="5" height="11" rx="1.5" fill="#FFF"/><rect x="13" y="6" width="5" height="7" rx="1.5" fill="#FFF"/></svg>`,
    'Google Workspace': `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#4285F4" stroke-width="3"/><path d="M12 12H20" stroke="#34A853" stroke-width="3"/></svg>`,
    'Microsoft Office': `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" fill="#D83B01"/><path d="M8 7L15 5V19L8 17V7Z" fill="#FFF"/></svg>`,
    'Git & GitHub': `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="#3B82F6"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`
  },

  en: {
    works: [
      {
        id: 'work-actalent',
        company: 'ACTALENT SOLUTION PARTNERS',
        role: 'Graphic Design Intern',
        pillar: 'Creative & Digital Content',
        cardBg: '#10B981',
        cardText: '#FFFFFF',
        rotateClass: 'lg:-rotate-3 lg:translate-y-2',
        period: 'July 2026 – Present · Tangerang, Indonesia',
        overview: 'Graphic Design Intern supporting employer branding, recruitment communication, and digital marketing through visual content development.',
        background: 'Marketing and Recruitment required consistent visual materials to communicate hiring information and organizational messages across Instagram and LinkedIn.',
        responsibilities: [
          'Recruitment Visual Design: Developed 4 recruitment-focused visual assets for Instagram and LinkedIn to support employer branding and HR communication.',
          'Marketing & Recruitment Materials: Created approximately 4 promotional and recruitment materials per month while maintaining visual consistency.',
          'Design Operations & Collaboration: Coordinated design requests and revisions with 2 internal functions (Marketing and Recruitment), organizing design files through Google Workspace.'
        ],
        output: 'Recruitment visual assets, monthly promotional materials, and organized digital design files.',
        workSample: 'Instagram – Selected Design Works',
        workSampleUrl: '#',
        tools: ['Canva', 'Google Sheets', 'Google Workspace']
      },
      {
        id: 'work-karyakreasi',
        company: 'PT KARYA KREASI TEKNOLOGI',
        role: 'Copywriter Intern',
        pillar: 'Creative & Digital Content',
        cardBg: '#E64827',
        cardText: '#FFFFFF',
        rotateClass: 'lg:-rotate-1 lg:-translate-y-1',
        period: 'May 2026 – November 2026 · Jakarta Barat, Indonesia',
        overview: 'Copywriter Intern responsible for developing written content and supporting digital content planning for community groups.',
        background: 'Community groups needed structured and consistent content to communicate information, engage their audiences, and support ongoing digital activities.',
        responsibilities: [
          'Copywriting & Content Planning: Produced 20+ copywriting materials and content plans for community groups to support consistent content distribution.',
          'Marketing Content Development: Developed approximately 4 copywriting and Canva-based visual content materials per month, aligning messages with campaign objectives and audience needs.',
          'Content Scheduling & Management: Organized monthly content schedules and publication plans using Google Workspace and Trello to support timely content delivery.'
        ],
        output: 'Copywriting materials, content plans, social media visuals, and structured content schedules.',
        workSample: 'Instagram – Selected Content & Copywriting Works',
        workSampleUrl: '#',
        tools: ['Google Docs', 'Google Sheets', 'Canva', 'Trello']
      },
      {
        id: 'work-ideal',
        company: 'IDEAL',
        role: 'Project Officer Intern',
        pillar: 'Project Coordination',
        cardBg: '#7C3AED',
        cardText: '#FFFFFF',
        rotateClass: 'lg:rotate-0 lg:-translate-y-3',
        period: 'August 2026 – November 2026 · Bogor, Indonesia',
        overview: 'Project Officer Intern supporting program planning, stakeholder communication, and administrative coordination for organizational activities.',
        background: 'The Leadership Bootcamp required structured preparation, clear program documentation, and coordination with internal teams and external speakers to support its implementation.',
        responsibilities: [
          'Program Planning & Development: Developed 2 key planning documents (Terms of Reference and event proposals) for 1 Leadership Bootcamp program.',
          'Speaker & Stakeholder Relations: Coordinated speaker outreach, external communication, and follow-ups to support speaker engagement and program preparation.',
          'Event Administration & Coordination: Managed official correspondence and event documentation while supporting the preparation and implementation of the Leadership Bootcamp.'
        ],
        output: 'Terms of Reference, event proposals, official correspondence, and program documentation.',
        workSample: 'Instagram – Selected Program & Event Documentation',
        workSampleUrl: '#',
        tools: ['Google Docs', 'Google Sheets', 'Zoom']
      },
      {
        id: 'work-ambivers',
        company: 'AMBIVERS FOUNDATION',
        role: 'Graphic Design Intern',
        pillar: 'Creative & Digital Content',
        cardBg: '#2563EB',
        cardText: '#FFFFFF',
        rotateClass: 'lg:rotate-1 lg:-translate-y-1',
        period: 'April 2026 – October 2026 · Bogor, Indonesia',
        overview: 'Graphic Design Intern creating digital visual materials to support educational initiatives, community programs, and organizational communication.',
        background: 'The organization needed engaging and consistent visual materials across multiple digital formats to communicate educational and community-related information.',
        responsibilities: [
          'Digital Graphic Design: Designed 20+ digital assets across 4 formats: Instagram posts, Stories, presentation slides, and booklets.',
          'Visual Communication & Branding: Translated communication needs into visual content while applying organizational brand guidelines to maintain a consistent visual identity.',
          'Creative Collaboration & Delivery: Coordinated design requests and revisions with the creative team, organizing deliverables and tracking progress to meet deadlines.'
        ],
        output: '20+ digital assets, including social media content, presentation slides, and educational booklets.',
        workSample: 'Instagram – Selected Graphic Design Works',
        workSampleUrl: '#',
        tools: ['Canva', 'Google Sheets', 'Google Workspace']
      },
      {
        id: 'work-selaras',
        company: 'SELARAS RASAKOE INDONESIA',
        role: 'Project Officer Intern',
        pillar: 'Project Coordination',
        cardBg: '#F59E0B',
        cardText: '#111318',
        rotateClass: 'lg:rotate-3 lg:translate-y-2',
        period: 'April 2026 – July 2026 · Bogor, Indonesia',
        overview: 'Project Officer Intern coordinating social media content production, team workflows, and project progress within a 9-member team.',
        background: 'The project required consistent social media content production and coordinated task management to ensure that planning, production, and publication activities ran according to schedule.',
        responsibilities: [
          'Social Media Content Management: Monitored the production and publication of 6 Instagram content pieces per week across 3 formats: single posts, carousels, and Reels.',
          'Project & Team Coordination: Coordinated workflows within a 9-member team, aligning task assignments and monitoring project execution.',
          'Progress Tracking & Reporting: Monitored 3 key project areas (content planning, task assignments, and production progress), maintaining project documentation and content performance reports.'
        ],
        output: 'Weekly social media content, content schedules, project tracking spreadsheets, and progress reports.',
        workSample: 'Instagram – Selected Social Media Content',
        workSampleUrl: '#',
        tools: ['Google Sheets', 'Google Meet']
      }
    ],
    skillFolders: [
      { key: 'ux', folderNum: 'FOLDER 01', title: 'UX Design', tabHover: 'group-hover:bg-accentAmber', docLeftClass: 'bg-accentAmber text-inkLight', docLeftTag: 'RESEARCH', docLeftTitle: 'User Flow', docRightColor: 'text-accentVermilion', docRightTag: 'PROTOTYPE', docRightTitle: 'UI Systems', labelColor: 'text-accentAmber' },
      { key: 'pm', folderNum: 'FOLDER 02', title: 'Project Coordination', tabHover: 'group-hover:bg-accentBlueBright', docLeftClass: 'bg-accentBlueBright text-white', docLeftTag: 'TIMELINE', docLeftTitle: 'Planning', docRightColor: 'text-accentBlue', docRightTag: 'SYNC', docRightTitle: 'Reporting', labelColor: 'text-accentBlueBright' },
      { key: 'content', folderNum: 'FOLDER 03', title: 'Creative & Digital Content', tabHover: 'group-hover:bg-accentVermilion', docLeftClass: 'bg-accentVermilion text-white', docLeftTag: 'COPY', docLeftTitle: 'Storytelling', docRightColor: 'text-accentVermilion', docRightTag: 'VISUAL', docRightTitle: 'Digital Media', labelColor: 'text-accentVermilion' }
    ],
    skills: {
      ux: {
        title: '01. UI/UX Design',
        note: 'User Research, User Persona & Journey Mapping, Wireframing, Prototyping, Usability Testing & Design Iteration.',
        items: [
          { name: 'User Research & Usability Testing', code: 'UR', level: 'Intermediate', bar: 78 },
          { name: 'User Persona & Journey Mapping', code: 'UJ', level: 'Intermediate', bar: 78 },
          { name: 'User Flow & Information Architecture', code: 'IA', level: 'Intermediate', bar: 80 },
          { name: 'Wireframing & Low/High-Fi Prototyping', code: 'PR', level: 'Intermediate', bar: 82 },
          { name: 'UI Design & Design Iteration', code: 'UI', level: 'Intermediate', bar: 80 }
        ],
        tools: ['Figma', 'Notion', 'Git & GitHub', 'Google Workspace']
      },
      pm: {
        title: '02. Project Coordination',
        note: 'Project Planning, Task & Timeline Management, Stakeholder Communication, Documentation & Cross-Functional Collaboration.',
        items: [
          { name: 'Project Planning & Timeline Management', code: 'PP', level: 'Intermediate', bar: 80 },
          { name: 'Stakeholder Communication', code: 'SC', level: 'Advanced', bar: 92 },
          { name: 'Event Coordination', code: 'EC', level: 'Intermediate', bar: 80 },
          { name: 'Documentation & Reporting', code: 'DR', level: 'Advanced', bar: 94 },
          { name: 'Cross-Functional Collaboration', code: 'CF', level: 'Advanced', bar: 92 }
        ],
        tools: ['Google Workspace', 'Microsoft Office', 'Notion', 'Trello']
      },
      content: {
        title: '03. Creative & Digital Content',
        note: 'Content Planning, Copywriting, Social Media Management, Graphic Design, Visual Branding & UI Copywriting.',
        items: [
          { name: 'Content Planning & Copywriting', code: 'CP', level: 'Advanced', bar: 92 },
          { name: 'Social Media Content Management', code: 'SM', level: 'Advanced', bar: 90 },
          { name: 'Graphic Design & Visual Branding', code: 'GD', level: 'Intermediate', bar: 82 },
          { name: 'UI Copywriting', code: 'UC', level: 'Intermediate', bar: 78 }
        ],
        tools: ['Canva', 'Figma', 'CorelDRAW', 'Adobe InDesign', 'Notion']
      }
    },
    projects: [
      {
        id: 'educational-mobile-app',
        title: 'Educational Mobile App',
        category: 'UI/UX Design',
        cardTheme: 'bg-[#1D4ED8] text-white',
        shortDesc: 'Interactive mobile learning app featuring structured study modules, quizzes, and student-friendly microcopy.',
        tools: ['Figma', 'Notion', 'Google Forms'],
        mockupLabel: '01 // UI/UX DESIGN',
        link: 'https://www.figma.com/proto/Io44UNVzdEpLRKNEswegLm/Wireframe---Prototype-CareeOn?node-id=6-2&t=ezEHUaAQQ6AvsZJ8-1',
        linkLabel: 'View Prototype',
        details: {
          overview: 'Mobile learning app focused on an interactive and easy-to-follow learning experience with structured modules and quick quizzes.',
          challenge: 'Keeping digital learning engaging while presenting structured information clearly so students learn step-by-step.',
          process: 'Gathered user needs, mapped user flows, designed wireframes, built an interactive prototype, and crafted simple microcopy.',
          solution: 'Structured module navigation, interactive quiz flow, and student-friendly communication inside a mobile prototype.',
          role: 'UI/UX Designer',
          deliverables: 'User Flow, Wireframe, Interactive Prototype'
        }
      },
      {
        id: 'shell-app-redesign',
        title: 'Shell App Redesign',
        category: 'UI/UX Design',
        cardTheme: 'bg-[#D97706] text-white',
        shortDesc: 'Mobile interface redesign for fuel station services and loyalty rewards to simplify navigation and access.',
        tools: ['Figma', 'Notion', 'Google Forms', 'Excalidraw'],
        mockupLabel: '02 // UI/UX DESIGN',
        link: 'https://www.figma.com/proto/ged4mqskWptlVCagf3afQq/Tugas-UXD-Shell-Asia?node-id=0-1&t=7QPUI8xfHuWPMRPr-1',
        linkLabel: 'View Prototype',
        details: {
          overview: 'Interface redesign for a fuel station service and loyalty program app focused on practical, fast access.',
          challenge: 'Multiple services created complex navigation that required too many steps to reach core functions.',
          process: 'Evaluated existing UX, restructured information architecture, created wireframes, and built a redesigned interactive prototype.',
          solution: 'More organized navigation, clearer information hierarchy, and faster access to primary features.',
          role: 'UI/UX Designer',
          deliverables: 'Design Evaluation, Wireframe, Redesigned Mobile Interface, Prototype'
        }
      },
      {
        id: 'personal-portfolio-website',
        title: 'Personal Portfolio Website',
        category: 'Web Development & UI/UX Design',
        cardTheme: 'bg-[#E64827] text-white',
        shortDesc: 'Responsive interactive portfolio featuring 3D folders, coverflow gallery, committee lanyard, and direct inquiry.',
        tools: ['Vue 3', 'HTML', 'Tailwind CSS', 'CSS3'],
        mockupLabel: '03 // WEB & UI/UX',
        link: 'https://portfolio-marshelinda-alpha.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Personal website showcasing professional identity, internships, and 13 projects in one interactive digital space.',
          challenge: 'Balancing clear professional information with memorable visual identity and smooth cross-device usability.',
          process: 'Planned content structure & visual concept, then built modular Vue 3 architecture with animated backgrounds, 3D folders, and coverflow gallery.',
          solution: 'Responsive portfolio website enabling engaging exploration via interactive folders, carousel, and direct inquiry workflow.',
          role: 'UI/UX Designer & Frontend Developer',
          deliverables: 'Responsive Portfolio Website, Interactive 3D Folders, Coverflow Gallery, Inquiry Workflow'
        }
      },
      {
        id: 'attriguard',
        title: 'AttriGuard',
        category: 'AI & Data-Driven Application',
        cardTheme: 'bg-[#152238] text-white',
        shortDesc: 'Employee attrition monitoring & risk analysis system combining Forward Chaining, Firebase, and LLM.',
        tools: ['Firebase', 'LLM', 'Forward Chaining'],
        mockupLabel: '04 // AI & DATA APP',
        link: 'https://attriguard.streamlit.app/',
        linkLabel: 'View Project',
        details: {
          overview: 'Employee attrition monitoring system blending rule-based risk analysis with AI to support retention decisions.',
          challenge: 'Employee turnover affects team stability, requiring structured risk identification early on.',
          process: 'Implemented Forward Chaining rules for risk processing, used Firebase for data management, and explored LLM integration.',
          solution: 'Monitoring system integrating Forward Chaining, Firebase, and LLM to support employee attrition analysis.',
          role: 'System & Application Developer',
          deliverables: 'Employee Attrition Monitoring & Risk Analysis System'
        }
      },
      {
        id: 'moodbite',
        title: 'MoodBite',
        category: 'UI/UX Design',
        cardTheme: 'bg-[#9A3412] text-white',
        shortDesc: 'Mood-based culinary recommendation app featuring a warm emotional check-in flow and personal microcopy.',
        tools: ['Figma', 'Canva', 'Notion'],
        mockupLabel: '05 // UI/UX DESIGN',
        link: 'https://moodbite-deploy.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Culinary recommendation app connecting a user’s emotional state with personalized food choices.',
          challenge: 'Food choices are influenced by mood, calling for a personal recommendation flow without feeling overwhelming.',
          process: 'Designed an emotional check-in user flow, crafted UI layouts, and wrote warm, non-judgmental microcopy.',
          solution: 'Mood-based culinary app concept delivering personal recommendations through a simple check-in interaction.',
          role: 'UI/UX Designer',
          deliverables: 'Mood Check-in Flow, App Interface, Culinary Recommendation Concept'
        }
      },
      {
        id: 'task-manager',
        title: 'Task Manager',
        category: 'Web Application Development',
        cardTheme: 'bg-[#1E40AF] text-white',
        shortDesc: 'Daily task & priority management web app with authentication, full CRUD operations, and database integration.',
        tools: ['CRUD', 'Database', 'Authentication'],
        mockupLabel: '06 // WEB APP DEV',
        link: 'https://task-manager.marshelinda.my.id/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Task management web app built to organize daily activities and work priorities in one centralized place.',
          challenge: 'Scattered task notes make it hard to track daily responsibilities and updates consistently.',
          process: 'Implemented user authentication, built full CRUD task management features, and integrated persistent database storage.',
          solution: 'Functional Task Manager app with secure access, CRUD task controls, and reliable data storage.',
          role: 'Web Developer',
          deliverables: 'Task Management Application'
        }
      },
      {
        id: 'student-dashboard',
        title: 'Student Academic & Mental Health Dashboard',
        category: 'Data Visualization & Dashboard Design',
        cardTheme: 'bg-[#166534] text-white',
        shortDesc: 'Integrated dashboard visualizing student academic workload alongside mental wellbeing indicators.',
        tools: ['Figma', 'Notion', 'Google Workspace'],
        mockupLabel: '07 // DASHBOARD DESIGN',
        link: 'https://marshelinda.github.io/Student-Academic-and-Mental-Health-Dashboard/',
        linkLabel: 'View Dashboard',
        details: {
          overview: 'Unified dashboard combining academic activity data with student mental wellbeing indicators.',
          challenge: 'Monitoring overall student wellbeing is difficult when academic and mental health data live separately.',
          process: 'Organized academic and wellbeing metrics into one architecture, then designed readable charts and clear visual hierarchy.',
          solution: 'Integrated dashboard concept presenting academic performance and wellbeing indicators in a single view.',
          role: 'Dashboard & UI/UX Designer',
          deliverables: 'Integrated Student Dashboard, Data Visualization Components'
        }
      },
      {
        id: 'vybe',
        title: 'VYBE',
        category: 'Digital Product & AI',
        cardTheme: 'bg-[#18181B] text-white',
        shortDesc: 'Digital product exploration pairing modern UI design with an integrated AI copywriting workflow.',
        tools: ['Figma', 'AI Copywriting'],
        mockupLabel: '08 // PRODUCT & AI',
        link: 'https://www.figma.com/proto/UPSyZijHfIyp7YtoWJ4AHX/Wireframe?node-id=244-662&t=w1ezw2sUWmOnyYaf-1',
        linkLabel: 'View Prototype',
        details: {
          overview: 'Digital product concept combining modern interface design with AI-assisted copywriting.',
          challenge: 'Balancing attractive visuals with flexible, relevant content creation tailored to user needs.',
          process: 'Explored product concept, designed UI components and interactions, and integrated AI copywriting features.',
          solution: 'Cohesive VYBE digital product concept demonstrating modern UI paired with AI-powered content drafting.',
          role: 'Product & UI Designer',
          deliverables: 'VYBE Digital Product Concept, AI Copywriting Experience'
        }
      },
      {
        id: 'bone-regency',
        title: 'Bone Regency Redesign',
        category: 'Web Development & UI/UX Design',
        cardTheme: 'bg-[#7C2D12] text-white',
        shortDesc: 'Responsive frontend redesign of the Bone Regency public service portal using React, TypeScript & Tailwind.',
        tools: ['React', 'TypeScript', 'Tailwind CSS'],
        mockupLabel: '09 // WEB & UI/UX',
        link: 'https://diskominfo-bone-git-master-task-5d461240.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Redesign and frontend implementation of the Bone Regency government portal for clearer public service access.',
          challenge: 'Disorganized information structures make it harder for citizens to locate essential public services.',
          process: 'Analyzed information needs, redesigned navigation hierarchy, and built reusable components with React, TypeScript, and Tailwind CSS.',
          solution: 'Organized, responsive government portal interface using modern component-based web development.',
          role: 'UI/UX Designer & Frontend Developer',
          deliverables: 'Redesigned Public Portal, Responsive Website Interface'
        }
      },
      {
        id: 'pokemon-project',
        title: 'Pokémon Project',
        category: 'Frontend Development',
        cardTheme: 'bg-[#B45309] text-white',
        shortDesc: 'Interactive Pokémon web catalog built with reusable React character cards and responsive Tailwind styling.',
        tools: ['React', 'Tailwind CSS'],
        mockupLabel: '10 // FRONTEND DEV',
        link: 'https://pokemon-app-nine-virid.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Digital web catalog presenting Pokémon character data through interactive, responsive UI cards.',
          challenge: 'Structuring catalog data cleanly with consistent, reusable visual components across screen sizes.',
          process: 'Structured catalog layout and implemented reusable character card components with React and Tailwind CSS.',
          solution: 'Responsive interactive Pokémon catalog with organized component architecture.',
          role: 'Frontend Developer',
          deliverables: 'Interactive Web Catalog, Pokémon Character Cards'
        }
      },
      {
        id: 'designproof',
        title: 'DesignProof',
        category: 'UI/UX Design & System Analysis',
        cardTheme: 'bg-[#3730A3] text-white',
        shortDesc: 'Design revision & approval system featuring AI Brief Score, Smart Alerts, and Version Comparison.',
        tools: ['Google Sites', 'Google Workspace'],
        mockupLabel: '11 // SYSTEM ANALYSIS',
        link: 'https://designproof-seven.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Revision and approval workflow platform structuring collaboration between Requester and Designer from brief to sign-off.',
          challenge: 'Scattered briefs, feedback, and repeated revisions make design tracking and deadlines hard to manage.',
          process: 'Mapped Requester & Designer flows with 1 major + 3 minor revision limits, plus AI Brief Score, Auto-Improve, Delay Alerts, and Version Comparison. Prototyped in Google Sites.',
          solution: 'Structured DesignProof prototype separating roles with clear revision limits and AI-assisted workflow concepts.',
          role: 'UI/UX Designer & System Analyst',
          deliverables: 'DesignProof Prototype, User Workflow, Feature Documentation'
        }
      },
      {
        id: 'kostkit',
        title: 'Kostkit',
        category: 'Web Application Development',
        cardTheme: 'bg-[#0D9488] text-white',
        shortDesc: 'Mini e-commerce frontend for boarding house essentials with cart, checkout, payment simulation & order history.',
        tools: ['Vue 3', 'Vite', 'JavaScript', 'localStorage'],
        mockupLabel: '12 // E-COMMERCE APP',
        link: 'https://kostkit.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Mini e-commerce platform ("Everything for Your Boarding Life") providing daily essentials for boarding house students.',
          challenge: 'Offering a simple, practical one-stop shopping flow for students living in boarding houses.',
          process: 'Built frontend with Vue 3 & Vite using dummy data and localStorage for catalog, product details, cart, shipping checkout, transfer/COD simulation, and order history.',
          solution: 'Complete e-commerce frontend workflow ready for future backend and admin dashboard expansion.',
          role: 'Frontend Developer',
          deliverables: 'E-Commerce Frontend, Product Catalog, Shopping Cart, Checkout, Order History'
        }
      },
      {
        id: 'invoku',
        title: 'INVOKU',
        category: 'Full-Stack Web Development',
        cardTheme: 'bg-[#4F46E5] text-white',
        shortDesc: 'Full-stack inventory & stock monitoring dashboard with Vue 3 frontend and FastAPI REST backend.',
        tools: ['Vue 3', 'FastAPI', 'Python', 'Pydantic', 'REST API'],
        mockupLabel: '13 // FULL-STACK APP',
        link: 'https://invoku-dashboard-iota.vercel.app/',
        linkLabel: 'Visit Live Site',
        details: {
          overview: 'Web-based inventory management app featuring 3 core views: Dashboard, Inventory, and Categories.',
          challenge: 'Tracking item counts, categories, and low/out-of-stock alerts cleanly in one unified platform.',
          process: 'Separated Vue 3 Composition API frontend from FastAPI + Pydantic REST backend. Implemented Out of Stock (0) and Low Stock (1–10) status monitoring.',
          solution: 'Integrated full-stack inventory dashboard delivering clear stock summaries and structured item/category tracking.',
          role: 'Full-Stack Developer',
          deliverables: 'Inventory Dashboard, Inventory Management Page, Category Management Page, REST API'
        }
      }
    ],
    organizations: [
      {
        id: 'org-sga',
        name: 'STUDENT GOVERNMENT ASSOCIATION (SGA) – CAKRAWALA UNIVERSITY',
        shortName: 'SGA Cakrawala University',
        role: 'Secretary General',
        period: 'February 2026 – Present · Jakarta, Indonesia',
        accent: '#E64827',
        overview: 'Serving as Secretary General, overseeing organizational administration, governance documentation, and coordination across seven divisions to support effective organizational operations.',
        responsibilities: [
          'Organizational Administration: Managed official correspondence, meeting agendas, and organizational documentation to maintain structured administrative processes.',
          'Governance & Documentation: Prepared meeting minutes, activity reports, and internal regulations to support organizational accountability and decision-making.',
          'Internal Coordination: Coordinated schedules, communications, and administrative needs across divisions and stakeholders.',
          'Document Management: Standardized documentation workflows and archival systems to improve information accessibility and consistency.'
        ],
        link: 'https://www.instagram.com/sga.cakrawala/',
        linkLabel: 'Visit SGA Cakrawala University'
      },
      {
        id: 'org-dpm',
        name: 'DPM SV IPB',
        shortName: 'DPM SV IPB',
        role: 'External Affairs Member',
        period: '2022 – 2023 · Bogor, Indonesia',
        accent: '#2563EB',
        overview: 'Contributed to external affairs through digital publications, visual communication, and organizational media management to strengthen public engagement and information dissemination.',
        responsibilities: [
          'Social Media Management: Managed content planning, feed design, and cross-platform publishing to maintain consistent organizational communication.',
          'Visual Content Development: Designed promotional materials, posters, and digital publications for organizational programs and events.',
          'Publication & Documentation: Coordinated publication and documentation needs for internal and external activities.',
          'Cross-Divisional Collaboration: Collaborated with committees and other divisions to support event communication and stakeholder engagement.'
        ],
        link: 'https://www.instagram.com/dpmsvipb/',
        linkLabel: 'Visit DPM SV IPB'
      },
      {
        id: 'org-taxcenter',
        name: 'TAX CENTER SV IPB',
        shortName: 'Tax Center SV IPB',
        role: 'Vice Head of PHDD Division',
        period: '2022 – 2023 · Bogor, Indonesia',
        accent: '#10B981',
        overview: 'Supported division management and public relations initiatives through digital publications, stakeholder communication, and organizational documentation at Tax Center SV IPB.',
        responsibilities: [
          'Division Management: Supported PHDD Division operations and coordinated internal activities and responsibilities.',
          'Internal & External Relations: Led communication initiatives through the Internal–External Subdivision, coordinating with campus units and external partners.',
          'Event Public Relations: Served as Public Relations Staff for SV IPB Tax Seminar 2023, supporting event promotion and stakeholder communication.',
          'Documentation Management: Developed organized documentation and information archives to support evaluation and future publications.'
        ],
        link: 'https://www.instagram.com/taxcentersvipb/',
        linkLabel: 'Visit Tax Center SV IPB'
      },
      {
        id: 'org-bfaf',
        name: 'BOGOR FILM AND ART FESTIVAL',
        shortName: 'Bogor Film & Art Festival',
        role: 'Decoration & Design Division Member (DDB)',
        period: '2022 · Bogor, Indonesia',
        accent: '#7C3AED',
        overview: 'Contributed to festival visual development and venue decoration by translating event concepts into cohesive decorative arrangements and spatial designs.',
        responsibilities: [
          'Concept Development: Developed decoration concepts aligned with the festival theme and visual direction.',
          'Visual & Spatial Arrangement: Managed decorative layouts, material selection, and visual composition to create cohesive event spaces.',
          'Team Collaboration: Coordinated with cross-divisional teams to align decoration plans with technical requirements and event flow.',
          'On-site Execution: Addressed technical and design challenges during implementation to maintain visual consistency.'
        ],
        link: 'https://www.instagram.com/brieff_id/',
        linkLabel: 'Visit Bogor Film and Art Festival'
      },
      {
        id: 'org-pemira',
        name: 'PEMIRA SV IPB',
        shortName: 'PEMIRA SV IPB',
        role: 'PHDD Division Member',
        period: '2022 · Bogor, Indonesia',
        accent: '#F59E0B',
        overview: 'Contributed to student election communication and publication activities through digital content development, public relations, and election-related information dissemination.',
        responsibilities: [
          'Public Communication: Managed informational publications across multiple platforms to support transparent and timely election updates.',
          'Digital Content Production: Created graphic designs, photo documentation, and video content to support election awareness and student engagement.',
          'Stakeholder Coordination: Coordinated communication with committees, candidates, and relevant stakeholders to maintain effective information flow.',
          'Organizational Participation: Participated in meetings, hearings, and strategic discussions to support transparent election processes.'
        ],
        link: 'https://www.instagram.com/pemiravokasiipb/',
        linkLabel: 'Visit PEMIRA SV IPB'
      },
      {
        id: 'org-rumahqueque',
        name: 'RUMAH QUE QUE',
        shortName: 'Rumah Que Que',
        role: 'Creative Staff (Copywriter, Scriptwriter, Graphic Designer & Advertiser)',
        period: 'August 2023 – December 2023 · Indonesia',
        accent: '#EC4899',
        overview: 'Contributed to creative content development and promotional communication through copywriting, scriptwriting, graphic design, and advertising activities to support the organization\'s digital presence.',
        responsibilities: [
          'Copywriting & Content Development: Developed written content to communicate organizational messages and support promotional activities.',
          'Scriptwriting: Prepared scripts and creative concepts for digital content and promotional materials.',
          'Graphic Design: Created visual materials to support content presentation and maintain engaging communication.',
          'Advertising & Promotion: Supported promotional activities through creative advertising content and digital communication.'
        ],
        link: 'https://www.instagram.com/rumahqueque/',
        linkLabel: 'Visit Rumah Que Que'
      },
      {
        id: 'org-zitism',
        name: 'ZILLENIAL CREATIVITY JOURNALISM',
        shortName: 'Zillenial Creativity Journalism',
        role: 'Secretary',
        period: 'August 2023 – December 2023 · Indonesia',
        accent: '#0EA5E9',
        overview: 'Supported organizational administration and secretarial operations by managing documentation, correspondence, and administrative coordination to maintain structured organizational activities.',
        responsibilities: [
          'Administrative Management: Managed organizational administrative tasks and maintained organized records to support daily operations.',
          'Documentation & Record-Keeping: Prepared and organized meeting records, correspondence, and relevant organizational documents.',
          'Internal Coordination: Supported communication and information distribution among organizational members.',
          'Organizational Support: Assisted with administrative preparation and documentation for organizational activities.'
        ],
        link: 'https://www.instagram.com/newsventure/',
        linkLabel: 'Visit Zillenial Creativity Journalism'
      },
      {
        id: 'org-mpkmb',
        name: 'CAMPUS INTRODUCTION PERIOD FOR NEW STUDENTS – IPB VOCATIONAL SCHOOL UNIVERSITY',
        shortName: 'MPKMB SV IPB',
        role: 'Secretary & Treasurer of Public Relations Division',
        period: 'May 2023 – September 2023 · Bogor, Indonesia',
        accent: '#14B8A6',
        overview: 'Supported public relations operations for the campus introduction program through administrative coordination, financial record-keeping, and communication support for new student activities.',
        responsibilities: [
          'Public Relations Administration: Managed administrative documentation and correspondence to support public relations activities.',
          'Financial Administration: Assisted with budget recording and financial administration for division-related needs.',
          'Communication Coordination: Supported information distribution and communication among committee members and relevant stakeholders.',
          'Event Support: Contributed to the preparation and coordination of public relations activities throughout the campus introduction program.'
        ],
        link: 'https://www.instagram.com/mpkmbsvipb/',
        linkLabel: 'Visit IPB Vocational School'
      },
      {
        id: 'org-fbn',
        name: 'FESTIVAL BUDAYA NUSANTARA 2023',
        shortName: 'Festival Budaya Nusantara',
        role: 'Publication, Design & Documentation Staff',
        period: 'January 2023 – June 2023 · Bogor, Indonesia',
        accent: '#D97706',
        overview: 'Contributed to festival communication and visual presentation through publication planning, graphic design, and event documentation to support audience engagement and cultural promotion.',
        responsibilities: [
          'Publication & Information Management: Supported the preparation and distribution of festival-related information across communication platforms.',
          'Graphic Design: Developed visual materials to promote festival activities and communicate event information.',
          'Event Documentation: Supported photo and visual documentation to capture festival activities and preserve event records.',
          'Creative Team Collaboration: Coordinated publication and documentation needs with other committee divisions to support consistent event communication.'
        ],
        link: 'https://www.instagram.com/svipb_festivalbudaya/',
        linkLabel: 'Visit Festival Budaya Nusantara'
      },
      {
        id: 'org-purwasari',
        name: 'PURWASARI VILLAGE, DRAMAGA',
        shortName: 'Purwasari Village',
        role: 'Public Relations Staff',
        period: 'January 2023 – March 2023 · Bogor, Indonesia',
        accent: '#16A34A',
        overview: 'Contributed to public relations activities by supporting communication and information dissemination between the organizing team and relevant community stakeholders during village-related activities.',
        responsibilities: [
          'Community Communication: Supported communication with local stakeholders and community members throughout program activities.',
          'Information Dissemination: Assisted in distributing relevant information to support effective communication and community awareness.',
          'Public Relations Coordination: Coordinated communication needs with the organizing team to support smooth activity implementation.',
          'Activity Support: Assisted with public relations-related preparations and coordination during program execution.'
        ],
        link: 'https://www.instagram.com/desa.purwasari.dramaga/',
        linkLabel: 'Visit Purwasari Village Activities'
      },
      {
        id: 'org-legislative',
        name: 'LEGISLATIVE SCHOOL',
        shortName: 'Legislative School',
        role: 'External Board & Supervisory Commission',
        period: 'September 2022 · Bogor, Indonesia',
        accent: '#4F46E5',
        overview: 'Participated in a legislative learning program focused on institutional governance, external relations, and supervisory functions within a student representative environment.',
        responsibilities: [
          'Legislative Learning: Gained exposure to legislative functions, institutional structures, and student governance practices.',
          'External Relations: Explored communication and coordination practices involving external stakeholders.',
          'Supervisory Functions: Learned about organizational oversight, accountability, and the role of supervisory bodies.',
          'Institutional Understanding: Developed foundational knowledge of student representation and governance processes.'
        ],
        link: 'https://www.instagram.com/legislativeschool/',
        linkLabel: 'Visit Legislative School'
      }
    ],
    educations: [
      {
        id: 'edu-cakrawala',
        badge: '01 EDU',
        credentialLabel: 'UNIVERSITY CREDENTIAL',
        institution: 'Cakrawala University',
        degree: 'Bachelor of Information Systems Technology',
        locationPeriod: 'Jakarta, Indonesia · March 2025 – Present',
        accent: '#E64827',
        summary: 'Currently pursuing a degree in Information Systems Technology with a cumulative GPA of 3.95/4.00. Developing knowledge of information systems, technology-driven problem-solving, and digital solution development through academic coursework and practical projects.',
        highlightsTitle: 'Academic Achievements',
        highlights: [
          'Semester 1 GPA: 4.00 / 4.00',
          'Semester 2 GPA: 4.00 / 4.00',
          'Semester 3 GPA: 3.83 / 4.00'
        ],
        extraTitle: 'Academic Focus',
        extraItems: [
          'Information Systems & Technology',
          'UI/UX Design & User-Centered Development',
          'Web Application Development',
          'Systems Analysis & Project Management'
        ]
      },
      {
        id: 'edu-ipb',
        badge: '02 EDU',
        credentialLabel: 'VOCATIONAL EDUCATION CREDENTIAL',
        institution: 'IPB University Vocational School',
        degree: 'Digital Communication and Media',
        locationPeriod: 'Bogor, Indonesia · 2022 – 2023',
        accent: '#2563EB',
        summary: 'Pursued vocational studies in Digital Communication and Media, developing foundational knowledge in digital content production, communication strategies, visual media, and multimedia practices.',
        highlightsTitle: 'Academic Achievements',
        highlights: [
          'Semester 1 GPA: 3.87 / 4.00',
          'Semester 2 GPA: 3.95 / 4.00',
          'Semester 3 GPA: 3.73 / 4.00'
        ],
        extraTitle: 'Academic Focus',
        extraItems: [
          'Digital Communication',
          'Media & Content Production',
          'Visual Communication',
          'Multimedia Development'
        ]
      }
    ]
  },

  id: {
    works: [
      {
        id: 'work-actalent',
        company: 'ACTALENT SOLUTION PARTNERS',
        role: 'Graphic Design Intern',
        pillar: 'Konten Kreatif & Digital',
        cardBg: '#10B981',
        cardText: '#FFFFFF',
        rotateClass: 'lg:-rotate-3 lg:translate-y-2',
        period: 'Juli 2026 – Sekarang · Tangerang, Indonesia',
        overview: 'Magang Desain Grafis yang mendukung employer branding, komunikasi rekrutmen, dan pemasaran digital melalui pengembangan konten visual.',
        background: 'Tim Pemasaran dan Rekrutmen membutuhkan materi visual yang konsisten untuk menyampaikan informasi lowongan dan pesan organisasi di Instagram dan LinkedIn.',
        responsibilities: [
          'Desain Visual Rekrutmen: Mengembangkan 4 aset visual rekrutmen untuk Instagram dan LinkedIn guna mendukung employer branding dan komunikasi HR.',
          'Materi Pemasaran & Rekrutmen: Membuat sekitar 4 materi promosi dan rekrutmen per bulan dengan menjaga konsistensi visual.',
          'Operasional Desain & Kolaborasi: Mengoordinasikan permintaan dan revisi desain dengan 2 fungsi internal (Pemasaran dan Rekrutmen) serta mengelola file melalui Google Workspace.'
        ],
        output: 'Aset visual rekrutmen, materi promosi bulanan, dan arsip file desain digital yang terorganisir.',
        workSample: 'Instagram – Karya Desain Pilihan',
        workSampleUrl: '#',
        tools: ['Canva', 'Google Sheets', 'Google Workspace']
      },
      {
        id: 'work-karyakreasi',
        company: 'PT KARYA KREASI TEKNOLOGI',
        role: 'Copywriter Intern',
        pillar: 'Konten Kreatif & Digital',
        cardBg: '#E64827',
        cardText: '#FFFFFF',
        rotateClass: 'lg:-rotate-1 lg:-translate-y-1',
        period: 'Mei 2026 – November 2026 · Jakarta Barat, Indonesia',
        overview: 'Magang Copywriter yang bertanggung jawab menyusun konten tertulis dan mendukung perencanaan konten digital untuk grup komunitas.',
        background: 'Grup komunitas membutuhkan konten yang terstruktur dan konsisten untuk menyampaikan informasi, melibatkan audiens, dan mendukung aktivitas digital berkelanjutan.',
        responsibilities: [
          'Copywriting & Perencanaan Konten: Memproduksi 20+ materi copywriting dan rencana konten bagi grup komunitas untuk distribusi yang konsisten.',
          'Pengembangan Konten Pemasaran: Mengembangkan sekitar 4 materi copywriting dan konten visual berbasis Canva per bulan sesuai tujuan kampanye.',
          'Penjadwalan & Pengelolaan Konten: Mengatur jadwal konten bulanan dan rencana publikasi menggunakan Google Workspace dan Trello agar tepat waktu.'
        ],
        output: 'Materi copywriting, rencana konten, visual media sosial, dan jadwal konten terstruktur.',
        workSample: 'Instagram – Karya Konten & Copywriting Pilihan',
        workSampleUrl: '#',
        tools: ['Google Docs', 'Google Sheets', 'Canva', 'Trello']
      },
      {
        id: 'work-ideal',
        company: 'IDEAL',
        role: 'Project Officer Intern',
        pillar: 'Koordinasi Proyek',
        cardBg: '#7C3AED',
        cardText: '#FFFFFF',
        rotateClass: 'lg:rotate-0 lg:-translate-y-3',
        period: 'Agustus 2026 – November 2026 · Bogor, Indonesia',
        overview: 'Magang Project Officer yang mendukung perencanaan program, komunikasi pemangku kepentingan, dan koordinasi administrasi kegiatan organisasi.',
        background: 'Program Leadership Bootcamp memerlukan persiapan terstruktur, dokumentasi jelas, serta koordinasi dengan tim internal dan pembicara eksternal.',
        responsibilities: [
          'Perencanaan & Pengembangan Program: Menyusun 2 dokumen perencanaan utama (Terms of Reference dan proposal acara) untuk 1 program Leadership Bootcamp.',
          'Relasi Pembicara & Stakeholder: Mengoordinasikan penghubungan pembicara, komunikasi eksternal, dan tindak lanjut untuk persiapan program.',
          'Administrasi & Koordinasi Acara: Mengelola surat-menyurat resmi dan dokumentasi acara serta mendukung pelaksanaan Leadership Bootcamp.'
        ],
        output: 'Terms of Reference, proposal acara, surat-menyurat resmi, dan dokumentasi program.',
        workSample: 'Instagram – Dokumentasi Program & Acara',
        workSampleUrl: '#',
        tools: ['Google Docs', 'Google Sheets', 'Zoom']
      },
      {
        id: 'work-ambivers',
        company: 'AMBIVERS FOUNDATION',
        role: 'Graphic Design Intern',
        pillar: 'Konten Kreatif & Digital',
        cardBg: '#2563EB',
        cardText: '#FFFFFF',
        rotateClass: 'lg:rotate-1 lg:-translate-y-1',
        period: 'April 2026 – Oktober 2026 · Bogor, Indonesia',
        overview: 'Magang Desain Grafis yang merancang materi visual digital untuk mendukung inisiatif edukasi, program komunitas, dan komunikasi organisasi.',
        background: 'Organisasi membutuhkan materi visual yang menarik dan konsisten di berbagai format digital untuk menyampaikan informasi edukasi dan komunitas.',
        responsibilities: [
          'Desain Grafis Digital: Merancang 20+ aset digital dalam 4 format: unggahan Instagram, Stories, slide presentasi, dan booklet.',
          'Komunikasi Visual & Branding: Menerjemahkan kebutuhan komunikasi ke dalam konten visual sesuai pedoman merek organisasi.',
          'Kolaborasi Kreatif & Pengiriman: Mengoordinasikan permintaan dan revisi desain bersama tim kreatif serta memantau progres tenggat waktu.'
        ],
        output: '20+ aset digital meliputi konten media sosial, slide presentasi, dan booklet edukasi.',
        workSample: 'Instagram – Karya Desain Grafis Pilihan',
        workSampleUrl: '#',
        tools: ['Canva', 'Google Sheets', 'Google Workspace']
      },
      {
        id: 'work-selaras',
        company: 'SELARAS RASAKOE INDONESIA',
        role: 'Project Officer Intern',
        pillar: 'Koordinasi Proyek',
        cardBg: '#F59E0B',
        cardText: '#111318',
        rotateClass: 'lg:rotate-3 lg:translate-y-2',
        period: 'April 2026 – Juli 2026 · Bogor, Indonesia',
        overview: 'Magang Project Officer yang mengoordinasikan produksi konten media sosial, alur kerja tim, dan progres proyek dalam tim beranggotakan 9 orang.',
        background: 'Proyek membutuhkan produksi konten media sosial yang konsisten dan manajemen tugas terkoordinasi agar perencanaan hingga publikasi berjalan sesuai jadwal.',
        responsibilities: [
          'Manajemen Konten Media Sosial: Memantau produksi dan publikasi 6 konten Instagram per minggu dalam 3 format: single post, carousel, dan Reels.',
          'Koordinasi Proyek & Tim: Mengoordinasikan alur kerja dalam tim beranggotakan 9 orang, menyelaraskan pembagian tugas, dan memantau eksekusi.',
          'Pelacakan Progres & Pelaporan: Memantau 3 area utama (perencanaan konten, pembagian tugas, progres produksi) serta memelihara laporan performa konten.'
        ],
        output: 'Konten media sosial mingguan, jadwal konten, spreadsheet pelacakan proyek, dan laporan progres.',
        workSample: 'Instagram – Konten Media Sosial Pilihan',
        workSampleUrl: '#',
        tools: ['Google Sheets', 'Google Meet']
      }
    ],
    skillFolders: [
      { key: 'ux', folderNum: 'FOLDER 01', title: 'Desain UX', tabHover: 'group-hover:bg-accentAmber', docLeftClass: 'bg-accentAmber text-inkLight', docLeftTag: 'RISET', docLeftTitle: 'Alur Pengguna', docRightColor: 'text-accentVermilion', docRightTag: 'PROTOTIPE', docRightTitle: 'Sistem UI', labelColor: 'text-accentAmber' },
      { key: 'pm', folderNum: 'FOLDER 02', title: 'Koordinasi Proyek', tabHover: 'group-hover:bg-accentBlueBright', docLeftClass: 'bg-accentBlueBright text-white', docLeftTag: 'LINIMASA', docLeftTitle: 'Perencanaan', docRightColor: 'text-accentBlue', docRightTag: 'SINKRON', docRightTitle: 'Pelaporan', labelColor: 'text-accentBlueBright' },
      { key: 'content', folderNum: 'FOLDER 03', title: 'Konten Kreatif & Digital', tabHover: 'group-hover:bg-accentVermilion', docLeftClass: 'bg-accentVermilion text-white', docLeftTag: 'TEKS', docLeftTitle: 'Storytelling', docRightColor: 'text-accentVermilion', docRightTag: 'VISUAL', docRightTitle: 'Media Digital', labelColor: 'text-accentVermilion' }
    ],
    skills: {
      ux: {
        title: '01. Desain UI/UX',
        note: 'Riset Pengguna, Persona & Journey Mapping, Wireframing, Prototyping, Usability Testing & Iterasi Desain.',
        items: [
          { name: 'Riset Pengguna & Usability Testing', code: 'UR', level: 'Menengah', bar: 78 },
          { name: 'Persona Pengguna & Journey Mapping', code: 'UJ', level: 'Menengah', bar: 78 },
          { name: 'Alur Pengguna & Arsitektur Informasi', code: 'IA', level: 'Menengah', bar: 80 },
          { name: 'Wireframing & Prototipe Low/High-Fi', code: 'PR', level: 'Menengah', bar: 82 },
          { name: 'Desain UI & Iterasi Desain', code: 'UI', level: 'Menengah', bar: 80 }
        ],
        tools: ['Figma', 'Notion', 'Git & GitHub', 'Google Workspace']
      },
      pm: {
        title: '02. Koordinasi Proyek',
        note: 'Perencanaan Proyek, Manajemen Tugas & Linimasa, Komunikasi Stakeholder, Dokumentasi & Kolaborasi Lintas Tim.',
        items: [
          { name: 'Perencanaan Proyek & Manajemen Linimasa', code: 'PP', level: 'Menengah', bar: 80 },
          { name: 'Komunikasi Stakeholder', code: 'SC', level: 'Mahir', bar: 92 },
          { name: 'Koordinasi Acara', code: 'EC', level: 'Menengah', bar: 80 },
          { name: 'Dokumentasi & Pelaporan', code: 'DR', level: 'Mahir', bar: 94 },
          { name: 'Kolaborasi Lintas Fungsi', code: 'CF', level: 'Mahir', bar: 92 }
        ],
        tools: ['Google Workspace', 'Microsoft Office', 'Notion', 'Trello']
      },
      content: {
        title: '03. Konten Kreatif & Digital',
        note: 'Perencanaan Konten, Copywriting, Manajemen Media Sosial, Desain Grafis, Branding Visual & UI Copywriting.',
        items: [
          { name: 'Perencanaan Konten & Copywriting', code: 'CP', level: 'Mahir', bar: 92 },
          { name: 'Manajemen Konten Media Sosial', code: 'SM', level: 'Mahir', bar: 90 },
          { name: 'Desain Grafis & Branding Visual', code: 'GD', level: 'Menengah', bar: 82 },
          { name: 'UI Copywriting', code: 'UC', level: 'Menengah', bar: 78 }
        ],
        tools: ['Canva', 'Figma', 'CorelDRAW', 'Adobe InDesign', 'Notion']
      }
    },
    projects: [
      {
        id: 'educational-mobile-app',
        title: 'Educational Mobile App',
        category: 'Desain UI/UX',
        cardTheme: 'bg-[#1D4ED8] text-white',
        shortDesc: 'Aplikasi belajar mobile interaktif dengan modul terstruktur, kuis, dan microcopy ramah pelajar.',
        tools: ['Figma', 'Notion', 'Google Forms'],
        mockupLabel: '01 // DESAIN UI/UX',
        link: 'https://www.figma.com/proto/Io44UNVzdEpLRKNEswegLm/Wireframe---Prototype-CareeOn?node-id=6-2&t=ezEHUaAQQ6AvsZJ8-1',
        linkLabel: 'Lihat Prototipe',
        details: {
          overview: 'Aplikasi pembelajaran mobile yang berfokus pada pengalaman belajar interaktif dan mudah diikuti dengan modul terstruktur serta kuis cepat.',
          challenge: 'Menjaga pembelajaran digital tetap menarik sekaligus menyajikan informasi secara terstruktur agar siswa belajar bertahap.',
          process: 'Mengumpulkan kebutuhan pengguna, memetakan alur pengguna, membuat wireframe, membangun prototipe interaktif, dan menyusun microcopy sederhana.',
          solution: 'Navigasi modul terstruktur, alur kuis interaktif, dan komunikasi ramah pelajar dalam satu prototipe mobile.',
          role: 'UI/UX Designer',
          deliverables: 'User Flow, Wireframe, Prototipe Interaktif'
        }
      },
      {
        id: 'shell-app-redesign',
        title: 'Shell App Redesign',
        category: 'Desain UI/UX',
        cardTheme: 'bg-[#D97706] text-white',
        shortDesc: 'Desain ulang antarmuka aplikasi layanan SPBU dan loyalti untuk menyederhanakan navigasi dan akses.',
        tools: ['Figma', 'Notion', 'Google Forms', 'Excalidraw'],
        mockupLabel: '02 // DESAIN UI/UX',
        link: 'https://www.figma.com/proto/ged4mqskWptlVCagf3afQq/Tugas-UXD-Shell-Asia?node-id=0-1&t=7QPUI8xfHuWPMRPr-1',
        linkLabel: 'Lihat Prototipe',
        details: {
          overview: 'Desain ulang antarmuka aplikasi layanan SPBU dan program loyalti yang berfokus pada akses cepat dan praktis.',
          challenge: 'Banyaknya layanan membuat navigasi kompleks dan memerlukan terlalu banyak langkah untuk fitur utama.',
          process: 'Mengevaluasi UX lama, menyusun ulang arsitektur informasi, membuat wireframe, dan membangun prototipe interaktif baru.',
          solution: 'Navigasi lebih rapi, hierarki informasi lebih jelas, dan akses lebih cepat ke fitur utama.',
          role: 'UI/UX Designer',
          deliverables: 'Evaluasi Desain, Wireframe, Desain Ulang Antarmuka Mobile, Prototipe'
        }
      },
      {
        id: 'personal-portfolio-website',
        title: 'Personal Portfolio Website',
        category: 'Pengembangan Web & UI/UX',
        cardTheme: 'bg-[#E64827] text-white',
        shortDesc: 'Portofolio interaktif responsif dengan folder 3D, galeri coverflow, lanyard kepanitiaan, dan form pesan langsung.',
        tools: ['Vue 3', 'HTML', 'Tailwind CSS', 'CSS3'],
        mockupLabel: '03 // WEB & UI/UX',
        link: 'https://portfolio-marshelinda-alpha.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Situs web pribadi yang menampilkan identitas profesional, pengalaman magang, dan 13 proyek dalam satu ruang digital interaktif.',
          challenge: 'Menyeimbangkan kejelasan informasi profesional dengan identitas visual berkesan serta kenyamanan lintas perangkat.',
          process: 'Merencanakan struktur konten dan konsep visual, lalu membangun arsitektur Vue 3 modular dengan latar animasi, folder 3D, dan galeri coverflow.',
          solution: 'Situs portofolio responsif yang memudahkan eksplorasi lewat folder interaktif, carousel, dan alur pesan langsung.',
          role: 'UI/UX Designer & Frontend Developer',
          deliverables: 'Website Portofolio Responsif, Folder 3D Interaktif, Galeri Coverflow, Alur Inquiry'
        }
      },
      {
        id: 'attriguard',
        title: 'AttriGuard',
        category: 'Aplikasi AI & Berbasis Data',
        cardTheme: 'bg-[#152238] text-white',
        shortDesc: 'Sistem pemantauan & analisis risiko pengunduran diri karyawan dengan Forward Chaining, Firebase, dan LLM.',
        tools: ['Firebase', 'LLM', 'Forward Chaining'],
        mockupLabel: '04 // APLIKASI AI & DATA',
        link: 'https://attriguard.streamlit.app/',
        linkLabel: 'Lihat Proyek',
        details: {
          overview: 'Sistem pemantauan attrition karyawan yang memadukan analisis risiko berbasis aturan dengan AI untuk mendukung keputusan retensi.',
          challenge: 'Pergantian karyawan memengaruhi stabilitas tim sehingga dibutuhkan identifikasi risiko yang terstruktur sejak dini.',
          process: 'Menerapkan aturan Forward Chaining untuk pemrosesan risiko, menggunakan Firebase untuk manajemen data, dan mengeksplorasi integrasi LLM.',
          solution: 'Sistem pemantauan terintegrasi Forward Chaining, Firebase, dan LLM untuk analisis attrition karyawan.',
          role: 'System & Application Developer',
          deliverables: 'Sistem Pemantauan & Analisis Risiko Attrition Karyawan'
        }
      },
      {
        id: 'moodbite',
        title: 'MoodBite',
        category: 'Desain UI/UX',
        cardTheme: 'bg-[#9A3412] text-white',
        shortDesc: 'Aplikasi rekomendasi kuliner berbasis suasana hati dengan alur check-in emosional yang hangat.',
        tools: ['Figma', 'Canva', 'Notion'],
        mockupLabel: '05 // DESAIN UI/UX',
        link: 'https://moodbite-deploy.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Aplikasi rekomendasi kuliner yang menghubungkan kondisi emosional pengguna dengan pilihan makanan personal.',
          challenge: 'Pilihan makanan dipengaruhi suasana hati, sehingga membutuhkan alur rekomendasi personal yang tidak membebani.',
          process: 'Merancang alur pengguna check-in emosional, menata antarmuka UI, dan menulis microcopy yang hangat serta suportif.',
          solution: 'Konsep aplikasi kuliner berbasis mood yang menghadirkan rekomendasi personal lewat interaksi check-in sederhana.',
          role: 'UI/UX Designer',
          deliverables: 'Alur Check-in Mood, Antarmuka Aplikasi, Konsep Rekomendasi Kuliner'
        }
      },
      {
        id: 'task-manager',
        title: 'Task Manager',
        category: 'Pengembangan Aplikasi Web',
        cardTheme: 'bg-[#1E40AF] text-white',
        shortDesc: 'Aplikasi web pengelola tugas harian dengan autentikasi, operasi CRUD lengkap, dan integrasi database.',
        tools: ['CRUD', 'Database', 'Authentication'],
        mockupLabel: '06 // WEB APP DEV',
        link: 'https://task-manager.marshelinda.my.id/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Aplikasi web manajemen tugas untuk mengatur aktivitas harian dan prioritas kerja dalam satu tempat terpusat.',
          challenge: 'Catatan tugas yang tersebar menyulitkan pelacakan tanggung jawab harian dan pembaruan secara konsisten.',
          process: 'Menerapkan autentikasi pengguna, membangun fitur manajemen tugas CRUD penuh, dan mengintegrasikan penyimpanan database.',
          solution: 'Aplikasi Task Manager fungsional dengan akses aman, kontrol tugas CRUD, dan penyimpanan data andal.',
          role: 'Web Developer',
          deliverables: 'Aplikasi Manajemen Tugas'
        }
      },
      {
        id: 'student-dashboard',
        title: 'Student Academic & Mental Health Dashboard',
        category: 'Visualisasi Data & Desain Dashboard',
        cardTheme: 'bg-[#166534] text-white',
        shortDesc: 'Dashboard terpadu yang memvisualisasikan beban akademik mahasiswa bersama indikator kesehatan mental.',
        tools: ['Figma', 'Notion', 'Google Workspace'],
        mockupLabel: '07 // DESAIN DASHBOARD',
        link: 'https://marshelinda.github.io/Student-Academic-and-Mental-Health-Dashboard/',
        linkLabel: 'Lihat Dashboard',
        details: {
          overview: 'Dashboard terpadu yang menggabungkan data aktivitas akademik dengan indikator kesejahteraan mental mahasiswa.',
          challenge: 'Memantau kesejahteraan mahasiswa secara menyeluruh sulit jika data akademik dan kesehatan mental terpisah.',
          process: 'Menyusun metrik akademik dan kesejahteraan dalam satu arsitektur, lalu merancang grafik mudah dibaca dan hierarki visual jelas.',
          solution: 'Konsep dashboard terintegrasi yang menyajikan performa akademik dan indikator kesejahteraan dalam satu tampilan.',
          role: 'Dashboard & UI/UX Designer',
          deliverables: 'Dashboard Mahasiswa Terintegrasi, Komponen Visualisasi Data'
        }
      },
      {
        id: 'vybe',
        title: 'VYBE',
        category: 'Produk Digital & AI',
        cardTheme: 'bg-[#18181B] text-white',
        shortDesc: 'Eksplorasi produk digital yang memadukan desain UI modern dengan alur kerja copywriting AI terintegrasi.',
        tools: ['Figma', 'AI Copywriting'],
        mockupLabel: '08 // PRODUK & AI',
        link: 'https://www.figma.com/proto/UPSyZijHfIyp7YtoWJ4AHX/Wireframe?node-id=244-662&t=w1ezw2sUWmOnyYaf-1',
        linkLabel: 'Lihat Prototipe',
        details: {
          overview: 'Konsep produk digital yang menggabungkan desain antarmuka modern dengan copywriting berbantuan AI.',
          challenge: 'Menyeimbangkan visual menarik dengan pembuatan konten yang fleksibel dan relevan sesuai kebutuhan pengguna.',
          process: 'Mengeksplorasi konsep produk, merancang komponen dan interaksi UI, serta mengintegrasikan fitur copywriting AI.',
          solution: 'Konsep produk digital VYBE yang utuh dengan perpaduan UI modern dan penyusunan konten berbasis AI.',
          role: 'Product & UI Designer',
          deliverables: 'Konsep Produk Digital VYBE, Pengalaman AI Copywriting'
        }
      },
      {
        id: 'bone-regency',
        title: 'Bone Regency Redesign',
        category: 'Pengembangan Web & UI/UX',
        cardTheme: 'bg-[#7C2D12] text-white',
        shortDesc: 'Desain ulang frontend responsif portal layanan publik Kabupaten Bone dengan React, TypeScript & Tailwind.',
        tools: ['React', 'TypeScript', 'Tailwind CSS'],
        mockupLabel: '09 // WEB & UI/UX',
        link: 'https://diskominfo-bone-git-master-task-5d461240.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Desain ulang dan implementasi frontend portal pemerintah Kabupaten Bone untuk akses layanan publik yang lebih jelas.',
          challenge: 'Struktur informasi yang kurang teratur menyulitkan masyarakat menemukan layanan publik penting.',
          process: 'Menganalisis kebutuhan informasi, merancang ulang hierarki navigasi, dan membangun komponen reusable dengan React, TypeScript, dan Tailwind CSS.',
          solution: 'Antarmuka portal pemerintah yang rapi dan responsif dengan pengembangan web berbasis komponen modern.',
          role: 'UI/UX Designer & Frontend Developer',
          deliverables: 'Portal Publik Desain Ulang, Antarmuka Website Responsif'
        }
      },
      {
        id: 'pokemon-project',
        title: 'Pokémon Project',
        category: 'Pengembangan Frontend',
        cardTheme: 'bg-[#B45309] text-white',
        shortDesc: 'Katalog web Pokémon interaktif dengan kartu karakter React reusable dan styling Tailwind responsif.',
        tools: ['React', 'Tailwind CSS'],
        mockupLabel: '10 // FRONTEND DEV',
        link: 'https://pokemon-app-nine-virid.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Katalog web digital yang menampilkan data karakter Pokémon melalui kartu UI interaktif dan responsif.',
          challenge: 'Menyusun data katalog dengan rapi menggunakan komponen visual yang konsisten dan dapat digunakan ulang di berbagai ukuran layar.',
          process: 'Menyusun tata letak katalog dan mengimplementasikan komponen kartu karakter reusable dengan React dan Tailwind CSS.',
          solution: 'Katalog Pokémon interaktif responsif dengan arsitektur komponen yang terorganisir.',
          role: 'Frontend Developer',
          deliverables: 'Katalog Web Interaktif, Kartu Karakter Pokémon'
        }
      },
      {
        id: 'designproof',
        title: 'DesignProof',
        category: 'Desain UI/UX & Analisis Sistem',
        cardTheme: 'bg-[#3730A3] text-white',
        shortDesc: 'Sistem revisi & persetujuan desain dengan AI Brief Score, Smart Alerts, dan Version Comparison.',
        tools: ['Google Sites', 'Google Workspace'],
        mockupLabel: '11 // ANALISIS SISTEM',
        link: 'https://designproof-seven.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Platform alur kerja revisi dan persetujuan yang menata kolaborasi antara Requester dan Designer dari brief hingga persetujuan akhir.',
          challenge: 'Brief, masukan, dan revisi berulang yang tersebar menyulitkan pelacakan desain dan tenggat waktu.',
          process: 'Memetakan alur Requester & Designer dengan batas 1 revisi mayor + 3 minor, plus AI Brief Score, Auto-Improve, Delay Alerts, dan Version Comparison.',
          solution: 'Prototipe DesignProof terstruktur yang memisahkan peran dengan batas revisi jelas dan konsep alur kerja berbantuan AI.',
          role: 'UI/UX Designer & System Analyst',
          deliverables: 'Prototipe DesignProof, Alur Kerja Pengguna, Dokumentasi Fitur'
        }
      },
      {
        id: 'kostkit',
        title: 'Kostkit',
        category: 'Pengembangan Aplikasi Web',
        cardTheme: 'bg-[#0D9488] text-white',
        shortDesc: 'Frontend e-commerce mini untuk kebutuhan anak kos dengan keranjang, checkout, simulasi pembayaran & riwayat pesanan.',
        tools: ['Vue 3', 'Vite', 'JavaScript', 'localStorage'],
        mockupLabel: '12 // APLIKASI E-COMMERCE',
        link: 'https://kostkit.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Platform e-commerce mini ("Semua untuk Kehidupan Kos") yang menyediakan kebutuhan harian bagi mahasiswa kos.',
          challenge: 'Menawarkan alur belanja satu pintu yang sederhana dan praktis bagi penghuni kos.',
          process: 'Membangun frontend dengan Vue 3 & Vite menggunakan data dummy dan localStorage untuk katalog, detail produk, keranjang, checkout, transfer/COD, dan riwayat pesanan.',
          solution: 'Alur frontend e-commerce lengkap yang siap dikembangkan lebih lanjut ke backend dan dashboard admin.',
          role: 'Frontend Developer',
          deliverables: 'Frontend E-Commerce, Katalog Produk, Keranjang Belanja, Checkout, Riwayat Pesanan'
        }
      },
      {
        id: 'invoku',
        title: 'INVOKU',
        category: 'Pengembangan Web Full-Stack',
        cardTheme: 'bg-[#4F46E5] text-white',
        shortDesc: 'Dashboard pemantauan inventaris & stok full-stack dengan frontend Vue 3 dan backend REST FastAPI.',
        tools: ['Vue 3', 'FastAPI', 'Python', 'Pydantic', 'REST API'],
        mockupLabel: '13 // APLIKASI FULL-STACK',
        link: 'https://invoku-dashboard-iota.vercel.app/',
        linkLabel: 'Kunjungi Situs',
        details: {
          overview: 'Aplikasi manajemen inventaris berbasis web dengan 3 tampilan utama: Dashboard, Inventaris, dan Kategori.',
          challenge: 'Melacak jumlah barang, kategori, serta peringatan stok menipis/habis secara rapi dalam satu platform.',
          process: 'Memisahkan frontend Vue 3 Composition API dari backend REST FastAPI + Pydantic dengan pemantauan status Habis (0) dan Menipis (1–10).',
          solution: 'Dashboard inventaris full-stack terintegrasi yang menyajikan ringkasan stok jelas serta pelacakan barang dan kategori terstruktur.',
          role: 'Full-Stack Developer',
          deliverables: 'Dashboard Inventaris, Halaman Manajemen Inventaris, Halaman Kategori, REST API'
        }
      }
    ],
    organizations: [
      {
        id: 'org-sga',
        name: 'STUDENT GOVERNMENT ASSOCIATION (SGA) – CAKRAWALA UNIVERSITY',
        shortName: 'SGA Cakrawala University',
        role: 'Sekretaris Jenderal',
        period: 'Februari 2026 – Sekarang · Jakarta, Indonesia',
        accent: '#E64827',
        overview: 'Menjabat sebagai Sekretaris Jenderal yang mengawasi administrasi organisasi, dokumentasi tata kelola, dan koordinasi di tujuh divisi untuk mendukung operasional organisasi yang efektif.',
        responsibilities: [
          'Administrasi Organisasi: Mengelola surat-menyurat resmi, agenda rapat, dan dokumentasi organisasi untuk menjaga proses administrasi tetap terstruktur.',
          'Tata Kelola & Dokumentasi: Menyusun notulen rapat, laporan kegiatan, dan regulasi internal guna mendukung akuntabilitas dan pengambilan keputusan.',
          'Koordinasi Internal: Mengoordinasikan jadwal, komunikasi, dan kebutuhan administrasi antar divisi serta pemangku kepentingan.',
          'Manajemen Dokumen: Menstandarkan alur dokumentasi dan sistem arsip untuk meningkatkan aksesibilitas dan konsistensi informasi.'
        ],
        link: 'https://www.instagram.com/sga.cakrawala/',
        linkLabel: 'Kunjungi SGA Cakrawala University'
      },
      {
        id: 'org-dpm',
        name: 'DPM SV IPB',
        shortName: 'DPM SV IPB',
        role: 'Anggota Hubungan Eksternal',
        period: '2022 – 2023 · Bogor, Indonesia',
        accent: '#2563EB',
        overview: 'Berkontribusi di bidang hubungan eksternal melalui publikasi digital, komunikasi visual, dan pengelolaan media organisasi untuk memperkuat keterlibatan publik.',
        responsibilities: [
          'Manajemen Media Sosial: Mengelola perencanaan konten, desain feed, dan publikasi lintas platform untuk menjaga komunikasi organisasi yang konsisten.',
          'Pengembangan Konten Visual: Merancang materi promosi, poster, dan publikasi digital untuk program serta acara organisasi.',
          'Publikasi & Dokumentasi: Mengoordinasikan kebutuhan publikasi dan dokumentasi untuk kegiatan internal maupun eksternal.',
          'Kolaborasi Lintas Divisi: Bekerja sama dengan panitia dan divisi lain untuk mendukung komunikasi acara dan keterlibatan stakeholder.'
        ],
        link: 'https://www.instagram.com/dpmsvipb/',
        linkLabel: 'Kunjungi DPM SV IPB'
      },
      {
        id: 'org-taxcenter',
        name: 'TAX CENTER SV IPB',
        shortName: 'Tax Center SV IPB',
        role: 'Wakil Kepala Divisi PHDD',
        period: '2022 – 2023 · Bogor, Indonesia',
        accent: '#10B981',
        overview: 'Mendukung pengelolaan divisi dan inisiatif hubungan masyarakat melalui publikasi digital, komunikasi stakeholder, dan dokumentasi organisasi di Tax Center SV IPB.',
        responsibilities: [
          'Manajemen Divisi: Mendukung operasional Divisi PHDD serta mengoordinasikan aktivitas dan tanggung jawab internal.',
          'Hubungan Internal & Eksternal: Memimpin inisiatif komunikasi melalui Subdivisi Internal–Eksternal bersama unit kampus dan mitra eksternal.',
          'Humas Acara: Bertugas sebagai Staf Hubungan Masyarakat pada SV IPB Tax Seminar 2023 untuk promosi dan komunikasi stakeholder.',
          'Manajemen Dokumentasi: Menyusun dokumentasi dan arsip informasi terorganisir guna mendukung evaluasi dan publikasi mendatang.'
        ],
        link: 'https://www.instagram.com/taxcentersvipb/',
        linkLabel: 'Kunjungi Tax Center SV IPB'
      },
      {
        id: 'org-bfaf',
        name: 'BOGOR FILM AND ART FESTIVAL',
        shortName: 'Bogor Film & Art Festival',
        role: 'Anggota Divisi Dekorasi & Desain (DDB)',
        period: '2022 · Bogor, Indonesia',
        accent: '#7C3AED',
        overview: 'Berkontribusi dalam pengembangan visual festival dan dekorasi lokasi dengan menerjemahkan konsep acara ke dalam tata ruang yang kohesif.',
        responsibilities: [
          'Pengembangan Konsep: Mengembangkan konsep dekorasi yang selaras dengan tema dan arah visual festival.',
          'Tata Visual & Ruang: Mengelola tata letak dekorasi, pemilihan material, dan komposisi visual untuk menciptakan ruang acara yang menyatu.',
          'Kolaborasi Tim: Berkoordinasi dengan tim lintas divisi agar rencana dekorasi selaras dengan kebutuhan teknis dan alur acara.',
          'Eksekusi Lapangan: Menangani tantangan teknis dan desain selama implementasi untuk menjaga konsistensi visual.'
        ],
        link: 'https://www.instagram.com/brieff_id/',
        linkLabel: 'Kunjungi Bogor Film and Art Festival'
      },
      {
        id: 'org-pemira',
        name: 'PEMIRA SV IPB',
        shortName: 'PEMIRA SV IPB',
        role: 'Anggota Divisi PHDD',
        period: '2022 · Bogor, Indonesia',
        accent: '#F59E0B',
        overview: 'Berkontribusi pada komunikasi dan publikasi pemilihan mahasiswa melalui pengembangan konten digital, humas, dan penyebaran informasi pemilu.',
        responsibilities: [
          'Komunikasi Publik: Mengelola publikasi informasi di berbagai platform untuk mendukung pembaruan pemilu yang transparan dan tepat waktu.',
          'Produksi Konten Digital: Membuat desain grafis, dokumentasi foto, dan konten video untuk meningkatkan partisipasi mahasiswa.',
          'Koordinasi Stakeholder: Mengoordinasikan komunikasi dengan panitia, kandidat, dan pemangku kepentingan terkait.',
          'Partisipasi Organisasi: Mengikuti rapat, dengar pendapat, dan diskusi strategis guna mendukung proses pemilu yang transparan.'
        ],
        link: 'https://www.instagram.com/pemiravokasiipb/',
        linkLabel: 'Kunjungi PEMIRA SV IPB'
      },
      {
        id: 'org-rumahqueque',
        name: 'RUMAH QUE QUE',
        shortName: 'Rumah Que Que',
        role: 'Staf Kreatif (Copywriter, Scriptwriter, Desainer Grafis & Pengiklan)',
        period: 'Agustus 2023 – Desember 2023 · Indonesia',
        accent: '#EC4899',
        overview: 'Berkontribusi dalam pengembangan konten kreatif dan komunikasi promosi melalui copywriting, scriptwriting, desain grafis, dan periklanan.',
        responsibilities: [
          'Copywriting & Pengembangan Konten: Menyusun konten tertulis untuk menyampaikan pesan organisasi dan mendukung kegiatan promosi.',
          'Scriptwriting: Menyiapkan naskah dan konsep kreatif untuk konten digital dan materi promosi.',
          'Desain Grafis: Membuat materi visual guna memperkuat penyajian konten dan menjaga komunikasi tetap menarik.',
          'Periklanan & Promosi: Mendukung kegiatan promosi melalui konten iklan kreatif dan komunikasi digital.'
        ],
        link: 'https://www.instagram.com/rumahqueque/',
        linkLabel: 'Kunjungi Rumah Que Que'
      },
      {
        id: 'org-zitism',
        name: 'ZILLENIAL CREATIVITY JOURNALISM',
        shortName: 'Zillenial Creativity Journalism',
        role: 'Sekretaris',
        period: 'Agustus 2023 – Desember 2023 · Indonesia',
        accent: '#0EA5E9',
        overview: 'Mendukung administrasi dan operasional kesekretariatan organisasi dengan mengelola dokumentasi, surat-menyurat, dan koordinasi administrasi.',
        responsibilities: [
          'Manajemen Administrasi: Mengelola tugas administrasi organisasi dan menjaga arsip tetap terstruktur.',
          'Dokumentasi & Pencatatan: Menyiapkan dan menata notulen rapat, surat-menyurat, serta dokumen organisasi terkait.',
          'Koordinasi Internal: Mendukung komunikasi dan distribusi informasi di antara anggota organisasi.',
          'Dukungan Organisasi: Membantu persiapan administrasi dan dokumentasi untuk berbagai kegiatan organisasi.'
        ],
        link: 'https://www.instagram.com/newsventure/',
        linkLabel: 'Kunjungi Zillenial Creativity Journalism'
      },
      {
        id: 'org-mpkmb',
        name: 'MASA PENGENALAN KAMPUS MAHASISWA BARU – SEKOLAH VOKASI IPB',
        shortName: 'MPKMB SV IPB',
        role: 'Sekretaris & Bendahara Divisi Humas',
        period: 'Mei 2023 – September 2023 · Bogor, Indonesia',
        accent: '#14B8A6',
        overview: 'Mendukung operasional hubungan masyarakat pada program pengenalan kampus melalui koordinasi administrasi, pencatatan keuangan, dan dukungan komunikasi mahasiswa baru.',
        responsibilities: [
          'Administrasi Humas: Mengelola dokumentasi administrasi dan surat-menyurat untuk mendukung aktivitas humas.',
          'Administrasi Keuangan: Membantu pencatatan anggaran dan administrasi keuangan kebutuhan divisi.',
          'Koordinasi Komunikasi: Mendukung distribusi informasi dan komunikasi antar panitia serta stakeholder terkait.',
          'Dukungan Acara: Berkontribusi dalam persiapan dan koordinasi aktivitas humas selama program pengenalan kampus.'
        ],
        link: 'https://www.instagram.com/mpkmbsvipb/',
        linkLabel: 'Kunjungi MPKMB SV IPB'
      },
      {
        id: 'org-fbn',
        name: 'FESTIVAL BUDAYA NUSANTARA 2023',
        shortName: 'Festival Budaya Nusantara',
        role: 'Staf Publikasi, Desain & Dokumentasi',
        period: 'Januari 2023 – Juni 2023 · Bogor, Indonesia',
        accent: '#D97706',
        overview: 'Berkontribusi dalam komunikasi dan presentasi visual festival melalui perencanaan publikasi, desain grafis, dan dokumentasi acara.',
        responsibilities: [
          'Manajemen Publikasi & Informasi: Mendukung persiapan dan distribusi informasi festival di berbagai platform komunikasi.',
          'Desain Grafis: Mengembangkan materi visual untuk mempromosikan kegiatan festival dan menyampaikan informasi acara.',
          'Dokumentasi Acara: Mendukung dokumentasi foto dan visual untuk mengabadikan kegiatan festival.',
          'Kolaborasi Tim Kreatif: Mengoordinasikan kebutuhan publikasi dan dokumentasi dengan divisi kepanitiaan lain.'
        ],
        link: 'https://www.instagram.com/svipb_festivalbudaya/',
        linkLabel: 'Kunjungi Festival Budaya Nusantara'
      },
      {
        id: 'org-purwasari',
        name: 'DESA PURWASARI, DRAMAGA',
        shortName: 'Desa Purwasari',
        role: 'Staf Hubungan Masyarakat',
        period: 'Januari 2023 – Maret 2023 · Bogor, Indonesia',
        accent: '#16A34A',
        overview: 'Berkontribusi pada kegiatan humas dengan mendukung komunikasi dan penyebaran informasi antara tim pelaksana dan masyarakat setempat.',
        responsibilities: [
          'Komunikasi Masyarakat: Mendukung komunikasi dengan pemangku kepentingan lokal dan warga selama program berlangsung.',
          'Penyebaran Informasi: Membantu mendistribusikan informasi penting untuk mendukung kesadaran dan komunikasi masyarakat.',
          'Koordinasi Humas: Mengoordinasikan kebutuhan komunikasi bersama tim pelaksana agar kegiatan berjalan lancar.',
          'Dukungan Kegiatan: Membantu persiapan dan koordinasi terkait kehumasan selama pelaksanaan program.'
        ],
        link: 'https://www.instagram.com/desa.purwasari.dramaga/',
        linkLabel: 'Kunjungi Kegiatan Desa Purwasari'
      },
      {
        id: 'org-legislative',
        name: 'LEGISLATIVE SCHOOL',
        shortName: 'Legislative School',
        role: 'Badan Eksternal & Komisi Pengawas',
        period: 'September 2022 · Bogor, Indonesia',
        accent: '#4F46E5',
        overview: 'Mengikuti program pembelajaran legislatif yang berfokus pada tata kelola kelembagaan, hubungan eksternal, dan fungsi pengawasan di lingkungan perwakilan mahasiswa.',
        responsibilities: [
          'Pembelajaran Legislatif: Mendalami fungsi legislatif, struktur kelembagaan, dan praktik tata kelola mahasiswa.',
          'Hubungan Eksternal: Mengeksplorasi praktik komunikasi dan koordinasi yang melibatkan pihak eksternal.',
          'Fungsi Pengawasan: Mempelajari pengawasan organisasi, akuntabilitas, dan peran badan pengawas.',
          'Pemahaman Kelembagaan: Membangun dasar pengetahuan mengenai representasi mahasiswa dan proses tata kelola.'
        ],
        link: 'https://www.instagram.com/legislativeschool/',
        linkLabel: 'Kunjungi Legislative School'
      }
    ],
    educations: [
      {
        id: 'edu-cakrawala',
        badge: '01 EDU',
        credentialLabel: 'KREDENSIAL UNIVERSITAS',
        institution: 'Cakrawala University',
        degree: 'Sarjana Teknologi Sistem Informasi',
        locationPeriod: 'Jakarta, Indonesia · Maret 2025 – Sekarang',
        accent: '#E64827',
        summary: 'Sedang menempuh pendidikan Sarjana Teknologi Sistem Informasi dengan IPK kumulatif 3.95/4.00. Mengembangkan kemampuan sistem informasi, pemecahan masalah berbasis teknologi, dan pengembangan solusi digital.',
        highlightsTitle: 'Pencapaian Akademik',
        highlights: [
          'IPK Semester 1: 4.00 / 4.00',
          'IPK Semester 2: 4.00 / 4.00',
          'IPK Semester 3: 3.83 / 4.00'
        ],
        extraTitle: 'Fokus Akademik',
        extraItems: [
          'Sistem Informasi & Teknologi',
          'Desain UI/UX & Pengembangan Berpusat Pengguna',
          'Pengembangan Aplikasi Web',
          'Analisis Sistem & Manajemen Proyek'
        ]
      },
      {
        id: 'edu-ipb',
        badge: '02 EDU',
        credentialLabel: 'KREDENSIAL PENDIDIKAN VOKASI',
        institution: 'Sekolah Vokasi IPB University',
        degree: 'Komunikasi Digital dan Media',
        locationPeriod: 'Bogor, Indonesia · 2022 – 2023',
        accent: '#2563EB',
        summary: 'Menempuh studi vokasi di bidang Komunikasi Digital dan Media, membangun fondasi kuat dalam produksi konten digital, strategi komunikasi, media visual, dan praktik multimedia.',
        highlightsTitle: 'Pencapaian Akademik',
        highlights: [
          'IPK Semester 1: 3.87 / 4.00',
          'IPK Semester 2: 3.95 / 4.00',
          'IPK Semester 3: 3.73 / 4.00'
        ],
        extraTitle: 'Fokus Akademik',
        extraItems: [
          'Komunikasi Digital',
          'Produksi Media & Konten',
          'Komunikasi Visual',
          'Pengembangan Multimedia'
        ]
      }
    ]
  }
};