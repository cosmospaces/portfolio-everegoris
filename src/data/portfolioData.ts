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
    viber: "viber://chat?number=%2B639765962863",
    viberNumber: "+63 976 596 2863",
    linkedin: "https://www.linkedin.com/in/stephanie-eve-regoris-7a99ba417/",
    linkedinDisplay: "stephanie-eve-regoris",
    github: "https://github.com/cosmospaces",
    githubUsername: "cosmospaces",
    locationText: "Quezon City, Metro Manila"
  }
};

const projectsInSourceOrder: ProjectData[] = [
  {
    id: "clinic",
    title: "Clinic Inventory & POS",
    subtitle: "Automating clinic records, ensuring accuracy.",
    shortDescription: "A clinic management system that connects inventory and billing, helping staff monitor supplies and manage patient charges in one organized workflow.",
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
    id: "supplier-management",
    title: "Supplier Management System",
    subtitle: "A clearer workspace for evaluating and managing business partners.",
    shortDescription: "A centralized platform for evaluating suppliers, couriers, and subcontractors, with connected analytics, compliance tracking, and reporting.",
    heroDescription: "A centralized platform for managing supplier, courier, and subcontractor evaluations, performance analytics, compliance documents, and reports. Designed to replace fragmented evaluation processes with a connected system that turns employee feedback into structured performance insights while giving different departments access to the tools and information relevant to their responsibilities.",
    categoryTag: "web application",
    toolsTag: "figma · typescript",
    year: "2026",
    metadata: {
      duration: "2 MONTHS",
      madeIn: "FIGMA · REACT · TYPESCRIPT",
      role: "UI/UX DESIGNER · FRONTEND DEVELOPER · QA",
      focus: "SYSTEMS DESIGN"
    },
    thumbnail: "/supplier-management/cover.png",
    heroImage: "/supplier-management/cover.png",
    context: {
      overview: "Microgenesis manages several types of external business partners, each with different evaluation criteria, operational records, and compliance requirements. Previously, evaluations relied on scattered paper forms and standalone Microsoft Forms surveys, while results and compliance records were maintained through separate processes.",
      items: [
        "Couriers and logistics providers",
        "Inventory suppliers",
        "On-site subcontractors"
      ]
    },
    problem: {
      overview: "The challenge was making several interconnected operational processes work together in one system. The original workflows lacked a unified structure across partner management.",
      points: [
        "Fragmented evaluation records made consistent review difficult.",
        "Disconnected insights made scores, rankings, and trends harder to compare.",
        "Manual compliance monitoring made document requirements and expiry dates harder to track.",
        "Employees, supervisors, managers, and administrators needed different access by role and department.",
        "Scattered reporting required information to be brought together from separate sources."
      ],
      summary: "The system needed a connected evaluation lifecycle from submission through analysis, reporting, and long-term monitoring."
    },
    solution: {
      overview: "I redesigned the interface and developed its frontend around the system's current navigation: partner records and compliance under Partners, evaluation workflows under Evaluations, and reporting and presentations under Reports. Employees use a separate, designation-based set of modules, with access further scoped by department and account permissions.",
      points: [
        "Partners brings Directory records for Couriers, Suppliers, and Subcontractors together with Documents for compliance tracking.",
        "Evaluations contains Workspace views for Forms, Responses, Coverage, and Category Labels, alongside Archive, Import Responses, and Feedback.",
        "Dashboard and Analytics show evaluation progress, authorized performance trends, and company rankings.",
        "Reports provides summary, company, question, executive, and archived report workflows; Present turns selected analytics into a slide deck.",
        "Users manages accounts, roles, designations, departments, and access overrides, while employee modules vary by designation."
      ]
    },
    process: {
      overview: "I approached the project as a systems-design problem, aligning the navigation with the current module groups and the different access needs of administrators and employees.",
      steps: [
        "Mapped partner records, compliance documents, survey administration, employee submissions, analytics, and reporting as connected workflows.",
        "Grouped the Admin navigation into Partners (Directory and Documents), Evaluations (Workspace, Archive, Import Responses, and Feedback), and Reports (Reports and Present), with Dashboard, Analytics, and Users as top-level destinations.",
        "Separated the employee experience by designation: Rank & File, Supervisory, Managerial, Director, and Executive accounts receive different default module sets.",
        "Connected employee submissions to shared response records and management analytics while keeping results within each user's permitted survey types and response scope.",
        "Designed role-based access around system roles, designations, and departments, with individual overrides and department access ceilings.",
        "Developed shared layouts, navigation, interactive components, and module workflows in React and TypeScript."
      ]
    },
    decisions: [
      {
        title: "Navigation that matches current module groups",
        description: "Placed Directory and Documents under Partners, Workspace, Archive, Import Responses, and Feedback under Evaluations, and Reports and Present together, while keeping Dashboard, Analytics, and Users at the top level."
      },
      {
        title: "Role-aware navigation and access",
        description: "Gave employees default module access by designation, then scoped information by department and survey permissions. Admins can grant individual overrides or set department access ceilings."
      },
      {
        title: "One evaluation structure for three partner types",
        description: "Brought Courier, Supplier, and Subcontractor evaluations into one system while preserving their different questions, scoring criteria, and requirements."
      },
      {
        title: "Consistent performance measurement",
        description: "Used a weighted rubric to normalize responses for analytics and comparisons while retaining category-specific evaluation criteria."
      },
      {
        title: "Shared analytics and report scope",
        description: "Connected submissions, Dashboard summaries, Analytics, company rankings, Reports, and Present while keeping each view within the user's authorized survey types and response scope."
      },
      {
        title: "Visible compliance monitoring",
        description: "Grouped partner documents in a categorized register with expiry milestones and alerts for missing, expiring, or expired records."
      },
      {
        title: "Shared records and operational history",
        description: "Structured partner information, evaluation responses, documents, and archived periods as connected records that persist beyond individual sessions."
      }
    ],
    walkthrough: {
      overview: "The system has two connected, role-aware interfaces: an Admin workspace for managing partners, evaluations, analytics, and reporting, and an employee workspace for completing assigned reviews. Employee module access varies by designation.",
      items: [
        {
          title: "Admin Workspace",
          description: "Dashboard, Analytics, and Users are top-level destinations. Partners contains Directory and Documents. Evaluations contains Workspace—with Forms, Responses, Coverage, and Category Labels—plus Archive, Import Responses, and Feedback. Reports contains Reports and Present. Notifications are available from the header bell; Profile and Settings open from the account menu. Admins have access to every module and can configure accounts, roles, designations, departments, individual permission overrides, and department access ceilings."
        },
        {
          title: "Employee Workspace",
          description: "Employees land on a personal Dashboard with assigned work and reminders. Rank & File accounts have Dashboard, Analytics, Survey Forms, Partner Companies, Document Tracker, and Notifications. Supervisory access adds Feedback Hub and Reports; Managerial and Director access also adds Survey Explorer, Present, and Archive Center. Executive access is summary-focused: Dashboard, Analytics, Reports, Present, and Notifications. Employees can also open Profile and Settings. In Survey Forms, they complete assigned reviews for permitted partners. Each successful submission becomes a shared evaluation record that authorized management users can review and that contributes to Analytics, company rankings, and Reports within their permitted survey categories and response scope."
        }
      ]
    },
    resultsAndReflections: [
      "Bringing partner evaluations, performance analytics, and compliance monitoring into one application gave the company a more structured way to manage its external business relationships.",
      "The redesign established a clearer relationship between modules, while role-based access helped organize the experience around the responsibilities of employees, supervisors, managers, and administrators.",
      "Developing the frontend extended the work beyond individual screens. I considered how information was stored, how modules depended on shared records, how permissions affected navigation, and how actions influenced the rest of the system.",
      "A key lesson was to think about the full information lifecycle. A dashboard, evaluation form, or report is one part of a larger process; their value comes from how well they work together."
    ],
    finalDesigns: [
      {
        title: "Dashboard (Admin)",
        description: "An administrator overview of evaluation progress, results, and recent submissions, scoped to the signed-in user's permitted data.",
        image: "/assets/aistudio/image_83a291c2.png",
        screens: [
          "/assets/aistudio/image_83a291c2.png",
          "/assets/aistudio/image_0ed90002.png",
          "/assets/aistudio/image_a43ac3fc.png"
        ]
      },
      {
        title: "Directory",
        description: "A consolidated workspace for partner records, company classifications, branches, and related management actions.",
        image: "/assets/aistudio/image_c2a7eb26.png",
        screens: [
          "/assets/aistudio/image_c2a7eb26.png",
          "/assets/aistudio/image_eb229678.png",
          "/assets/aistudio/image_d0b20563.png",
          "/assets/aistudio/image_7cf8c4a6.png",
          "/assets/aistudio/image_105a90ad.png"
        ]
      },
      {
        title: "Documents",
        description: "A categorized compliance register for monitoring partner documents, expiry status, and records requiring follow-up.",
        image: "/assets/aistudio/image_2581be1a.png",
        screens: [
          "/assets/aistudio/image_2581be1a.png",
          "/assets/aistudio/image_c7c8433d.png",
          "/assets/aistudio/image_dd7d48d6.png",
          "/assets/aistudio/image_54f61237.png",
          "/assets/aistudio/image_bacfef88.png",
          "/assets/aistudio/image_da16f60e.png",
          "/assets/aistudio/image_6c3a7ac8.png"
        ]
      },
      {
        title: "Workspace",
        description: "Workspace under Evaluations groups Forms, Responses, Coverage, and Category Labels for survey setup, submission review, coverage checks, and category naming.",
        image: "/assets/aistudio/image_e5706150.png",
        screens: [
          "/assets/aistudio/image_e5706150.png",
          "/assets/aistudio/image_96b19459.png",
          "/assets/aistudio/image_e860161a.png",
          "/assets/aistudio/image_29294fcb.png",
          "/assets/aistudio/image_a7beff26.png",
          "/assets/aistudio/image_33a62dba.png",
          "/assets/aistudio/image_ff6cf6dc.png",
          "/assets/aistudio/image_7f24392a.png",
          "/assets/aistudio/image_b9fa24f1.png",
          "/assets/aistudio/image_1f84b35c.png",
          "/assets/aistudio/image_53566eae.png"
        ]
      },
      {
        title: "Archive",
        description: "Archived evaluation periods and historical records preserved for long-term reference and period-over-period review.",
        image: "/assets/aistudio/image_c57b23d2.png",
        screens: [
          "/assets/aistudio/image_c57b23d2.png",
          "/assets/aistudio/image_f126e49e.png"
        ]
      },
      {
        title: "Import Responses",
        description: "Bulk response import workflow for bringing historical or external evaluation records into the unified system.",
        image: "/assets/aistudio/image_d2d97063.png",
        screens: [
          "/assets/aistudio/image_d2d97063.png",
          "/assets/aistudio/image_64b839dd.png"
        ]
      },
      {
        title: "Feedback",
        description: "Centralized review of employee feedback submissions alongside evaluation activity.",
        image: "/assets/aistudio/image_aebadbcd.png"
      },
      {
        title: "Analytics",
        description: "Charts, category breakdowns, comparisons, and weighted scores for reviewing partner performance across submissions and reporting periods.",
        image: "/assets/aistudio/image_48aa2b10.png",
        screens: [
          "/assets/aistudio/image_48aa2b10.png",
          "/assets/aistudio/image_5bdbba66.png",
          "/assets/aistudio/image_0d1c88b9.png"
        ]
      },
      {
        title: "Reports",
        description: "Supports summary, company, question, executive, and archived report workflows scoped to authorized survey data.",
        image: "/assets/aistudio/image_2ea0349a.png",
        screens: [
          "/assets/aistudio/image_2ea0349a.png",
          "/assets/aistudio/image_45b0b596.png",
          "/assets/aistudio/image_1f4d8f3f.png"
        ]
      },
      {
        title: "Present",
        description: "Builds a structured presentation slide deck directly from selected partner analytics and reporting views.",
        image: "/assets/aistudio/image_a48bd947.png",
        screens: [
          "/assets/aistudio/image_a48bd947.png",
          "/assets/aistudio/image_5963c9fd.png",
          "/assets/aistudio/image_96515249.png"
        ]
      },
      {
        title: "Users",
        description: "Admins manage employee accounts, roles, designations, departments, individual permission overrides, and department access ceilings.",
        image: "/assets/aistudio/image_f6a02e22.png",
        screens: [
          "/assets/aistudio/image_f6a02e22.png",
          "/assets/aistudio/image_f560725f.png",
          "/assets/aistudio/image_27d6cc31.png"
        ]
      },
      {
        title: "Dashboard (Employee)",
        description: "The employee's personal workspace, including a greeting, assigned work, and reminders.",
        image: "/assets/aistudio/image_89ccbcf7.png",
        screens: [
          "/assets/aistudio/image_89ccbcf7.png",
          "/assets/aistudio/image_0f9dc6d0.png"
        ]
      },
      {
        title: "Evaluations",
        description: "Employees find evaluations assigned to their account and complete partner-specific feedback through a guided multi-step submission flow.",
        image: "/assets/aistudio/image_196d83ba.png",
        screens: [
          "/assets/aistudio/image_196d83ba.png",
          "/assets/aistudio/image_bcdc7143.png",
          "/assets/aistudio/image_3d7ed4a1.png",
          "/assets/aistudio/image_8d32fba1.png",
          "/assets/aistudio/image_15673ad9.png"
        ]
      },
      {
        title: "My Submissions",
        description: "A personal submission history showing the evaluations an employee has completed and submitted.",
        image: "/assets/aistudio/image_75279b00.png"
      }
    ]
  },
  {
    id: "maintenance",
    title: "QCU Maintenance Reporting System",
    subtitle: "Making campus concerns visible and actionable.",
    shortDescription: "A campus maintenance app that helps students and staff report facility issues, while giving maintenance teams a structured way to track, prioritize, and resolve requests.",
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
    shortDescription: "A student services platform that brings counseling, events, clubs, and OJT listings into one accessible hub instead of scattered processes.",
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

export const projectsData = projectsInSourceOrder.sort((a, b) => {
  if (a.id === "supplier-management") return -1;
  if (b.id === "supplier-management") return 1;
  return Number(b.year) - Number(a.year);
});
