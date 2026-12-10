import Entity from "./Entity";

type Entry = {
  classname: string;
  target: string;
  org: string;
  role: string;
  dates?: string;
  bullets: string[];
  tags: string[];
};

const ENTRIES: Entry[] = [
  {
    classname: "info_internship",
    target: "hignn",
    org: "HIGNN",
    role: "Project Intern",
    dates: "May – Aug 2024",
    bullets: [
      "Developed the Python interface for HIGNN, a graph neural network framework for simulating hydrodynamically interacting particle systems.",
      "Integrated the C++ backend with Python APIs, making it easier for researchers to use and extend.",
      "Optimized the data pipeline, cutting preprocessing time by 35%.",
      "Documented the framework to help new contributors get started.",
    ],
    tags: ["PyTorch Geometric", "Python", "C++"],
  },
  {
    classname: "info_team",
    target: "buckeye_space_launch",
    org: "Buckeye Space Launch Initiative · NASA Student Launch",
    role: "Engineering team member",
    dates: "2022 – 2024",
    bullets: [
      "Designed, built, and launched a Level 3 certified rocket as part of a 20-member engineering team.",
      "Improved the Arduino communication systems, cutting latency by 20% and making them more reliable.",
      "Integrated sensors and telemetry for real-time flight data collection.",
    ],
    tags: ["Arduino", "Embedded", "Telemetry"],
  },
  {
    classname: "info_web",
    target: "lambda_phi_epsilon_site",
    org: "Lambda Phi Epsilon",
    role: "Website developer",
    dates: "Aug 2022 – Present",
    bullets: [
      "Developed an informational website with an integrated Stripe-based merchandise store.",
      "The storefront handles up to $1,000 a year in transactions.",
      "Manage hosting, plugin configuration, and analytics monitoring.",
    ],
    tags: ["Web", "Stripe", "Hosting"],
  },
  {
    classname: "info_hackathon",
    target: "wildhack_2024",
    org: "WildHack 2024",
    role: "2nd place · 12-hour hackathon",
    dates: "Aug 2024",
    bullets: [
      "Built a full-stack, cross-platform study-group matching app in Flutter.",
      "Implemented geolocation and preference-based matching.",
      "Shipped an MVP with login, session management, and real-time chat as a team.",
    ],
    tags: ["Flutter", "Dart", "Full-Stack"],
  },
  {
    classname: "info_leadership",
    target: "multicultural_greek_council",
    org: "Multicultural Greek Council · Ohio State",
    role: "Executive Vice President",
    dates: "Jan – Dec 2025",
    bullets: [
      "Supported the executive board in planning and coordination across member organizations.",
      "Coordinate monthly community events with 70+ attendees to promote cultural awareness.",
      "Led a fundraising initiative that raised $2,000 for Lutheran Social Service.",
    ],
    tags: ["Leadership", "Events", "Fundraising"],
  },
];

export default function CsExperience() {
  return (
    <div className="experienceGrid">
      {ENTRIES.map((entry) => (
        <Entity
          key={entry.target}
          info={{
            classname: entry.classname,
            targetname: entry.target,
            role: entry.role,
            ...(entry.dates ? { dates: entry.dates } : {}),
          }}
        >
          <article className="expCard">
            <div className="expTop">
              <span className="expClass">{entry.classname}</span>
              {entry.dates ? <span className="expDates">{entry.dates}</span> : null}
            </div>
            <h3>{entry.org}</h3>
            <p className="expRole">{entry.role}</p>
            <ul>
              {entry.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <div className="techTags">
              {entry.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </article>
        </Entity>
      ))}
    </div>
  );
}
