// All portfolio content lives here. Keep every line true: interviewers will ask about it.

export const me = {
  name: "Rajesh Behera",
  role: "Java backend developer",
  email: "rajeshbehera.works@gmail.com",
  linkedin: "https://www.linkedin.com/in/r-ajeshbehera",
  github: "https://github.com/r-ajeshbehera",
  studio: "https://rbdsstudio.vercel.app",
  resume: "/Rajesh_Behera_Resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rajeshbehera.vercel.app",
  city: "Bhubaneswar, Odisha",
};

// Sample data copied from placement-drive-tracker/sample-data.sql (names are made up in the repo).
export const drives = [
  { company: "LTM", role: "Graduate Engineer Trainee", min: 6.0 },
  { company: "Infosys", role: "Systems Engineer", min: 7.0 },
  { company: "Wipro", role: "Project Engineer", min: 6.5 },
  { company: "Cognizant", role: "GenC Developer", min: 7.5 },
  { company: "Mindfire Solutions", role: "Java Trainee", min: 8.0 },
];

export const students = [
  ["Sneha Patnaik", 9.1], ["Lipsa Rout", 8.75], ["Rahul Mishra", 8.5], ["Pooja Mohanty", 8.05], ["Amit Kumar", 7.8],
  ["Swati Panda", 7.55], ["Ankita Sethi", 7.35], ["Ananya Das", 7.2], ["Manas Jena", 6.95], ["Subham Pradhan", 6.85],
  ["Sourav Dash", 6.6], ["Priya Sahoo", 6.4], ["Ritesh Behera", 6.1], ["Rohit Nayak", 5.9], ["Deepak Swain", 5.4],
];

export const featured = [
  { title: "JanSunwai", text: "Civic complaints in English, Hindi and Odia.", stack: "Java 21, Spring Boot, PostgreSQL", status: "Solo project · 100 tests passing · not deployed", img: "/images/projects/jansunwai_01-home.jpg", alt: "JanSunwai home page", href: "https://github.com/r-ajeshbehera/jansunwai" },
  { title: "AashrayNet", text: "Cyclone shelter and relief tracking for Odisha.", stack: "Java 21, Spring Boot, MySQL", status: "Solo project · 68 tests passing · not deployed", img: "/images/projects/aashraynet_04-district-dashboard.jpg", alt: "AashrayNet district dashboard", href: "https://github.com/r-ajeshbehera/aashraynet" },
  { title: "MilanSetu", text: "QR wristbands that reunite families at festivals.", stack: "Java 21, Spring Boot, MySQL", status: "Solo project · 68 tests passing · not deployed", img: "/images/projects/milansetu_03-family-members-qr.jpg", alt: "MilanSetu family members with QR codes", href: "https://github.com/r-ajeshbehera/milansetu" },
];

export const more = [
  { title: "CampusHire", note: "Campus placement portals", kind: "Personal", href: "https://github.com/r-ajeshbehera/placement-management-system" },
  { title: "Siksha Sadan", note: "School admissions and fees, backend (MCA team project, code private)", kind: "Team" },
  { title: "Order Management System", note: "Internship project, team lead", kind: "Team", href: "https://github.com/r-ajeshbehera/order-management-system" },
  { title: "Smart Canteen Billing", note: "Core Java OOP billing", kind: "Personal", href: "https://github.com/r-ajeshbehera/canteen-billing-system" },
];

export const skills = [
  { level: "Confident", items: "Core Java, OOP, SQL and MySQL, JDBC, Git and GitHub" },
  { level: "Working knowledge", items: "Data structures, DBMS, HTML and CSS, PHP" },
  { level: "Learning now", items: "Spring Boot, REST APIs, Docker" },
];

export const background = [
  { what: "MCA, Silicon University, Bhubaneswar", when: "2025 to 2027", detail: "CGPA 7.28 after semester 2" },
  { what: "B.Sc. (Hons.) Computer Science, D.A.V. Autonomous College, Titilagarh", when: "2022 to 2025", detail: "CGPA 7.61" },
  { what: "Summer internship, Java full stack, Silicon University", when: "May to July 2026", detail: "Team lead of 9 interns" },
  { what: "Placement Coordinator and Class Representative, MCA batch", when: "2025 to now", detail: "Also on the Students' Council" },
  { what: "Foundations of Cybersecurity, Google on Coursera", when: "April 2025", detail: "Certificate", href: "/certificates/foundations-of-cybersecurity.pdf" },
];
