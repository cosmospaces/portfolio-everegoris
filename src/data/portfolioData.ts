import { PortfolioProfile, ProjectData } from '../types';

export const portfolioProfile: PortfolioProfile = {
  name: "Stephanie Eve Regoris",
  role: "UI/UX DESIGNER",
  location: "QUEZON CITY BASED",
  headline: "Designing thoughtful interfaces for complex, everyday systems.",
  subheadline: "PORTFOLIO © 2026",
  bioHeadline: "hi! i’m stephanie.",
  bioParagraphs: [
    "i design systems and internal tools where usability is the design. i believe the best screens start long before pixels: with workflows, structure, and information that makes sense before it looks good.",
    "my work is grounded in real organizational contexts. i look into the information people need, the steps they take, and the gaps that need streamlining.",
    "looking to bring this thinking to a larger scale."
  ],
  focusAreas: [
    {
      number: "01",
      title: "user research",
      items: [
        "understanding user needs",
        "identifying problems and goals",
        "gathering user feedback",
        "considering real user contexts",
        "organizing research findings"
      ]
    },
    {
      number: "02",
      title: "wireframing",
      items: [
        "planning screen layouts",
        "organizing information",
        "mapping basic user flows",
        "exploring interface ideas",
        "outlining key user actions"
      ]
    },
    {
      number: "03",
      title: "interface design",
      items: [
        "designing interfaces in Figma",
        "applying typography and color",
        "creating visual layouts",
        "creating high-fidelity screens",
        "connecting prototype screens"
      ]
    }
  ],
  contact: {
    email: "regoris.stephanieeve.natividad@gmail.com",
    telegram: "https://t.me/cainsrebirth",
    telegramUsername: "@cainsrebirth",
    linkedin: "https://www.linkedin.com/in/stephanie-eve-regoris-7a99ba417/",
    linkedinDisplay: "stephanie-eve-regoris",
    facebook: "https://www.facebook.com/HALFBURIED/",
    locationText: "Quezon City, Metro Manila"
  }
};

