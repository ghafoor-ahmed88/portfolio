// src/app/page.tsx
import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaPython,
  FaDatabase,
  FaJava,
} from "react-icons/fa";
import {
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiExpress,
  SiJavascript,
  SiPostman,
} from "react-icons/si";

type SkillItem = { label: string; icon: React.ReactNode; color: string };

export default function Home() {
  const aboutParagraphs = [
    "I’m Abdul Ghafoor Ahmed, an AI Engineer and Backend Developer with over 1 years of hands-on experience building clean, efficient, and user-friendly web applications. I focus on developing intelligent systems and data-driven solutions that deliver real value and meaningful user experiences.",
    "My journey in computer science includes working on AI chatbots, enterprise-level applications, and analytics dashboards. Over the years, I’ve gained practical experience with React, Node.js, MongoDB, and data analytics using Python and Power BI.",
    "I’m driven by problem-solving through code and continuously learning new technologies to strengthen my skills and build better, more scalable solutions.",
  ];

  // Brand colors (professional + modern)
  const C = {
    accent: "#22c55e", // emerald
    accent2: "#3b82f6", // blue
    card: "bg-white/5",
    border: "border-white/10",
    textMuted: "text-white/70",
  };

  const skillGroups: Array<{ title: string; items: SkillItem[] }> = [
    {
      title: "Frontend",
      items: [
        { label: "React", icon: <FaReact />, color: "#61DAFB" },
        { label: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
        { label: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
        { label: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
      ],
    },
    {
      title: "Backend",
      items: [
        { label: "Node.js", icon: <FaNodeJs />, color: "#3C873A" },
        { label: "Express", icon: <SiExpress />, color: "#ffffff" },
      ],
    },
    {
      title: "Databases",
      items: [
        { label: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
        { label: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1" },
        { label: "MySQL", icon: <SiMysql />, color: "#4479A1" },
      ],
    },
    {
      title: "AI & Data",
      items: [
        { label: "Python", icon: <FaPython />, color: "#3776AB" },
        // Not all have official icons in react-icons, so use a clean database icon
        { label: "Power BI", icon: <FaDatabase />, color: "#F2C811" },
        { label: "Pandas", icon: <FaDatabase />, color: "#E879F9" },
        { label: "NumPy", icon: <FaDatabase />, color: "#22d3ee" },
        { label: "Tableau", icon: <FaDatabase />, color: "#60a5fa" },
      ],
    },
    {
      title: "Tools",
      items: [
        { label: "Git", icon: <FaGitAlt />, color: "#F05032" },
        { label: "GitHub", icon: <FaGithub />, color: "#ffffff" },
        { label: "Docker", icon: <FaDocker />, color: "#2496ED" },
        { label: "Postman", icon: <SiPostman />, color: "#FF6C37" },
      ],
    },
    {
      title: "Other",
      items: [{ label: "Java", icon: <FaJava />, color: "#f97316" }],
    },
  ];

  const projects = [
    {
      title: "Website Chatbot",
      subtitle: "Agentic AI",
      description:
        "AI-powered chatbot that answers user queries using internal documents and structured knowledge to improve information access on the website.",
      highlights: [
        "Knowledge-based Q&A flow for quick product/service information retrieval",
        "Clean separation between ingestion, knowledge base, and chatbot logic",
      ],
      tags: ["AI", "Chatbot", "Knowledge Base"],
      links: [
        { label: "GitHub", href: "#" },

      ],
    },
    {
      title: "Health Expenditure Dashboard",
      subtitle: "Power BI",
      description:
        "Interactive dashboard to analyze healthcare expenditure trends and KPIs with clear visuals for decision-making.",
      highlights: [
        "Trends + KPI visuals with a user-friendly layout",
        "Focus on readability and insight-driven reporting",
      ],
      tags: ["Power BI", "Analytics", "Dashboards"],
      links: [{ label: "Report", href: "#" }],
    },
    {
      title: "Hotel Operation Management System",
      subtitle: "Java + Scene Builder",
      description:
        "Desktop system to manage room booking, billing, and hotel resources using OOP principles.",
      highlights: ["Modular OOP structure", "Workflow handling for booking and billing"],
      tags: ["Java", "OOP"],
      links: [{ label: "GitHub", href: "#" }],
    },
    {
      title: "Tour Planner Website",
      subtitle: "React + HTML/CSS/JS",
      description: "Responsive UI for planning tours with dynamic interaction and clean layout.",
      highlights: ["Mobile-friendly layout", "Component-based UI using React"],
      tags: ["React", "Frontend"],
      links: [
        { label: "GitHub", href: "#" },
        { label: "Live", href: "#" },
      ],
    },
        {
      title: "Real-time Chatting Application",
      subtitle: "React + Python",
      description:
        "Real-time messaging platform supporting text chat, file sharing, and audio/video calling with low-latency communication.",
      highlights: [
        "Secure login and session handling for authenticated users",
        "Offline message queuing so users receive missed messages when they reconnect",
        "Peer-to-peer media streaming using WebRTC for audio and video calls",
      ],
      tags: ["FastAPI", "WebSockets", "WebRTC"],
      links: [
        { label: "GitHub", href: "https://github.com/ghafoor-ahmed88/chatting-app" },

      ],
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950 text-white">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="font-semibold tracking-tight">
            Abdul Ghafoor Ahmed{" "}
            <span className="ml-2 text-xs font-medium px-2 py-1 rounded-full border border-white/10 text-white/70">
              Portfolio
            </span>
          </div>
          <nav className="hidden gap-5 text-sm text-white/70 md:flex">
            <a className="hover:text-white" href="#about">About</a>
            <a className="hover:text-white" href="#skills">Skills</a>
            <a className="hover:text-white" href="#projects">Projects</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className={`rounded-3xl border ${C.border} ${C.card} p-8 shadow-lg`}>
          <p className="text-sm text-white/70">
            <span
              className="mr-2 inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: C.accent }}
            />
            AI Engineer & Backend Developer
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            I build intelligent applications and dashboards that turn{" "}
            <span style={{ color: C.accent2 }}>data</span> into{" "}
            <span style={{ color: C.accent }}>decisions</span>.
          </h1>

          <p className="mt-4 max-w-3xl text-white/70">
            Computer Science student at UBIT Karachi. Hands-on experience across React, Node.js,
            MongoDB, and data analytics using Python and Power BI.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-950 hover:opacity-90"
              style={{ backgroundColor: C.accent }}
            >
              View Projects
            </a>

            <a
              href="#contact"
              className={`rounded-xl border ${C.border} px-4 py-2 text-sm font-medium hover:bg-white/10`}
            >
              Contact
            </a>

            <a
              href="/resume.pdf"
              className={`rounded-xl border ${C.border} px-4 py-2 text-sm font-medium hover:bg-white/10`}
            >
              Download Resume
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/60">
            <span>📧 abdulghafoorahmed03@gmail.com</span>
            <span>📍 Karachi, Pakistan</span>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-semibold">About</h2>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div className="mt-5 space-y-4 text-white/70">
          {aboutParagraphs.map((p) => (
            <p key={p} className="max-w-4xl leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <p className="mt-2 max-w-3xl text-sm text-white/60">
          Grouped by domain for quick scanning (Frontend, Backend, Databases, AI & Data, Tools).
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillBox key={group.title} title={group.title}>
              {group.items.map((s) => (
                <Skill key={`${group.title}-${s.label}`} icon={s.icon} label={s.label} color={s.color} />
              ))}
            </SkillBox>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <p className="mt-2 max-w-3xl text-sm text-white/60">
      
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} accent={C.accent} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
        <div className={`rounded-3xl border ${C.border} ${C.card} p-8`}>
          <h2 className="text-2xl font-semibold">Contact</h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Have a project, role, or collaboration in mind? Feel free to reach out — I’m always open to new opportunities.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=abdulghafoorahmed03@gmail.com&su=Portfolio%20Contact&body=Hi%20Abdul%2C%0A%0A"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl border ${C.border} px-4 py-2 text-sm font-medium hover:bg-white/10`}
              style={{ backgroundColor: C.accent2 }}
            >
              Email via Gmail
            </a>

            <a
              href="https://outlook.live.com/mail/0/deeplink/compose?to=abdulghafoorahmed03@gmail.com&subject=Portfolio%20Contact&body=Hi%20Abdul%2C%0A%0A"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl border ${C.border} px-4 py-2 text-sm font-medium hover:bg-white/10`}
            >
              Email via Outlook
            </a>

            <a
              href="https://www.linkedin.com/in/abdul-ghafoor-ahmed-840543294"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl border ${C.border} px-4 py-2 text-sm font-medium hover:bg-white/10`}
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/ghafoor-ahmed88"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-xl border ${C.border} px-4 py-2 text-sm font-medium hover:bg-white/10`}
            >
              GitHub
            </a>
          </div>

          <p className="mt-6 text-xs text-white/50">
            
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Abdul Ghafoor Ahmed —
      </footer>
    </main>
  );
}

/* ---------------- Components ---------------- */

function SkillBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <h3 className="mb-4 text-sm font-semibold text-white/80">{title}</h3>
      <div className="grid grid-cols-2 gap-3">{children}</div>
    </div>
  );
}

function Skill({ icon, label, color }: { icon: React.ReactNode; label: string; color: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-3 hover:bg-white/5 transition">
      <div className="text-xl" style={{ color }}>
        {icon}
      </div>
      <span className="text-sm text-white/80">{label}</span>
    </div>
  );
}

function ProjectCard({
  project,
  accent,
}: {
  project: {
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    tags: string[];
    links: { label: string; href: string }[];
  };
  accent: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm text-white/60">{project.subtitle}</p>
        </div>
      </div>

      <p className="mt-3 text-sm text-white/70">{project.description}</p>

      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/70">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-3 text-sm">
        {project.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/10 px-3 py-2 hover:bg-white/10 transition"
            style={l.href !== "#" ? {} : { opacity: 0.7 }}
          >
            <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
