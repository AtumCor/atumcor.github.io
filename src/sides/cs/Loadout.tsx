import Entity from "./Entity";
import { useEditor } from "./editorContext";

type Quality = "unique" | "strange" | "vintage" | "genuine" | "unusual";

type Item = {
  slot: string;
  quality: Quality;
  name: string;
  level: string;
  glyph: string;
  neutral?: string;
  good?: string[];
  bad?: string[];
};

const ITEMS: Item[] = [
  {
    slot: "Primary",
    quality: "strange",
    name: "TypeScript / JavaScript",
    level: "Level 50 Programming Language",
    glyph: "TS",
    good: ["Catches bugs before users do", "Powers this entire website"],
    bad: ["Wearer becomes opinionated about `any`"],
  },
  {
    slot: "Secondary",
    quality: "unique",
    name: "Python",
    level: "Level 35 Scripting Language",
    glyph: "Py",
    good: ["35% faster data preprocessing (HIGNN)"],
    bad: ["Whitespace is load-bearing"],
  },
  {
    slot: "Melee",
    quality: "vintage",
    name: "C / C++",
    level: "Level 40 Systems Language",
    glyph: "C++",
    good: ["Bridges C++ backends to Python APIs"],
    bad: ["No refunds on segfaults"],
  },
  {
    slot: "PDA",
    quality: "genuine",
    name: "Java",
    level: "Level 30 Object-Oriented Toolkit",
    glyph: "J",
    good: ["Everything is an object"],
    bad: ["+100% verbosity"],
  },
  {
    slot: "Building",
    quality: "unique",
    name: "HTML / CSS",
    level: "Level 45 Construction Kit",
    glyph: "</>",
    good: ["Builds sites for friends and student orgs"],
  },
  {
    slot: "Action",
    quality: "strange",
    name: "Arduino",
    level: "Level 20 Microcontroller",
    glyph: "⚡",
    good: ["20% lower telemetry latency, on a Level 3 rocket"],
  },
  {
    slot: "Cosmetic",
    quality: "unusual",
    name: "Bilingualism",
    level: "Level 99 Language Pack",
    glyph: "文",
    neutral: "English · Mandarin Chinese (bilingual) · Japanese (novice)",
  },
];

const QUALITY_PREFIX: Record<Quality, string> = {
  unique: "",
  strange: "Strange ",
  vintage: "Vintage ",
  genuine: "Genuine ",
  unusual: "Unusual ",
};

type Tech = { id: string; name: string; col: number; row: number; packs: number; requires?: string[] };

// a small research tree: columns 0-3, rows 0-2
const TECH: Tech[] = [
  { id: "git", name: "Git", col: 0, row: 0, packs: 1 },
  { id: "linux", name: "Linux / Unix", col: 1, row: 0, packs: 1 },
  { id: "rest", name: "REST APIs", col: 2, row: 0, packs: 1 },
  { id: "vscode", name: "VS Code", col: 3, row: 0, packs: 1 },
  { id: "github", name: "GitHub Workflow", col: 0, row: 1, packs: 2, requires: ["git"] },
  { id: "docker", name: "Docker", col: 1, row: 1, packs: 2, requires: ["linux"] },
  { id: "node", name: "Node.js", col: 2, row: 1, packs: 2, requires: ["rest"] },
  { id: "postgres", name: "PostgreSQL", col: 3, row: 1, packs: 2, requires: ["rest"] },
  { id: "agile", name: "Agile / Scrum", col: 0, row: 2, packs: 3, requires: ["github"] },
  { id: "tailwind", name: "Tailwind", col: 1, row: 2, packs: 3 },
  { id: "fullstack", name: "Full-Stack", col: 2, row: 2, packs: 4, requires: ["node", "postgres", "tailwind"] },
  { id: "ruby", name: "Ruby", col: 3, row: 2, packs: 3 },
];

const PACK_COLORS = ["#e0524e", "#5cb85c", "#4ea1ff", "#a970d6"];

const pos = (t: Tech) => ({ x: 12.5 + t.col * 25, y: 16 + t.row * 34 });

export default function Loadout() {
  const { unusual } = useEditor();

  return (
    <div className="loadout">
      <section>
        <header className="csSubheader">
          <h2>Loadout</h2>
          <p>Languages I carry into every match. Hover an item to inspect it.</p>
        </header>

        <div className="tfGrid">
          {ITEMS.map((item) => {
            const quality = unusual ? "unusual" : item.quality;
            return (
              <Entity
                key={item.name}
                info={{
                  classname: "tf_wearable_skill",
                  targetname: item.name.toLowerCase().replace(/\W+/g, "_"),
                  slot: item.slot.toLowerCase(),
                  quality,
                }}
              >
                <article className={`tfItem q-${quality}`}>
                  <span className="tfSlot">{item.slot}</span>
                  <span className="tfIcon" aria-hidden="true">
                    {item.glyph}
                  </span>
                  <h3 className="tfName">
                    {QUALITY_PREFIX[quality]}
                    {item.name}
                  </h3>
                  <p className="tfLevel">{item.level}</p>
                  {item.neutral ? <p className="tfAttr tfAttr--neutral">{item.neutral}</p> : null}
                  {item.good?.map((g) => (
                    <p key={g} className="tfAttr tfAttr--good">
                      {g}
                    </p>
                  ))}
                  {item.bad?.map((b) => (
                    <p key={b} className="tfAttr tfAttr--bad">
                      {b}
                    </p>
                  ))}
                </article>
              </Entity>
            );
          })}
        </div>
      </section>

      <section>
        <header className="csSubheader">
          <h2>Research</h2>
          <p>Tools and technologies unlocked so far.</p>
        </header>

        <div className="techTree">
          <div className="techTreeInner">
            <svg className="techLinks" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {TECH.flatMap((t) =>
                (t.requires ?? []).map((req) => {
                  const from = pos(TECH.find((x) => x.id === req)!);
                  const to = pos(t);
                  return <line key={`${req}-${t.id}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />;
                })
              )}
            </svg>

            {TECH.map((t) => {
              const { x, y } = pos(t);
              return (
                <div key={t.id} className="techSlot" style={{ left: `${x}%`, top: `${y}%` }}>
                  <Entity
                    info={{
                      classname: "technology",
                      targetname: t.id,
                      status: "researched",
                      cost: `${t.packs} science pack${t.packs > 1 ? "s" : ""}`,
                      ...(t.requires ? { requires: t.requires.join(", ") } : {}),
                    }}
                  >
                    <div className="techTile">
                      <span className="techName">{t.name}</span>
                      <span className="techPacks" aria-label={`${t.packs} science packs`}>
                        {PACK_COLORS.slice(0, t.packs).map((c) => (
                          <i key={c} style={{ background: c }} />
                        ))}
                      </span>
                    </div>
                  </Entity>
                </div>
              );
            })}
          </div>
        </div>

        <div className="researchQueue">
          <span className="researchLabel">Researching</span>
          <span className="researchName">Japanese</span>
          <span className="researchBar" aria-hidden="true">
            <span />
          </span>
          <span className="researchStatus">novice</span>
        </div>
      </section>
    </div>
  );
}
