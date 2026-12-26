// Project detail pages. Every fact comes from the project's own README and docs on GitHub
// (checked 26 Dec 2026). Update here when a repo changes; nothing on these pages is estimated.

export const projects = [
  {
    slug: "jansunwai",
    title: "JanSunwai",
    tagline: "An AI-assisted civic complaint system in English, Hindi and Odia.",
    summary:
      "Citizens file complaints about potholes, water or garbage in their own language. The system translates and classifies each complaint, spots likely duplicates nearby, routes it to the right department and tracks it against a deadline. An officer always reviews what the AI suggests.",
    repo: "https://github.com/r-ajeshbehera/jansunwai",
    facts: [
      ["Type", "Solo personal project"],
      ["Status", "Working build, not deployed"],
      ["Tests", "100 passing (60 unit, 40 integration), 0 failures"],
      ["Coverage", "74.5% lines, 57.5% branches (JaCoCo)"],
      ["Built with", "AI pair-programming while learning Spring Boot"],
    ],
    stack: [
      ["Backend", "Java 21, Spring Boot 3.5, Spring Security (JWT), Spring Data JPA, Spring AI 1.1, Flyway"],
      ["Database", "PostgreSQL 16 with PostGIS and pgvector"],
      ["Frontend", "React 18, Vite, Recharts, Leaflet with OpenStreetMap"],
      ["Quality", "JUnit 5, Mockito, Testcontainers, JaCoCo, Docker Compose, GitHub Actions"],
    ],
    features: [
      "Complaints in English, Hindi or Odia, with language detection and translation.",
      "AI suggests category, department, priority and a summary. A mock AI runs offline by default, and real models plug in behind one interface.",
      "AI output is treated as untrusted: timeouts and retries, strict validation, removal of personal data and a confidence threshold. An officer always reviews.",
      "Duplicate detection combines text similarity (pgvector), distance (PostGIS) and category. The officer approves every link.",
      "An 11-state workflow with role rules, plus deadline warnings and automatic escalation that cannot fire twice.",
      "When two officers assign the same complaint at once, exactly one succeeds (optimistic locking).",
    ],
    architecture: `React (Vite) ──► Spring Boot REST API ──► PostgreSQL + PostGIS + pgvector
                     │
                     ├─ AiGateway → AiProvider (mock | Gemini | Ollama | OpenAI)
                     ├─ WorkflowService (11-state machine)
                     └─ Scheduler (deadline warnings, escalation)`,
    shots: [
      { src: "/images/projects/jansunwai_04-citizen-complaint.jpg", alt: "Citizen filing a complaint in JanSunwai", w: 1600, h: 1007 },
      { src: "/images/projects/jansunwai_06-officer-review-ai.jpg", alt: "Officer reviewing the AI suggestion for a complaint", w: 1600, h: 1753 },
      { src: "/images/projects/jansunwai_11-city-map.jpg", alt: "City map with complaint hotspots", w: 1600, h: 1007 },
    ],
    limitations: [
      "Ward boundaries are demo rectangles, not real municipal data.",
      "Notifications are in-app only. No real SMS or email.",
      "The offline mock AI is for demos and tests, not real accuracy.",
      "The rate limiter assumes a single server instance.",
    ],
  },
  {
    slug: "aashraynet",
    title: "AashrayNet",
    tagline: "Cyclone shelter and relief management for Odisha districts.",
    summary:
      "During a cyclone, shelter occupancy, supplies and \u201cwhere is my family?\u201d questions are handled on paper and by phone. AashrayNet puts them in one place: live shelter occupancy, safe check-in, nearest free shelter, supply requests and shortage alerts, with every rule limited by role and district.",
    repo: "https://github.com/r-ajeshbehera/aashraynet",
    facts: [
      ["Type", "Solo personal project"],
      ["Status", "Working build, not deployed"],
      ["Tests", "68 passing (52 unit, 16 integration on real MySQL 8)"],
      ["Coverage", "90.0% overall, 96.7% service layer (JaCoCo)"],
      ["Built with", "AI pair-programming while learning Spring Boot"],
    ],
    stack: [
      ["Backend", "Java 21, Spring Boot 3.5, Spring Security, JWT, Spring Data JPA, Hibernate, Flyway"],
      ["Database", "MySQL 8"],
      ["Frontend", "React 19, TypeScript, Vite 6, Tailwind CSS 4, Recharts"],
      ["Quality", "JUnit 5, Mockito, MockMvc, Testcontainers, JaCoCo, Postman, Docker Compose, GitHub Actions"],
    ],
    features: [
      "Roles for volunteers, shelter in-charges, district and state admins. Every rule is enforced in the backend, and other districts' records return 404.",
      "Live occupancy colours: green under 70%, yellow 70–90%, red over 90%, and full at capacity.",
      "Check-in is safe under concurrency: two volunteers can never take the last bed twice.",
      "Nearest available shelter by bounding box plus Haversine distance, skipping shelters without enough space.",
      "Supply workflow from request to receipt, where stock changes exactly once.",
      "Hourly shortage check (days of stock left) that never creates duplicate alerts, plus a privacy-safe public family finder.",
    ],
    architecture: `React SPA ──► Nginx (static, /api proxy, security headers) ──► Spring Boot ──► MySQL 8
                         controller → service → repository
                         JWT filter + AccessPolicy (role + district)
                         schedulers: shortage check, snapshots`,
    shots: [
      { src: "/images/projects/aashraynet_04-district-dashboard.jpg", alt: "AashrayNet district dashboard", w: 1600, h: 1468 },
      { src: "/images/projects/aashraynet_09-volunteer-full-shelter-alternatives.jpg", alt: "Volunteer view suggesting alternative shelters when one is full", w: 1600, h: 1227 },
      { src: "/images/projects/aashraynet_06-supply-queue.jpg", alt: "Supply request queue", w: 1600, h: 1000 },
    ],
    limitations: [
      "Not deployed yet.",
      "Distances are straight-line, not road distance.",
      "The rate limiter is in-memory (single instance).",
      "Demonstration data only.",
    ],
  },
  {
    slug: "milansetu",
    title: "MilanSetu",
    tagline: "QR wristbands that help reunite lost family members at big festivals.",
    summary:
      "At crowded events like Rath Yatra, children and elderly people get separated from their families. Families register members and print QR wristbands. A volunteer who finds someone scans the band, the guardian is notified, and a matching engine suggests likely matches for people found without a band. Handover happens only after a one-time code is checked at the help desk.",
    repo: "https://github.com/r-ajeshbehera/milansetu",
    facts: [
      ["Type", "Solo personal project"],
      ["Status", "Working build, not deployed"],
      ["Tests", "68 passing (48 unit, 20 integration on real MySQL 8)"],
      ["Coverage", "85.3% overall, 88.7% service layer (JaCoCo)"],
      ["Built with", "AI pair-programming while learning Spring Boot"],
    ],
    stack: [
      ["Backend", "Java 21, Spring Boot 3.5, Spring Security, JWT, Spring Data JPA, Spring Mail, ZXing (QR), Flyway"],
      ["Database", "MySQL 8"],
      ["Frontend", "React 19, TypeScript, Vite 6, Tailwind 4, html5-qrcode"],
      ["Quality", "JUnit 5, Mockito, MockMvc, Testcontainers, JaCoCo, Postman, Docker Compose, GitHub Actions"],
    ],
    features: [
      "Random QR tokens on printable wristbands. A scan shows the volunteer only first name, age and the target desk.",
      "Missing and found reports, with a matching engine that scores gender, age, clothing colour, distance and time, and explains each score.",
      "Desk staff confirm every match. Nobody is reunited automatically.",
      "Secure handover: hashed one-time code, 10-minute expiry, 5 attempts, single use.",
      "Every step is recorded in a case timeline, with audit logs.",
      "Optimistic locking prevents a double handover.",
    ],
    architecture: `React SPA ─► Nginx (SPA, /api proxy, CSP, camera permission) ─► Spring Boot ─► MySQL 8
                         controller → service → repository
                         JWT filter · AccessPolicy (ownership + event scope) · rate limits
                         NotificationSender (mock | email) · schedulers (OTP expiry, stale cases)`,
    shots: [
      { src: "/images/projects/milansetu_03-family-members-qr.jpg", alt: "Family members with their QR wristband codes", w: 1600, h: 1000 },
      { src: "/images/projects/milansetu_06-desk-match-suggestions.jpg", alt: "Help desk view of ranked match suggestions", w: 1600, h: 1036 },
      { src: "/images/projects/milansetu_07-desk-secure-handover.jpg", alt: "Secure handover with a one-time code", w: 1600, h: 1225 },
    ],
    limitations: [
      "Not deployed yet.",
      "No SMS (it needs a paid gateway). Email and in-app notifications only.",
      "Camera scanning needs HTTPS.",
      "Demonstration data only.",
    ],
  },
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);
