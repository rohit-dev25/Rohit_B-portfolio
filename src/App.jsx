import React from "react";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const EXPERIENCE = {
  title: "Full Stack Java Developer Intern",
  company: "Global Quest Technologies, Bengaluru, Karnataka",
  period: "Feb 2026 — Jul 2026",
  points: [
    "Designed and debugged REST API endpoints using Java and Spring Boot with proper HTTP methods and JSON structures.",
    "Developed responsive frontend interfaces using HTML, CSS, JavaScript, and React.js integrated with backend APIs.",
    "Implemented SQL queries for efficient data storage and retrieval.",
    "Followed MVC architecture, SDLC, and clean coding practices.",
    "Used Git and GitHub for version control and collaboration.",
  ],
};

const PROJECTS = [
  {
    name: "Native Habit Tracker",
    description:
      "A full-stack REST API application built on MVC architecture, with JWT-based authentication and analytics dashboards powered by Chart.js.",
    stack: ["MongoDB", "React.js", "Node.js", "Express.js", "Chart.js", "JWT"],
  },
  {
    name: "CocoConnect — Coconut Delivery Platform",
    description:
      "A marketplace connecting farmers and customers with 50+ product listings, an OpenAI-powered chat assistant, and Firebase auth with a realtime database.",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap", "Firebase", "OpenAI API"],
  },
];

