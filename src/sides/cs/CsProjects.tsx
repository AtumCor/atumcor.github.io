import "../../styles/sides/cs-projects.css";
import SiteShowcase, { type ShowcaseSite } from "../../components/ui/SiteShowcase";
import Entity from "./Entity";
import { useEditor } from "./editorContext";
import aaaShot from "../../assets/sites/aaaohiostate.webp";
import brandonShot from "../../assets/sites/brizzy2470.webp";
import matthewShot from "../../assets/sites/vendillium.webp";

type Project = {
  slug: string;
  name: string;
  summary: string;
  tags: string[];
  url?: string;
  date?: { label: string; iso: string };
  badge?: string;
  status?: string;
  /** set once the work has been merged upstream; shown as a green tag */
  accepted?: string;
  tooltip?: string;
};

const FEATURED: Project[] = [
  {
    slug: "self_attendance",
    name: "Self Attendance: Calendar Sync",
    url: "https://github.com/MdFarhan0/Self-Attendance/pull/6",
    date: { label: "Dec 2026", iso: "2026-12" },
    status: "Open source · PR in review",
    summary:
      "Contribution to an open-source Android attendance tracker: optional, read-only calendar sync that links event series to subjects, imports classes in the background, and sends reminders for them.",
    tags: ["Kotlin", "Android", "Room", "Open Source"],
  },
  {
    slug: "chirakey",
    name: "Chirakey: English Localization",
    url: "https://github.com/4mplelab/chirakey/pull/6",
    date: { label: "Dec 2026", iso: "2026-12" },
    status: "Open source",
    accepted: "Merged into Chirakey",
    summary:
      "Contribution to a Japanese desktop app that keeps a ZMK keyboard's keymap on screen: a full English translation, a language setting that applies without a restart, and English user guides.",
    tags: ["Rust", "Tauri", "JavaScript", "Open Source"],
  },
  {
    slug: "car_search",
    name: "Car Search Assistant",
    url: "https://github.com/JESKers/CSE5914",
    date: { label: "Summer 2026", iso: "2026-07" },
    status: "Team project · CSE 5914",
    summary:
      "Car search and recommendation app that answers plain-English requests. I worked on the retrieval-augmented generation (RAG) side, connecting a local LLM to Elasticsearch results.",
    tags: ["Python", "LangChain", "Ollama", "Elasticsearch", "Docker"],
  },
  {
    slug: "object_counting",
    name: "Object Counting",
    url: "https://github.com/AtumCor/CSE5524-ObjectCounting",
    date: { label: "Jul 2026", iso: "2026-07" },
    status: "Team project · CSE 5524",
    summary:
      "Classical computer vision pipeline that detects and counts objects such as coins, pills, and candy in photos, using watershed segmentation to separate items that touch.",
    tags: ["Python", "OpenCV", "scikit-image", "NumPy"],
  },
  {
    slug: "flow_launcher_glazewm",
    name: "GlazeWM for Flow Launcher",
    url: "https://github.com/AtumCor/Flow.Launcher.Plugin.GlazeWM",
    date: { label: "Dec 2026", iso: "2026-12" },
    accepted: "Accepted into Flow Launcher",
    summary:
      "Python plugin for controlling GlazeWM from Flow Launcher, with window search, workspace switching, shortcut lookup, and an optional smart hotkey priority mode (beta) to resolve conflicting shortcuts.",
    tags: ["Python", "Windows API", "CLI", "Automation"],
  },
  {
    slug: "portfolio",
    name: "Portfolio Website",
    url: "https://github.com/AtumCor/atumcor.github.io",
    date: { label: "May 2025", iso: "2025-05" },
    tooltip: "You are looking at it!",
    summary:
      "This site: a dual Math / CS portfolio built with React and TypeScript, with a chalkboard on one side, a level editor on the other, and a few secrets.",
    tags: ["React", "TypeScript", "CSS", "Vite"],
  },
  {
    slug: "lambda_phi_epsilon",
    name: "Lambda Phi Epsilon Website",
    url: "https://www.tosulambdas.com/",
    date: { label: "Autumn 2023", iso: "2023-09" },
    summary:
      "Official organization website built for Lambda Phi Epsilon with a focus on clarity, fast static hosting, and maintainable content structure.",
    tags: ["Jekyll", "HTML", "CSS", "GitHub Pages"],
  },
  {
    slug: "goosechase",
    name: "GooseChase",
    url: "https://github.com/alex-zhang97/goose-chase",
    date: { label: "2024", iso: "2024" },
    summary:
      "Interactive scavenger hunt style web application designed for organizing events, tracking challenges, and coordinating group participation.",
    tags: ["JavaScript", "Web App", "Frontend"],
  },
];