export const projectsData: ProjectData[] = [
  {
    id: "clinic",
    title: "Clinic Inventory & POS",
    subtitle: "Automating clinic records, ensuring accuracy.",
    shortDescription: "a clinic management system that connects inventory and billing, helping staff monitor supplies and manage patient charges in one organized workflow.",
    heroDescription: "A digital platform streamlining small to medium clinic operations by replacing manual spreadsheets and handwritten receipts with real-time inventory tracking and automated billing, reducing errors and saving time so staff can focus on patient care.",
    categoryTag: "web system",
    toolsTag: "figma",
    year: "2026",
    metadata: {
      duration: "4 MONTHS",
      madeIn: "FIGMA",
      role: "UI/UX DESIGNER",
      focus: "SYSTEMS DESIGN"
    },
    thumbnail: "/image.png",
    heroImage: "https://framerusercontent.com/images/SE5WQYXm3pt4yvAop8P9NFGE4.png?width=3402&height=2001",
    context: {
      overview: "A small community clinic managed inventory and billing as two entirely separate manual processes:",
      items: [
        "Stock tracked in Excel spreadsheets",
        "Transactions computed on physical calculators and recorded by hand in paper logbooks"
      ]
    },
    problem: {
      overview: "Because nothing was connected, staff had to manually cross-check stock counts against billing records after every transaction.",
      points: [
        "Missed expiration dates on clinical inventory",
        "Pricing inconsistencies across data entry points",
        "Slow report generation from compiling manual numbers"
      ],
      summary: "Ultimately, the clinic didn't have three separate problems. It had one: no system of record either side could trust."
    },
    solution: {
      overview: "One system for tracking sales and inventory, replacing the need to reconcile separate records.",
      points: [
        "A dedicated control for switching seamlessly between the Inventory and POS views.",
        "Use one system with role-based access for staff and admin accounts."
      ]
    },
    process: {
      overview: "Designing the billing flow first ensures that the system handles data cleanly before, during, and after a sale.",
      steps: [
        "Unified system architecture that removes the need for background sync engines.",
        "Stock-aware billing flows built directly around availability, price, and expiry risk.",
        "Automatic data rollback built to handle failed or interrupted payments cleanly."
      ]
    },
    decisions: [
      {
        title: "Real Time Inventory Deduction",
        description: "Completed sales immediately update stock, keeping billing and inventory aligned."
      },
      {
        title: "Centralized Billing Controls",
        description: "Automated markup strategies guarantee exact cost matching across every customer interface."
      },
      {
        title: "Stock Movement Logs",
        description: "Every inventory change is recorded with what changed, when, and which transaction caused it."
      },
      {
        title: "Instant Admin Insights",
        description: "Automated admin analytics completely eliminate the delay of compiling manual numbers."
      }
    ],
    resultsAndReflections: [
      "The controlled ISO 25010 evaluation gave me confidence in the core workflows, but it also made clear that usability scores alone can't tell me whether a workflow fits real operational habits.",
      "Draft states were a design decision I couldn't fully validate. Without longitudinal use, I couldn't know whether staff would actually rely on them as intended.",
      "Calibrating expiry thresholds against actual clinic reordering habits requires live operational tracking."
    ],
    finalDesigns: [
      {
        title: "Dashboard to POS",
        description: "Clicking the button in the top right redirects staff straight into the POS interface.",
        image: "https://framerusercontent.com/images/cbxAmsFT8fpAmacDMac9LfX6P8.png?width=3402&height=2565"
      },
      {
        title: "POS to Dashboard",
        description: "Clicking the button in the top right switches back to inventory tracking, proving both sides run off the exact unified system where sales instantly decrement real time stock levels.",
        image: "https://framerusercontent.com/images/ePQ3iuxkMOFVR3DxnI3Fb0u35g.png?width=3402&height=2541"
      },
      {
        title: "Admin Billing Controls",
        description: "Directly enforces uniform product costs across all sales terminals to prevent any mismatched rates.",
        image: "https://framerusercontent.com/images/wUDKYkhyOSkveAE9q1TdDA47Q.png?width=1440&height=1024"
      },
      {
        title: "Stock Logs",
        description: "A system-generated, immutable audit trail tracks every real-time stock change to guarantee transparency across all inventory movements.",
        image: "https://framerusercontent.com/images/exUsN7Nc9IJy7MfKsAh3xdu3M.png?width=1899&height=842"
      },
      {
        title: "Admin Insights",
        description: "Features live metric cards and visual performance charts for monitoring.",
        image: "https://framerusercontent.com/images/pMeuUqs9GCMdKhHxZ4UQ5bEyVc.png?width=3402&height=2526"
      }
    ]
  },
  {
    id: "maintenance",
    title: "QCU Maintenance Reporting System",
    subtitle: "Making campus concerns visible and actionable.",
    shortDescription: "a campus maintenance app that helps students and staff report facility issues, while giving maintenance teams a structured way to track, prioritize, and resolve requests.",
    heroDescription: "A centralized platform for reporting, tracking, and managing maintenance issues across QCU. It replaces informal reports through walk-ins and group chats with a structured system where concerns can be submitted, assigned, monitored, and resolved.",
    categoryTag: "mobile app",
    toolsTag: "figma",
    year: "2026",
    metadata: {
      duration: "3 MONTHS",
      madeIn: "FIGMA",
      role: "UI/UX DESIGNER",
      focus: "SERVICE DESIGN"
    },
    thumbnail: "https://framerusercontent.com/images/6lF0GI8SpT28tHhnOwTQaMNdOMk.png?width=3375&height=2022",
    heroImage: "https://framerusercontent.com/images/HjZx2AGH1NlWnLfmck2pJLrAT0.png?width=3405&height=2001",
    context: {
      overview: "Campus maintenance issues at QCU had no consistent reporting channel, leaving problems easy to overlook.",
      items: [
        "Reports happened informally: in person, in group chats, or not at all.",
        "No fixed channel meant no fixed responsibility for handling them."
      ]
    },
    problem: {
      overview: "Without a single reporting channel, issues had no clear owner and could easily get lost.",
      points: [
        "No record of who reported an issue or who was supposed to act on it",
        "Requests reached the wrong office without clear routing",
        "Admins lacked visibility into volume, urgency, and bottlenecks"
      ]
    },
    solution: {
      overview: "Designed a maintenance reporting app that routes each report based on its category, so users don’t need to know which office handles the issue.",
      points: [
        "Category-first routing to automatically direct requests to the appropriate team.",
        "End-to-end status visibility for both reporting students and maintenance staff."
      ]
    },
    process: {
      overview: "The goal was to capture enough context upfront to direct each issue to the right team, while giving staff a workflow that could handle cases beyond a straightforward resolution.",
      steps: [
        "Users choose General or Technical Maintenance before seeing specific issue types.",
        "The initial category determines which issues appear and where the report is assigned.",
        "Staff task states account for issues that stall, change, or cannot be resolved immediately.",
        "Unresolved tasks can be escalated instead of reaching a dead end."
      ]
    },
    decisions: [
      {
        title: "Category-first routing",
        description: "The initial category selection determines the relevant issue types and responsible team."
      },
      {
        title: "Pause and Escalate",
        description: "Staff can pause tasks with a reason or escalate unresolved issues to admin with context."
      },
      {
        title: "Photo-based reporting",
        description: "Users submit one photo and a short description to provide essential evidence without the overhead of video."
      },
      {
        title: "Visible status tracking",
        description: "Reports move through Pending, Assigned, In Progress, and Resolved, so users can follow their progress."
      }
    ],
    resultsAndReflections: [
      "Forty-eight students and two faculty evaluated the system against ISO/IEC 25010 criteria.",
      "Security scoring highest reinforced that trust is also a design responsibility. While I didn’t build the security architecture, I was responsible for making privacy, access, and security feel clear to users.",
      "Requests for analytics and trend visibility reinforced how technical constraints can shape design scope. It taught me to distinguish between what the product needs and what the team can realistically deliver within a given timeframe.",
      "The evaluation validated the overall flow, but not the category-first decision itself. I couldn’t tell whether users understood the General vs. Technical choice before reaching the issue types, which is a design assumption I’d test more directly in future work."
    ],
    finalDesigns: [
      {
        title: "User Reporting Flow",
        description: "Category (General/Technical) → Priority → Location → Photo & Description → Confirmation → Report Submitted",
        image: "https://framerusercontent.com/images/X7OVemGSJtfBbSJwqOw2fLozYa4.png?width=1436&height=2980"
      },
      {
        title: "Staff Management Flow",
        description: "Dashboard shows tasks sorted by priority → staff selects a task → escalate to admin if extra support is needed → or pause task with reason before resuming later.",
        image: "https://framerusercontent.com/images/KL01BDCpsa8fZHY5lTNCZDhKzWo.png?width=412&height=867"
      },
      {
        title: "Admin Task Oversight Flow",
        description: "Dashboard shows all tasks with KPIs → admin monitors priorities and statuses → reflects staff actions such as escalation requests or pause reasons → ensures visibility and control across the system.",
        image: "https://framerusercontent.com/images/ztE8SEdtbrbzqb6JgyG8bZtl3ko.png?width=1436&height=2980"
      }
    ]
  },
  {
    id: "studentservice",
    title: "University Student Services System",
    subtitle: "Making essential student services easier to find and access.",
    shortDescription: "a student services platform that brings counseling, events, clubs, and OJT listings into one accessible hub instead of scattered processes.",
    heroDescription: "A unified platform connecting students with counseling, events, clubs, and OJT opportunities across four QCU offices. It replaces scattered information from walk-ins, posters, and bulletin boards with one accessible system for discovering and accessing student services.",
    categoryTag: "web platform",
    toolsTag: "figma",
    year: "2025",
    metadata: {
      duration: "3 MONTHS",
      madeIn: "FIGMA",
      role: "UI/UX DESIGNER",
      focus: "INFORMATION ARCHITECTURE"
    },
    thumbnail: "https://framerusercontent.com/images/JSO2GBLLj2vtr9HQt8VvTLEpyxQ.png?width=3345&height=2001",
    heroImage: "https://framerusercontent.com/images/KSAURP7f13vUYchy2YwW31NUhiw.png?width=3399&height=2001",
    context: {
      overview: "QCU ran four separate student services each through its own office, its own process, and its own way of communicating with students.",
      items: [
        "Counseling worked through walk-ins or social media scheduling.",
        "Events were announced through posters and scattered platforms.",
        "Clubs recruited through physical drives with no central directory.",
        "OJT postings sat on bulletin boards or department pages students had to know to check."
      ]
    },
    problem: {
      overview: "Isolated departments required students to identify the correct office before initiating an inquiry.",
      points: [
        "No shared way to discover services or submit requests.",
        "Manual logging and updates took time away from program operations.",
        "Limited schedule visibility created risks of double-booked events."
      ]
    },
    solution: {
      overview: "A student portal for all four services while allowing each office to manage its own data and processes.",
      points: [
        "Unified discovery catalog for all university student resources.",
        "Role-based office modules ensuring independent operational sovereignty."
      ]
    },
    process: {
      overview: "The shortcut was one shared admin panel for all four offices. Simpler on paper, but it would force different workflows into the same system.",
      steps: [
        "Gave each department role-based access to its own module.",
        "Kept the student-facing experience consistent across all four.",
        "Added approval for event filings to prevent double-booked venues.",
        "Kept OJT listings informational since the system couldn’t support a full hiring workflow."
      ]
    },
    decisions: [
      {
        title: "Separate Admin Ownership, Unified Student Experience",
        description: "One portal for students; each office manages only its own data."
      },
      {
        title: "Event Approval with Schedule Blocking",
        description: "A student org president can file an event, but it routes to SSC for review, and the system blocks it from publishing if it overlaps with an existing booking."
      },
      {
        title: "Visible Counseling Status",
        description: "A request moves through Pending, Approved, Scheduled, Rescheduled, or Cancelled, so students aren't left guessing whether anyone saw it."
      },
      {
        title: "OJT as Discovery, Not Application",
        description: "Listings show company details and requirements; students apply directly with the company. The system doesn't pretend to manage a process it has no real authority over."
      }
    ],
    resultsAndReflections: [
      "Forty-eight students and two faculty evaluated the system against ISO/IEC 25010 criteria.",
      "Security scoring highest reinforced that trust is also a design responsibility. While I didn’t build the security architecture, I was responsible for making privacy, access, and security feel clear to users.",
      "Requests for analytics and trend visibility reinforced how technical constraints can shape design scope. It taught me to distinguish between what the product needs and what the team can realistically deliver within a given timeframe.",
      "The evaluation validated the overall flow, but not the category-first decision itself. I couldn’t tell whether users understood the General vs. Technical choice before reaching the issue types, which is a design assumption I’d test more directly in future work."
    ],
    finalDesigns: [
      {
        title: "Counseling Portal Page",
        description: "Combines a booking form for requesting sessions with a status tracker displaying pending, scheduled, and completed counseling appointments.",
        image: "https://framerusercontent.com/images/5Sv2CrFAU7oFUV1RiOZTIKdFSE.png?width=3399&height=2565"
      },
      {
        title: "Event Calendar",
        description: "Event booking with calendar and color‑coded tracker for upcoming academic, institutional, community, and recreation activities.",
        image: "https://framerusercontent.com/images/85Jsz7L7pRw8yLUI0MMLtY4YiI.png?width=3399&height=2541"
      },
      {
        title: "Admin Event Portal",
        description: "Event review queue with approval controls and conflict‑blocking tracker for active and archived registrations.",
        image: "https://framerusercontent.com/images/WHoluzfv3kLiVSEZbe4XSEbIO8.png?width=1440&height=1024"
      },
      {
        title: "Admin OJT Job Listings",
        description: "Portal page for managing internship job listings with filters, company information, and structured details on pay rate, work setup, applicants, duration, and weekly hours.",
        image: "https://framerusercontent.com/images/gGBqCefthSwJqbnhHWVP7IdmFxI.png?width=3399&height=2412"
      }
    ]
  }
];