const SKILLS = [
  { group: "Languages", items: ["Java", "JavaScript", "HTML", "CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST API", "MVC", "JWT"] },
  { group: "Frontend", items: ["React.js", "Tailwind CSS"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "Core Concepts", items: ["OOP", "Data Structures", "Algorithms"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code"] },
];

const EDUCATION = [
  {
    school: "Bapuji Institute of Engineering and Technology, Davangere",
    degree: "B.E. in Computer Science and Engineering — VTU",
    period: "Dec 2022 — May 2026",
    score: "CGPA 8.2 / 10",
  },
  {
    school: "Morarji Desai Residential PU College, Savanur, Haveri",
    degree: "12th / Pre-University",
    period: "May 2022",
    score: "94.16%",
  },
  {
    school: "Morarji Desai Residential School, Jakkinakatte, Haveri",
    degree: "10th / Matriculation",
    period: "May 2020",
    score: "93.60%",
  },
];

const CERTS = [
  { name: "Machine Learning with Python", issuer: "Infosys TechA Program", year: "2025" },
  { name: "Advanced Data Structures & Competitive Coding", issuer: "Tri-Pillar Solutions", year: "2025" },
];

function Tag({ children }) {
  return (
    <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
      {children}
    </span>
  );
}

function SectionHeading({ children }) {
  return (
    <h2 className="mb-6 text-xs font-bold uppercase tracking-wider text-gray-500">
      {children}
    </h2>
  );
}

export default function App() {
  const email = "rohitbanakar18@gmail.com";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* NAV */}
      <nav className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4">
          <a href="#top" className="text-[15px] font-bold tracking-tight">
            Rohit S Banakar
          </a>
          <ul className="hidden gap-6 sm:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-sm text-gray-500 transition-colors hover:text-gray-900"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main id="top" className="mx-auto max-w-content px-6">
        {/* HERO */}
        <section id="about" className="pb-12 pt-16 sm:pt-20">
          <p className="mb-2 text-sm font-semibold text-accent">
            Open to work — Graduate Engineer Trainee
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-[42px]">
            Rohit S Banakar
          </h1>
          <p className="mt-2 text-lg text-gray-500">Full Stack Developer · Java &amp; MERN</p>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-gray-500">
            Computer Science graduate building backend APIs and full-stack
            products with Java, Spring Boot, and the MERN stack. I care about
            clean MVC design, secure authentication, and code that's easy to
            read.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900"
            >
              Get in touch
            </a>
          </div>
        </section>

        {/* SUMMARY */}
        <section className="border-t border-gray-200 py-10">
          <SectionHeading>Summary</SectionHeading>
          <p className="max-w-[65ch] text-[15.5px] leading-relaxed text-gray-500">
            Hands-on experience in Java, object-oriented design, REST API
            development, and full-stack engineering with React.js, Node.js,
            Express.js, and the MERN stack — including building and consuming
            REST APIs, MVC architecture, JWT authentication, SQL/NoSQL
            databases, and Git-based workflows. Published researcher in
            LLM-assisted debugging, currently seeking a Graduate Engineer
            Trainee — Technology role focused on backend API development and
            scalable enterprise software engineering.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="border-t border-gray-200 py-10">
          <SectionHeading>Experience</SectionHeading>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-bold">{EXPERIENCE.title}</span>
              <span className="whitespace-nowrap text-sm text-gray-500">
                {EXPERIENCE.period}
              </span>
            </div>
            <div className="mb-3 mt-1 text-sm font-semibold text-accent">
              {EXPERIENCE.company}
            </div>
            <ul className="list-disc space-y-1.5 pl-5">
              {EXPERIENCE.points.map((pt, i) => (
                <li key={i} className="text-[14.5px] leading-relaxed text-gray-500">
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="border-t border-gray-200 py-10">
          <SectionHeading>Projects</SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            {PROJECTS.map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-gray-200 bg-gray-50 p-6"
              >
                <div className="mb-2 text-[15.5px] font-bold">{p.name}</div>
                <p className="mb-4 text-sm leading-relaxed text-gray-500">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="border-t border-gray-200 py-10">
          <SectionHeading>Skills</SectionHeading>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
            {SKILLS.map((s) => (
              <div key={s.group}>
                <div className="mb-2.5 text-[12.5px] font-bold">{s.group}</div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <Tag key={it}>{it}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="border-t border-gray-200 py-10">
          <SectionHeading>Education</SectionHeading>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            {EDUCATION.map((e, i) => (
              <div
                key={e.school}
                className={`flex flex-wrap justify-between gap-4 py-3.5 ${
                  i !== EDUCATION.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                <div>
                  <div className="text-[14.5px] font-semibold">{e.school}</div>
                  <div className="mt-0.5 text-[13.5px] text-gray-500">{e.degree}</div>
                </div>
                <div className="whitespace-nowrap text-right text-[13px] text-gray-500">
                  {e.period}
                  <br />
                  <span className="font-bold text-gray-900">{e.score}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="border-t border-gray-200 py-10">
          <SectionHeading>Certifications</SectionHeading>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
            {CERTS.map((c, i) => (
              <div
                key={c.name}
                className={`flex flex-wrap justify-between gap-4 py-3.5 ${
                  i !== CERTS.length - 1 ? "border-b border-gray-200" : ""
                }`}
              >
                <div>
                  <div className="text-[14.5px] font-semibold">{c.name}</div>
                  <div className="mt-0.5 text-[13.5px] text-gray-500">{c.issuer}</div>
                </div>
                <div className="whitespace-nowrap text-[13px] text-gray-500">{c.year}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-gray-200 py-10">
          <SectionHeading>Contact</SectionHeading>
          <p className="mb-5 max-w-[60ch] text-[15.5px] leading-relaxed text-gray-500">
            Open to Graduate Engineer Trainee and backend/full-stack roles.
            Reach out directly — I usually reply within a day.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`mailto:${email}`}
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm transition-colors hover:border-accent"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                Email
              </span>
              <span className="font-semibold">{email}</span>
            </a>
            <a
              href="tel:+918951518058"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm transition-colors hover:border-accent"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                Phone
              </span>
              <span className="font-semibold">+91 89515 18058</span>
            </a>
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                Location
              </span>
              <span className="font-semibold">Davangere, Karnataka, India</span>
            </div>
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm transition-colors hover:border-accent"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                GitHub
              </span>
              <span className="font-semibold">GitHub</span>
            </a>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 py-10 text-[13px] text-gray-500">
          <div>© {new Date().getFullYear()} Rohit S Banakar</div>
          <div className="rounded-full bg-accent-soft px-3 py-1 text-[12.5px] font-bold text-accent">
            Built with React &amp; Tailwind CSS
          </div>
        </footer>
      </main>
    </div>
  );
}
