/*
 * Portfolio content for Ayu Pramadita Dewi.
 * Sources: Notion portfolio export + CV (2026). Edit here; main.js and case.js render it.
 * Stats and achievements come verbatim from the sources above - nothing invented.
 */
window.PORTFOLIO = {
  meta: {
    name: "Ayu Pramadita",
    fullName: "Ayu Pramadita Dewi",
    role: "Quality Assurance Analyst · Business Analyst · Project Manager",
    kicker: "QA-led software delivery",
    tagline:
      "I bridge business needs and technology by combining business analysis, quality assurance, and project management. From gathering requirements and translating business processes into functional system specifications to ensuring software quality and coordinating project delivery, I work closely with stakeholders, designers, and developers to turn business ideas into reliable and effective digital solutions.",
    location: "Indonesia",
    email: "ayupramaditadewi@gmail.com",
    phone: "+62 851 7523 7072",
    phoneHref: "+6285175237072",
    linkedin: "https://www.linkedin.com/in/ayupramadita/",
    cv: "assets/Ayu_Pramadita_Dewi-CV.pdf",
  },

  stats: [
    { v: "4+", l: "years in software delivery" },
    { v: "11+", l: "products & projects tested" },
    { v: "20+", l: "modules tested at Jojonomic" },
    { v: "300+", l: "users on Space Apps" },
  ],

  about: [
    "I'm a technology professional with a background in Quality Assurance, Business Analysis, and Project Management, working across web and mobile product development. I bridge the gap between business stakeholders, designers, and developers — translating business needs into functional requirements, ensuring software quality, and supporting effective project delivery.",
    "Over the past four-plus years, I've contributed to a wide range of digital products and business applications across various domains, including AI-powered solutions, HRIS, ERP, Loan Management, Expense Management, Reimbursement, Office Booking, and other enterprise systems. My experience spans business requirements analysis, manual and API testing, UAT, test automation with Python Playwright, and performance testing with JMeter.",
    "Across every project, I focus on one thing: building reliable digital solutions that work as intended and deliver meaningful value to the business and its users.",
  ],

  pillars: [
    {
      code: "QA",
      title: "Quality Assurance",
      desc: "I design and execute manual and automated tests, identify and track defects, and verify fixes to ensure software functionality, reliability, and overall product quality.",
    },
    {
      code: "BA",
      title: "Business Analyst",
      desc: "I translate business needs and stakeholder requirements into clear BRDs, FSDs, and mapped workflows, providing development teams with well-defined functional specifications.",
    },
    {
      code: "PM",
      title: "Project Management",
      desc: "I coordinate development activities, manage backlogs and priorities, and align stakeholders to maintain project visibility, track progress, and support successful delivery.",
    },
  ],

  /* Home page, Services. Each row: what I do, and the output (rendered as
     chips). main.js numbers the rows by their order here. Facts from the
     CV/Notion export; "user approval" and "grooming" were added by the owner. */
  services: {
    items: [
      {
        title: "Requirements & documentation",
        text:
          "I gather requirements from users and stakeholders, analyze them, and translate the business needs into BRDs and FSDs, then coordinate the users' approval of both documents.",
        output: ["BRD", "FSD", "User approval"],
      },
      {
        title: "Business process & user flow mapping",
        text:
          "I turn business processes into workflow maps and user flows, working with Business Process Managers, UI/UX designers, and developers so design and build start from the same picture.",
        output: ["Workflow maps", "User flows"],
      },
      {
        title: "Sprint & delivery coordination",
        text:
          "I groom and prioritize the backlog, coordinate sprint planning, and track progress, timeline, and risks. I keep stakeholders, analysts, designers, and developers aligned and clear blockers as they appear.",
        output: ["Groomed backlog", "Sprint plan", "Timeline & risk status"],
      },
      {
        title: "Test design & manual testing",
        text:
          "From the requirements I write the test plan, cases, and scripts, then run them by hand across every user role on web and mobile: smoke, functional, regression, exploratory, and UI/UX testing. Each defect is logged in Jira and retested until the fix is verified.",
        output: ["Test plan", "Test cases", "Defect log"],
      },
      {
        title: "Automation, API & performance testing",
        text:
          "I build Python Playwright suites for the smoke and regression runs that protect critical flows, test APIs with Postman, check API documentation against Swagger, and load- and stress-test with JMeter.",
        output: ["Playwright suites", "API validation", "Load test results"],
      },
      {
        title: "UAT & release validation",
        text:
          "I coordinate UAT with users and stakeholders, check every implemented feature against its business requirement, and run sanity and regression testing before each production deployment. After release, I help investigate production issues.",
        output: ["UAT feedback", "Execution report", "Release validation"],
      },
    ],
  },

  /* Home page, second block of Services: one feature from request to release,
     shown as four joined cards. Numbers are added by main.js. */
  process: [
    {
      title: "Business & Requirements",
      items: [
        "Requirements gathering from users and stakeholders",
        "Business process and workflow mapping",
        "BRD and FSD preparation",
        "Requirements review and stakeholder approval",
      ],
    },
    {
      title: "Scope & Planning",
      items: [
        "Backlog grooming and sprint planning",
        "Test planning and test case preparation",
        "Timeline tracking, risk assessment, and blocker management",
      ],
    },
    {
      title: "Development & Testing",
      items: [
        "Manual, API, and performance testing",
        "Playwright-based smoke and regression testing",
        "Defect tracking, verification, and retesting",
      ],
    },
    {
      title: "Release & Continuous Improvement",
      items: [
        "UAT coordination with users and stakeholders",
        "Pre-deployment sanity and regression testing",
        "Production issue investigation and follow-up",
      ],
    },
  ],

  skills: [
    {
      group: "QA - Manual",
      items: [
        "Functional, smoke, regression & exploratory testing",
        "UI/UX & cross-platform validation",
        "User Acceptance Testing (UAT)",
        "Test plans & test case design",
        "Defect identification, tracking & reporting",
        "Production issue investigation",
        "Release validation",
      ],
    },
    {
      group: "QA - Automation & API",
      items: [
        "Python Playwright (smoke & regression)",
        "API testing & validation - Postman",
        "API documentation checks - Swagger",
        "Performance testing - JMeter",
        "Data validation & integration testing",
      ],
    },
    {
      group: "Business Analysis",
      items: [
        "Requirements gathering & analysis",
        "BRD & FSD preparation",
        "Business process & workflow definition",
        "Stakeholder communication",
        "System design with UI/UX teams",
      ],
    },
    {
      group: "Project Management",
      items: [
        "Sprint coordination & monitoring",
        "Backlog management & prioritization",
        "Progress tracking & reporting",
        "Timeline & deliverable monitoring",
        "Risk & issue identification",
        "Stakeholder coordination",
      ],
    },
  ],

  tools: [
    "Jira", "Postman", "Swagger", "JMeter", "Python Playwright", "GitHub",
    "AWS", "DynamoDB", "Cyberduck", "Microsoft Office", "Google Workspace", "OpenCode",
  ],

  /* Newest first (main.js also sorts by year before rendering). "img" is the
     certificate image (files added by the owner): the card thumbnail and the
     preview. A certificate without an image gets a text-only card. */
  certs: [
    { t: "ASEAN DSE 2023 Enablement Session - SAP Analytics Cloud", y: "2023", img: "assets/img/SAP certified.jpg" },
    { t: "Implementor Associate Certified - Officeless Operating System", y: "2022", img: "assets/img/OOS certified.jpg" },
    { t: "Microsoft Office Desktop Application Certified", y: "2021", id: "21UBC12074540", img: "assets/img/Microsoft certified.jpg" },
  ],

  /* Newest first: main.js sorts by the latest year in "period" before rendering.
     Works without a period (only where the sources don't state one) come after
     the dated ones, in the order written here. */
  works: [
    {
      id: "space-apps",
      kind: "Product",
      title: "Space Apps",
      client: "Salt Indonesia (internal)",
      roles: ["QA", "PM", "BA"],
      period: "2024",
      blurb:
        "Integrated employee productivity platform - attendance, OKR & performance review, sales projects, IT assets, employee self-service, and LMS integration. I tested every module end to end and ran delivery as acting PM.",
      img: "assets/img/space-apps-dashboard.jpg",
      alt: "Space Apps employee dashboard",
    },
    {
      id: "plancope",
      kind: "Product",
      title: "Plancope",
      client: "Internal tool (self-initiated)",
      roles: ["Design", "Development", "QA"],
      period: "2026",
      blurb:
        "Development progress tracker I designed and built to replace my Excel monitoring workflow - dashboard, meetings with action items, notes board, and two-way Excel import/export.",
      img: "assets/img/plancope-dashboard.png",
      alt: "Plancope development tracking dashboard",
    },
    {
      id: "glabs",
      kind: "Product",
      title: "GLabs",
      client: "Salt Indonesia (internal)",
      roles: ["QA", "BA"],
      period: "2026",
      blurb:
        "Internal QA platform for test management and defect tracking, with a web dashboard and Chrome extension wired into SharePoint and Microsoft Graph API.",
      img: "assets/img/glabs.png",
      alt: "GLabs test management dashboard",
    },
    {
      id: "jiwara",
      kind: "Product",
      title: "Jiwara.ai",
      client: "AI product",
      roles: ["QA"],
      period: "2026",
      blurb:
        "AI agent marketplace where users delegate tasks to role-based AI assistants (AIMates) under a subscription and credit model.",
      img: "assets/img/jiwara.png",
      alt: "Jiwara.ai AI agent marketplace",
    },
    {
      id: "simpul",
      kind: "Product",
      title: "Simpul.ai",
      client: "AI product",
      roles: ["QA"],
      period: "2026",
      blurb:
        "Enterprise AI infrastructure: a single API gateway to multiple AI model providers, with governance, cost control, observability, and IDR billing.",
      img: "assets/img/simpul.png",
      alt: "Simpul.ai enterprise AI platform",
    },
    {
      id: "galaxy",
      kind: "Product",
      title: "Galaxy System",
      client: "Salt Indonesia (internal)",
      roles: ["QA", "PM", "BA"],
      period: "2026",
      blurb:
        "Centralized employee portal that consolidates internal applications into one responsive access point for the whole organization.",
      img: "assets/img/galaxy-portal-1.jpg",
      alt: "Galaxy System employee portal home screen",
      fit: "contain",
    },
    {
      id: "salt-group",
      kind: "Product",
      title: "Salt Indonesia Group Website",
      client: "SALT.ID ecosystem",
      roles: ["QA", "PM"],
      period: "",
      blurb:
        "Company profile website for the Salt Indonesia ecosystem - SALT.ID, Youibot, Optiron, Geekz, Zerotrust, and Padbot - across six brand pages.",
      img: "assets/img/salt-web.jpg",
      alt: "Salt Indonesia group website",
    },
    {
      id: "hse",
      kind: "Project",
      title: "HSE Management System",
      client: "PT Riung Mitra Lestari",
      roles: ["QA"],
      period: "",
      blurb:
        "Safety management platform for reporting incidents, tracking corrective actions, and monitoring safety performance in real time on web and mobile.",
      logo: "assets/img/logos/riung.png",
      alt: "PT Riung Mitra Lestari logo",
    },
    {
      id: "recruitment",
      kind: "Project",
      title: "Recruitment System",
      client: "Sinarmas Mining",
      roles: ["QA"],
      period: "",
      blurb:
        "End-to-end recruitment platform: a candidate portal and an HR admin dashboard covering application through contract signing.",
      logo: "assets/img/logos/sinarmas-mining.png",
      alt: "Sinarmas Mining logo",
    },
    {
      id: "expense",
      kind: "Project",
      title: "Expense Management System",
      client: "PT Geo Dipa Energi (Persero)",
      roles: ["QA"],
      period: "",
      blurb:
        "Employee expense reimbursement and financial approval system, from claim submission through multi-level finance approval.",
      logo: "assets/img/logos/geodipa.png",
      alt: "PT Geo Dipa Energi (Persero) logo",
    },
    {
      id: "booking",
      kind: "Project",
      title: "Office Booking System",
      client: "FWD Insurance",
      roles: ["QA"],
      period: "",
      blurb:
        "Hybrid-work booking system for workstations and meeting rooms, with QR/barcode check-in for accurate occupancy tracking.",
      logo: "assets/img/logos/fwd.svg",
      alt: "FWD Insurance logo",
    },
    {
      id: "ims",
      kind: "Project",
      title: "Integrated Management System",
      client: "PT Riung Mitra Lestari",
      roles: ["QA"],
      period: "",
      blurb:
        "Audit and document management platform covering the document lifecycle from creation to approval, with compliance controls.",
      logo: "assets/img/logos/riung.png",
      alt: "PT Riung Mitra Lestari logo",
    },
  ],

  workMore:
    "…plus more client projects I've handled along the way. Happy to walk through the details in a chat.",

  experience: [
    {
      org: "PT Ako Media Asia (Salt Indonesia)",
      role: "Quality Assurance Analyst · Business Analyst · Project Manager",
      period: "Aug 2023 - Present",
      place: "Jakarta",
      points: [
        /* The first three points are what the timeline shows by default;
           "Show All" expands the rest. */
        "Designed, developed, and executed manual and automated test cases for web and mobile applications, covering smoke, functional, regression, exploratory, and UI/UX testing.",
        "Gathered and analyzed business requirements from users and stakeholders, translating business needs into functional specifications and system requirements.",
        "Coordinated development across cross-functional teams - monitoring progress, managing backlogs, and facilitating communication between stakeholders, analysts, designers, and developers to align priorities and resolve blockers.",
        "Prepared and maintained BRDs, FSDs, and system documentation; collaborated with Business Process Managers, UI/UX designers, and developers to define workflows and refine system designs.",
        "Conducted API and performance testing with Postman, Swagger, and JMeter; performed data validation across interconnected modules and worked with developers to investigate defects.",
        "Coordinated UAT with users and stakeholders, validated implemented features against business requirements, and supported production issue investigations.",
        "Prepared test documentation, execution reports, user guides, and system demonstrations; ran pre-release sanity and regression testing before every production deployment.",
      ],
    },
    {
      org: "Jojonomic Indonesia",
      role: "Quality Assurance",
      period: "Apr 2022 - Jul 2023",
      place: "Jakarta",
      points: [
        /* First three show by default; "Show All" expands the rest. */
        "Designed and executed test scenarios for 20+ interconnected web & mobile modules.",
        "Conducted UAT sessions with clients, gathering feedback and validating business requirements.",
        "Managed data operations using AWS, DynamoDB, and Cyberduck to support testing processes.",
        "Performed manual testing, ensuring system reliability across platforms.",
        "Improved application workflows by proposing UX enhancements without altering core logic.",
        "Documented test results, issues, and quality metrics, providing clear, actionable feedback to development teams and stakeholders.",
        "Supported both Agile and Waterfall software development methodologies, adapting QA processes based on project needs.",
      ],
    },
    {
      org: "Internships",
      role: "UI/UX · QA support · Digital marketing",
      period: "Feb 2019 - Aug 2021",
      place: "",
      points: [
        "The Platinum Skills (Jun 2021 - Aug 2021): UI/UX prototyping & BPMN modeling.",
        "PT Telkom Akses (Jul 2019 - Nov 2019): Data Entry & QA Support.",
        "CV Tunas Abadi (Feb 2019 - Jun 2019): Digital Marketing.",
      ],
    },
  ],

  education: [
    { school: "Brawijaya University", deg: "S.Kom., Information System", period: "Aug 2020 - Jan 2022", gpa: "3.79 / 4.00" },
    { school: "Brawijaya University", deg: "A.Md., Business Digital & E-Commerce", period: "Sep 2017 - Jul 2020", gpa: "3.90 / 4.00" },
  ],

  learning: [
    { area: "QA", text: "Test automation, API testing, AI-assisted testing, and emerging QA tooling." },
    { area: "BA", text: "AI-driven business solutions, system analysis, and business process optimization." },
    { area: "PM", text: "Agile planning, backlog management, and stakeholder collaboration." },
    { area: "AI", text: "AI agents and their practical use in business processes and software development." },
  ],
};