const MORE: Project[] = [
  {
    slug: "digital_wardrobe",
    name: "Digital Wardrobe",
    url: "https://github.com/alex-zhang97/digital-wardrobe",
    summary:
      "Web application for organizing clothing collections and experimenting with outfit combinations through a clean visual interface.",
    tags: ["React", "TypeScript", "Frontend"],
  },
  {
    slug: "studi_buddi",
    name: "Studi-Buddi",
    url: "https://github.com/AtumCor/StudiBudi",
    badge: "2nd place · WildHack 2024",
    summary:
      "Study-partner matching app built in a 12-hour hackathon, with geolocation, preference-based matching, login, sessions, and real-time chat.",
    tags: ["Dart", "Flutter", "Mobile App"],
  },
  {
    slug: "source_platformer",
    name: "Source Movement Platformer",
    summary: "Unity platformer experimenting with Source-style movement and level editor support.",
    tags: ["Unity", "C#", "Game Dev"],
  },
  {
    slug: "factorio_rocket_calc",
    name: "Factorio Rocket Calculator",
    summary: "Planning tool for rocket launches and production flow in Factorio.",
    tags: ["React", "TypeScript", "Tooling"],
  },
  {
    slug: "macro_collection",
    name: "Desktop Macro Collection",
    summary: "Small automation scripts and macros for improving workflows and gameplay efficiency.",
    tags: ["AutoHotkey", "Automation", "Scripting"],
  },
];

const BUILT_FOR_OTHERS: ShowcaseSite[] = [
  {
    name: "Asian American Association",
    url: "https://aaaohiostate.github.io/",
    kind: "Student org · Ohio State",
    summary:
      "Website for the Asian American Association at Ohio State, covering the org's story, e-board, events, and ways to get involved.",
    tags: ["HTML", "CSS", "JavaScript"],
    screenshot: aaaShot,
  },
  {
    name: "Brandon Phan",
    url: "https://brizzy2470.github.io/",
    kind: "Creative portfolio",
    summary:
      "Portfolio for Brandon's photography and design work, with a bold comic-book layout and GSAP-driven animation.",
    tags: ["React", "Vite", "GSAP"],
    screenshot: brandonShot,
  },
  {
    name: "Matthew Tamayo",
    url: "https://vendillium.github.io/",
    kind: "Engineering portfolio",
    summary:
      "Portfolio for an aerospace engineering student, covering education, experience, and engineering projects, with dark mode and a collapsible sidebar.",
    tags: ["React", "Vite"],
    screenshot: matthewShot,
  },
];

const entityInfo = (p: Project, classname: string) => ({
  classname,
  targetname: p.slug,
  tech: p.tags.join(", "),
  ...(p.date ? { date: p.date.label } : {}),
  ...(p.badge ? { award: p.badge } : {}),
  ...(p.status ? { status: p.status } : {}),
  ...(p.accepted ? { accepted: p.accepted } : {}),
  url: p.url ?? "(not public yet)",
});

function ProjectTitle({ project }: { project: Project }) {
  return (
    <h3>
      {project.name}
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className={`projectLink ${project.tooltip ? "portfolioLink" : ""}`}
          aria-label={`Open ${project.name}`}
        >
          ↗{project.tooltip ? <span className="projectTooltip">{project.tooltip}</span> : null}
        </a>
      ) : null}
    </h3>
  );
}

export default function CsProjects() {
  const { select } = useEditor();

  return (
    <>
      <section className="projectsSection">
        <div className="featuredProjectsGrid">
          {FEATURED.map((p) => (
            <Entity key={p.slug} info={entityInfo(p, "prop_project_featured")}>
              <article className="featuredProjectCard">
                <div className="projectCardTop">
                  <span className="projectEyebrow">{p.status ?? "Featured"}</span>
                  {p.date ? <time dateTime={p.date.iso}>{p.date.label}</time> : null}
                </div>
                {p.accepted ? <span className="projectBadge projectBadge--accepted">✓ {p.accepted}</span> : null}
                <ProjectTitle project={p} />
                <p className="projectSummary">{p.summary}</p>
                <div className="techTags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            </Entity>
          ))}
        </div>
      </section>

      <section className="projectsSection moreProjectsSection">
        <header className="projectsSubheader">
          <h2>More Projects</h2>
          <p>Smaller builds, experiments, and works in progress.</p>
        </header>

        <div className="compactProjectsGrid">
          {MORE.map((p) => (
            <Entity key={p.slug} info={entityInfo(p, "prop_project")}>
              <article className="compactProjectCard">
                {p.badge ? <span className="projectBadge">{p.badge}</span> : null}
                <ProjectTitle project={p} />
                <p>{p.summary}</p>
                <div className="techTags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            </Entity>
          ))}
        </div>
      </section>

      <section className="projectsSection moreProjectsSection">
        <header className="projectsSubheader">
          <h2>Built for Friends &amp; Orgs</h2>
          <p>
            Sites I designed and built for other people and student organizations. Click a preview to
            try the live site.
          </p>
        </header>

        <SiteShowcase
          sites={BUILT_FOR_OTHERS}
          onInspect={(site) =>
            select({
              classname: "prop_website",
              targetname: site.name.toLowerCase().replace(/\W+/g, "_"),
              tech: site.tags.join(", "),
              url: site.url,
            })
          }
        />
      </section>
    </>
  );
}