/* Case study pages. Rendered by case.js into the thin <id>.html shells. */
window.PORTFOLIO.pages = {
  "space-apps": {
    kind: "Product",
    title: "Space Apps",
    subtitle: "Employee productivity platform - Salt Indonesia",
    roles: ["Quality Assurance", "Project Manager", "Business Analyst"],
    meta: [
      ["Client", "Salt Indonesia (internal)"],
      ["Period", "2024"],
      ["Platform", "Web"],
      ["Status", "In production, 300+ internal users"],
    ],
    intro: [
      "Space Apps unifies Salt Indonesia's internal operations in one platform: attendance tracking, OKR and performance review, project management for the sales team, IT asset management, employee self-service, and an LMS dashboard connected to an external learning system.",
      "I owned quality across all of it - validating cross-feature workflows, data consistency, and synchronization with external systems - while also coordinating sprints and stakeholder communication as acting PM and supporting requirement gathering and user flow mapping as BA.",
    ],
    sections: [
      {
        h: "Test scope",
        list: [
          "Attendance - real-time clock-in/out, shift configurations, attendance summaries",
          "OKR & performance review - goal creation, scoring logic, multi-level approvals",
          "Sales project management - project creation, task assignment, status tracking",
          "IT asset management - asset assignment, lifecycle, reporting accuracy",
          "Employee self-service - request submission, approval hierarchy, feedback",
          "LMS integration - course progress, completion rates, and certificates synced from the external LMS",
          "Regression & integration testing after every sprint",
        ],
      },
      {
        h: "What I did",
        list: [
          "Designed and executed test plans, cases, and scripts from functional and technical requirements.",
          "Tested every module manually, across all user roles.",
          "Ran regression after every development drop to protect existing functionality.",
          "Validated cross-module workflows and data synchronization between integrated systems.",
          "Built and maintained Python Playwright automation for smoke and regression testing of critical user flows.",
          "Load- and stress-tested the attendance system with JMeter and validated response times.",
          "Logged, tracked, and retested defects to full resolution in Jira.",
          "Supported UAT sessions and folded end-user feedback back into fixes.",
          "Coordinated development planning, backlog prioritization, and stakeholder communication as acting PM.",
          "Documented requirements, user stories, and workflows as BA.",
        ],
      },
    ],
    highlights: [
      "Delivered a stable multi-module platform serving 300+ internal users.",
      "Reduced critical production defects by catching issues early through rigorous regression testing.",
      "Improved release confidence with automated smoke and regression suites in Python Playwright.",
      "Validated clean synchronization between internal modules and the external LMS.",
    ],
    images: [
      { src: "assets/img/space-apps-dashboard.jpg", alt: "Space Apps dashboard", caption: "Employee dashboard" },
      { src: "assets/img/space-apps-login.png", alt: "Space Apps login screen", caption: "Sign-in flow" },
      { src: "assets/img/space-apps-icons.png", alt: "New icon set for the employee view", caption: "Employee-view icon set" },
    ],
    tools: ["Jira", "Microsoft Excel", "Postman", "Swagger", "Python Playwright", "JMeter", "Microsoft Teams", "Microsoft Office"],
    next: "plancope",
  },

  "plancope": {
    kind: "Product",
    title: "Plancope",
    subtitle: "Development progress tracker - self-initiated internal tool",
    roles: ["Product Design", "Development", "Quality Assurance"],
    link: {
      label: "Live demo",
      url: "https://ayupramadita.github.io/plancope-app/",
      hint: "demo / demo123",
    },
    meta: [
      ["Client", "Internal tool (self-initiated)"],
      ["Period", "2026"],
      ["Platform", "Web (Google Apps Script)"],
      ["Status", "Live - personal instance used daily, public demo with sample data"],
    ],
    intro: [
      "Plancope is a development-tracking dashboard I designed and built to replace the Excel spreadsheet I used to monitor software development progress. It keeps features, change requests, and fixes from every application in one place - with release targets, deploy dates, a status workflow, meeting records, and quick sticky notes - so status reporting no longer means juggling pivot tables.",
      "I shaped the data model and the interface to mirror the spreadsheet workflow I already knew, then grew the tool through iterative change rounds: dashboards, filtering, two-way Excel import/export, meeting records with action items, and a notes board - shipping each round and verifying it with automated browser checks.",
    ],
    sections: [
      {
        h: "What it does",
        list: [
          "Developments tracker - features across 6 applications with type (Bug / CR / Improvement / New), release target, deploy date, and a status workflow from Backlog to Done",
          "Excel-compatible - import rows from the legacy spreadsheet and export the live tracker back to .xlsx with one click",
          "Dashboard - status distribution, progress per application, breakdown by type, upcoming & overdue items, recent deployments, and open meeting action items",
          "Meetings - attendees, rich-text notes (bold, italic, bullet & numbered lists), and checkable action items that surface on the dashboard until they are done",
          "Notes board - color-coded sticky notes with a rich text editor, previews with smart clamping, and full detail pages",
          "Applications & users - master data with pagination, behind login sessions with role-based access",
          "Search, combined filters, date-range filtering, per-column sorting, page-size control, hover tooltips for long text, and consistent detail views",
        ],
      },
      {
        h: "How it's built",
        list: [
          "Node.js + Express REST API with JSON file storage - no database setup, easy to self-host",
          "Deployed on Google Apps Script - the same API surface ported 1:1, JSON data on Google Drive, always on with no server to maintain",
          "Vanilla JavaScript single-page app with hash routing - no build step, loads instantly",
          "Every rendered note goes through an HTML sanitizer, so the rich text editor can never inject markup",
          "ExcelJS powers the .xlsx import template and one-click export",
          "Cookie-based sessions with hashed passwords and role handling",
          "Each change round is verified with Playwright browser checks - measured rendering, computed styles, and end-to-end form flows - then committed to Git so code and data stay backed up",
        ],
      },
      {
        h: "Design approach",
        list: [
          "Column layout, fixed widths, and terminology mirror the Excel sheet it replaced, so moving over needed no adjustment",
          "Information density without clutter - clamped previews, hover tooltips, and full text on demand",
          "Same column grid across list and detail pages, so eye movement stays predictable",
        ],
      },
    ],
    /* slider: true shows these as an auto-advancing slider (5s per screen). */
    slider: true,
    images: [
      { src: "assets/img/plancope-dashboard.png", alt: "Plancope dashboard with status distribution and progress per application", caption: "Dashboard - status distribution, per-application progress, upcoming & overdue" },
      { src: "assets/img/plancope-developments.png", alt: "Plancope developments table with filters and Excel export", caption: "Developments - searchable, filterable tracker" },
      { src: "assets/img/plancope-meeting.png", alt: "Plancope meeting detail with rich text notes", caption: "Meetings - rich text notes and action items" },
      { src: "assets/img/plancope-notes.png", alt: "Plancope notes board with color-coded sticky notes", caption: "Notes - color-coded sticky notes board" },
    ],
    highlights: [
      "Replaced a manual Excel monitoring workflow with a live dashboard that surfaces progress at a glance.",
      "Kept Excel compatibility both ways - import the legacy data, export the tracker for stakeholders.",
      "Shipped through iterative change rounds, each verified with automated Playwright checks.",
      "Self-hosted on Node.js with file-based storage and Git-backed data - no infrastructure cost.",
      "Runs live on Google Apps Script with a public demo on GitHub Pages, backed by automated API tests.",
    ],
    tools: ["Node.js", "Express", "Vanilla JavaScript", "ExcelJS", "Playwright", "Git"],
    next: "glabs",
  },

  "glabs": {
    kind: "Product",
    title: "GLabs",
    subtitle: "QA management platform - Salt Indonesia",
    roles: ["Quality Assurance", "Business Analyst"],
    meta: [
      ["Client", "Salt Indonesia (internal)"],
      ["Period", "2026"],
      ["Platform", "Web + Chrome extension"],
    ],
    intro: [
      "GLabs is an internal software development and QA platform that centralizes test management and defect tracking: test plans, test case documentation, defect records, and testing progress for the whole development lifecycle.",
      "Its browser-based dashboard works together with a Chrome extension that brings testing activities closer to the applications being tested, and it integrates with Microsoft SharePoint and Microsoft Graph API so test data stays inside the organization's existing ecosystem.",
    ],
    sections: [
      {
        h: "Platform scope",
        list: [
          "Test management - centralized test planning and test case documentation",
          "Defect tracking - identification, documentation, and monitoring",
          "Testing efficiency - browser-based tools and the extension for in-app testing",
          "Team collaboration - shared visibility for QA engineers and developers",
          "Traceability - execution history linked to reported defects",
          "Integrations - SharePoint and Microsoft Graph API",
        ],
      },
    ],
    highlights: [
      "One centralized environment for test plans, cases, defects, and progress.",
      "The Chrome extension simplifies moving between the platform and the app under test.",
      "Defect traceability maintained end to end, from finding to fix.",
    ],
    images: [
      { src: "assets/img/glabs.png", alt: "GLabs test management dashboard", caption: "GLabs dashboard" },
    ],
    next: "jiwara",
  },

  "jiwara": {
    kind: "Product",
    title: "Jiwara.ai",
    subtitle: "AI agent marketplace",
    roles: ["Quality Assurance Analyst"],
    meta: [
      ["Client", "AI product"],
      ["Period", "2026"],
      ["Platform", "Web"],
    ],
    intro: [
      "Jiwara.ai is an AI agent marketplace where individuals, professionals, and businesses delegate tasks to specialized AI assistants called AIMates. Unlike chatbots that just respond, AIMates are task-oriented agents with predefined expertise, instructions, and workflows: users pick an agent, describe the task, and work with the output in an interactive environment.",
      "Use cases span business research, strategic planning, content creation, marketing, sales outreach, coding, QA testing, and customer support - organized into Everyday Agents and Professional Agents, with subscription and credit-based usage.",
    ],
    sections: [
      {
        h: "Test focus",
        list: [
          "Agent discovery and selection across Everyday and Professional categories",
          "Task workflows - providing requirements, running agents, and reviewing generated outputs",
          "Subscription and credit-based usage flows",
          "Output quality across use cases such as research, content, and coding",
        ],
      },
    ],
    highlights: [
      "Ready-to-use agents that work without prompt engineering or model building.",
      "Flexible subscription and credit model tested across usage scenarios.",
    ],
    images: [
      { src: "assets/img/jiwara.png", alt: "Jiwara.ai AI agent marketplace", caption: "Jiwara.ai platform" },
    ],
    tools: ["Jira", "GLabs", "Python Playwright"],
    next: "simpul",
  },

  "simpul": {
    kind: "Product",
    title: "Simpul.ai",
    subtitle: "Enterprise AI infrastructure platform",
    roles: ["Quality Assurance Analyst"],
    meta: [
      ["Client", "AI product"],
      ["Period", "2026"],
      ["Platform", "Web"],
    ],
    intro: [
      "Simpul.ai is an enterprise AI infrastructure platform: a unified connectivity layer that lets organizations access and manage multiple AI model providers through a single API gateway, instead of maintaining separate integrations with each provider.",
      "It is built for enterprise requirements - AI governance, security guardrails, intelligent routing with automatic fallback, cost management, observability, and dedicated development, staging, and production environments - with localized IDR billing and tax-compliant invoicing for Indonesian businesses.",
    ],
    sections: [
      {
        h: "Test focus",
        list: [
          "Model access and intelligent routing, including automatic fallback between providers",
          "Governance - access permissions, policies, and security guardrails",
          "Usage monitoring, analytics, and cost allocation across teams and projects",
          "Environment management across development, staging, and production",
          "IDR billing, tax invoices, and localized reporting",
        ],
      },
    ],
    highlights: [
      "One gateway for multiple AI providers, with governance and cost control on top.",
      "Enterprise billing localized for Indonesia - IDR pricing and compliant invoicing.",
    ],
    images: [
      { src: "assets/img/simpul.png", alt: "Simpul.ai enterprise AI platform", caption: "Simpul.ai platform" },
    ],
    tools: ["Jira", "GLabs", "Python Playwright"],
    next: "galaxy",
  },

  "galaxy": {
    kind: "Product",
    title: "Galaxy System",
    subtitle: "Centralized employee portal - Salt Indonesia",
    roles: ["Quality Assurance", "Project Manager", "Business Analyst"],
    meta: [
      ["Client", "Salt Indonesia (internal)"],
      ["Period", "2026"],
      ["Platform", "Web & mobile"],
    ],
    intro: [
      "Galaxy System is a centralized employee portal: one responsive, modern access point for navigating the company's internal applications. It consolidates multiple internal tools into a single interface so employees can reach the systems they need without hunting for links.",
      "I validated workflows, navigation between the integrated tools, and consistent performance across web and mobile - while also coordinating project activities and communication as acting PM, and mapping user flows as BA.",
    ],
    sections: [
      {
        h: "What I did",
        list: [
          "Validated system workflows and seamless navigation across the consolidated internal tools.",
          "Checked consistent performance and usability across web and mobile platforms.",
          "Coordinated activities, tracked development progress, and facilitated stakeholder communication as acting PM.",
          "Gathered requirements, clarified business needs, and mapped user flows as BA.",
        ],
      },
    ],
    highlights: [
      "One entry point for the organization's internal applications.",
      "Consistent navigation and experience across devices.",
    ],
    /* slider: true shows these as an auto-advancing slider (5s per screen). */
    slider: true,
    images: [
      {
        src: "assets/img/galaxy-portal-1.jpg",
        alt: "Galaxy System portal home: welcome message, quick links, and the start of the application catalogue",
        caption: "Portal home - greeting, quick links, and the start of the app catalogue",
      },
      {
        src: "assets/img/galaxy-portal-2.png",
        alt: "Galaxy System app catalogue: Leads to Invoice, Legal Application, and IT Service Management",
        caption: "Leads to Invoice, Legal, and IT Service Management apps",
      },
      {
        src: "assets/img/galaxy-portal-3.png",
        alt: "Galaxy System app catalogue: GA Office Facility, People Development, and Business Unit S&P",
        caption: "GA Office Facility, People Development, and Business Unit S&P apps",
      },
      {
        src: "assets/img/galaxy-portal-4.png",
        alt: "Galaxy System app catalogue: Business Unit S&P and Websites & Social Media links",
        caption: "Business Unit S&P apps and Websites & Social Media links",
      },
    ],
    tools: ["Jira", "Microsoft Excel", "Microsoft Teams", "BPMN", "Microsoft Word", "Microsoft PowerPoint"],
    next: "salt-group",
  },

  "salt-group": {
    kind: "Product",
    title: "Salt Indonesia Group Website",
    subtitle: "Company profile for the SALT.ID ecosystem",
    roles: ["Quality Assurance", "Project Manager"],
    meta: [
      ["Client", "SALT.ID, Youibot, Optiron, Geekz, Zerotrust, Padbot"],
      ["Platform", "Web - company profile"],
      ["Scope", "Full lifecycle, pre-launch to release"],
    ],
    intro: [
      "The Salt Indonesia Group Website is the centralized digital profile for the Salt Indonesia ecosystem - SALT.ID, Youibot Indonesia, Optiron, Geekz, Zerotrust, and Padbot Indonesia - presenting the group's vision and its work in automation, IT security, robotics, and digital innovation.",
      "I ran QA across the full build and coordinated timelines and stakeholder communication as acting PM, making sure design and functionality matched the corporate identity of six different brands.",
    ],
    sections: [
      {
        h: "Test scope",
        list: [
          "Homepage and navigation across the ecosystem",
          "Brand pages - correct branding, content accuracy, and working links for each entity",
          "Responsive layout, images, and functionality on desktop, tablet, and mobile",
          "Contact forms and CTAs - submission, field validation, button behavior",
          "UI/UX consistency - typography, color, and design elements per corporate identity",
          "Cross-browser compatibility on Chrome, Firefox, and Safari",
          "Static content review for every company description, service, and contact detail",
        ],
      },
      {
        h: "What I did",
        list: [
          "Designed and executed test plans, cases, and scripts from functional requirements.",
          "Tested all pages manually, including navigation and contact flows.",
          "Validated responsive behavior across devices and cross-browser consistency.",
          "Reviewed UI implementation against the corporate identity of each brand.",
          "Logged, tracked, and retested defects to resolution.",
          "Coordinated development timelines and stakeholder communication as acting PM.",
          "Ran pre-launch validation and gave feedback for continuous improvement.",
        ],
      },
    ],
    highlights: [
      "Delivered a fully functional, responsive, brand-aligned website on time.",
      "Improved site usability by refining navigation flow and layout hierarchy.",
      "Caught and resolved critical responsive design issues before public launch.",
    ],
    images: [
      { src: "assets/img/salt-web.jpg", alt: "Salt Indonesia group website", caption: "Group website" },
      { src: "assets/img/salt-geekz.jpg", alt: "Geekz brand page", caption: "Geekz" },
      { src: "assets/img/salt-zerotrust.jpg", alt: "Zerotrust brand page", caption: "Zerotrust" },
      { src: "assets/img/salt-padbot.jpg", alt: "Padbot Indonesia brand page", caption: "Padbot Indonesia" },
      { src: "assets/img/salt-youibot.jpg", alt: "Youibot Indonesia brand page", caption: "Youibot Indonesia" },
    ],
    tools: ["Figma", "Chrome DevTools", "Firefox", "Jira", "Microsoft Excel", "Microsoft Teams", "Python Playwright"],
    next: "hse",
  },

  "hse": {
    kind: "Project",
    title: "HSE Management System",
    subtitle: "Health, safety & environment platform",
    roles: ["Quality Assurance"],
    meta: [
      ["Client", "PT Riung Mitra Lestari"],
      ["Platform", "Web & mobile"],
      ["Focus", "Incident reporting, corrective actions, safety analytics"],
    ],
    intro: [
      "The HSE Management System helps PT Riung Mitra Lestari manage and monitor safety incidents across multiple sites: users report incidents, track corrective actions, and monitor safety performance in real time through web and mobile apps.",
      "As QA, I owned the product's stability, functionality, and user experience across both platforms - from test design to release regression.",
    ],
    sections: [
      {
        h: "What I did",
        list: [
          "Created and executed test cases from functional requirements.",
          "Performed manual testing and UI/UX validation on web and mobile.",
          "Validated core modules: incident reporting, corrective action tracking, user management, and the analytics dashboard.",
          "Ran exploratory and regression testing in each release cycle.",
          "Reported, tracked, and retested defects with the internal issue tracker.",
          "Collaborated with developers, product owners, and business users to clarify requirements and verify fixes.",
          "Supported UAT and prepared testing documentation and reports.",
        ],
      },
    ],
    highlights: [
      "All core HSE modules validated on both web and mobile.",
      "Smooth UAT with minimal high-severity defects reported by end users.",
      "Clearer bug reporting and communication flow between QA and development.",
      "Actionable UX feedback that improved navigation in the mobile app.",
    ],
    images: [],
    tools: ["Postman", "Officeless task management", "Google Sheets"],
    next: "recruitment",
  },

  "recruitment": {
    kind: "Project",
    title: "Recruitment System",
    subtitle: "Candidate portal & HR dashboard",
    roles: ["Quality Assurance"],
    meta: [
      ["Client", "Sinarmas Mining"],
      ["Platform", "Web"],
      ["Focus", "End-to-end recruitment workflow"],
    ],
    intro: [
      "The Recruitment System digitalizes recruitment for Sinarmas Mining with two components: a candidate portal for registering, applying, tracking status, and receiving updates, and an admin dashboard for HR to manage postings, review candidates, and move them through selection, negotiation, and contract signing.",
      "I validated the system end to end - application submission, shortlisting, interview scheduling, negotiation tracking, and contract generation - keeping data accurate and the experience consistent across both modules.",
    ],
    sections: [
      {
        h: "What I did",
        list: [
          "Designed and executed test plans, cases, and scripts from functional requirements.",
          "Tested both the candidate portal and the admin dashboard manually.",
          "Validated the full workflow from application to contract signing.",
          "Ran UI/UX validation for a consistent, user-friendly design.",
          "Supported UAT sessions with HR stakeholders on real business workflows.",
          "Performed exploratory and regression testing across releases.",
          "Logged and tracked defects to resolution and verified fixes with developers and product owners.",
        ],
      },
    ],
    highlights: [
      "End-to-end recruitment workflows validated, application through contract signing.",
      "Fewer UAT findings thanks to early defect detection in internal QA.",
      "Faster feedback cycles between QA and HR stakeholders.",
    ],
    images: [],
    tools: ["Officeless task management", "Google Sheets"],
    next: "expense",
  },

  "expense": {
    kind: "Project",
    title: "Expense Management System",
    subtitle: "Reimbursement & financial approval",
    roles: ["Quality Assurance"],
    meta: [
      ["Client", "PT Geo Dipa Energi (Persero)"],
      ["Platform", "Web application"],
      ["Focus", "Financial accuracy, approvals, reporting"],
    ],
    intro: [
      "The Expense Management System digitalizes employee expense reimbursement for PT Geo Dipa Energi (Persero): employees submit claims with supporting documents and track approval status, while finance and management review, validate, and authorize payments through an integrated admin dashboard.",
      "As QA, I focused on financial workflow accuracy - expense submission, approval routing, budget validation, and reporting - and data consistency across modules.",
    ],
    sections: [
      {
        h: "What I did",
        list: [
          "Designed and executed test plans and cases aligned to system requirements.",
          "Performed functional, regression, and integration testing across multiple user roles, workflows, and bank transactions.",
          "Validated financial calculations and multi-level approval hierarchies.",
          "Conducted UI/UX validation for forms, data display, and navigation.",
          "Logged, tracked, and retested defects with the internal issue tracker.",
          "Collaborated with developers and business analysts to verify fixes and refine system logic.",
        ],
      },
    ],
    highlights: [
      "Smooth UAT with minimal critical defects reported by finance users.",
      "Accurate financial calculations and approval hierarchies verified across levels.",
      "Workflow efficiency improved through key UI and logic findings.",
      "Test coverage strengthened with structured regression cycles.",
    ],
    images: [],
    tools: ["Postman", "Officeless task management", "Google Sheets"],
    next: "booking",
  },

  "booking": {
    kind: "Project",
    title: "Office Booking System",
    subtitle: "Hybrid-work booking with QR check-in",
    roles: ["Quality Assurance"],
    meta: [
      ["Client", "FWD Insurance"],
      ["Platform", "Web & mobile"],
      ["Focus", "Booking flow, barcode check-in, real-time sync"],
    ],
    intro: [
      "The Office Booking System supports hybrid work at FWD Insurance: employees book workstations, meeting rooms, and shared spaces, while facility and HR teams monitor utilization and capacity from an admin dashboard. A barcode-based check-in confirms attendance on site and prevents unclaimed bookings.",
      "I validated the entire booking and check-in flow across web and mobile, with an emphasis on real-time synchronization, scanning accuracy, and usability.",
    ],
    sections: [
      {
        h: "What I did",
        list: [
          "Created and executed test plans, cases, and scripts covering full booking and check-in workflows.",
          "Tested both employee-facing and admin-facing components manually, on web and mobile.",
          "Validated barcode scanning with real-device testing.",
          "Verified real-time occupancy data synchronization.",
          "Performed UI/UX validation for responsive design and intuitive navigation.",
          "Reported and tracked defects and collaborated with developers on coverage and business logic.",
        ],
      },
    ],
    highlights: [
      "Barcode-based check-in validated end to end.",
      "Error-free booking and cancellation workflows across platforms.",
      "Fewer critical UAT defects through proactive early-cycle testing.",
    ],
    images: [],
    tools: ["Officeless task management", "Google Sheets", "Mobile device testing"],
    next: "ims",
  },

  "ims": {
    kind: "Project",
    title: "Integrated Management System",
    subtitle: "Audit & document management",
    roles: ["Quality Assurance"],
    meta: [
      ["Client", "PT Riung Mitra Lestari"],
      ["Platform", "Web"],
      ["Focus", "Document lifecycle, approvals, compliance"],
    ],
    intro: [
      "The Integrated Management System (IMS) centralizes audit and document management for PT Riung Mitra Lestari across departments: users create, upload, and manage audit documents, track findings and corrective actions, and stay aligned with organizational and regulatory standards.",
      "I validated the document lifecycle from creation to approval - data integrity, access control, and compliance workflows.",
    ],
    sections: [
      {
        h: "What I did",
        list: [
          "Designed and executed test cases covering document workflows, audit creation, and reporting.",
          "Performed functional, integration, and regression testing for both user and admin roles.",
          "Validated document versioning, permissions, and approval logic for compliance control.",
          "Tested search and filtering for document retrieval.",
          "Collaborated with developers and business analysts to clarify requirements and verify fixes.",
        ],
      },
    ],
    highlights: [
      "Seamless document lifecycle management from creation to approval.",
      "Multi-level approval workflows validated.",
      "Faster document retrieval through precise search and filter testing.",
    ],
    images: [],
    tools: ["Officeless task management", "Google Sheets"],
    next: "",
  },
};
