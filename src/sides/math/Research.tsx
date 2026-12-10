import type { CSSProperties } from "react";

type Particle = { id: string; x: number; y: number; r: number };

// particles suspended in a fluid, drawn as a graph: particles are nodes, nearby pairs interact
const PARTICLES: Particle[] = [
  { id: "a", x: 165, y: 125, r: 15 },
  { id: "b", x: 98, y: 88, r: 11 },
  { id: "c", x: 228, y: 76, r: 12 },
  { id: "d", x: 238, y: 168, r: 13 },
  { id: "e", x: 120, y: 190, r: 12 },
  { id: "f", x: 40, y: 140, r: 10 },
  { id: "g", x: 300, y: 118, r: 10 },
  { id: "h", x: 196, y: 228, r: 9 },
  { id: "i", x: 52, y: 40, r: 9 },
  { id: "j", x: 296, y: 214, r: 11 },
];

/** pairs closer than this interact (an edge in the graph) */
const CUTOFF = 96;

/** the particle being updated */
const TARGET = "a";

const particle = (id: string) => PARTICLES.find((p) => p.id === id)!;
const distance = (p: Particle, q: Particle) => Math.hypot(p.x - q.x, p.y - q.y);

const EDGES = PARTICLES.flatMap((p, i) =>
  PARTICLES.slice(i + 1)
    .filter((q) => distance(p, q) < CUTOFF)
    .map((q) => [p, q] as const)
);

const target = particle(TARGET);
const NEIGHBOURS = PARTICLES.filter((p) => p.id !== TARGET && distance(p, target) < CUTOFF);

export default function Research() {
  return (
    <div className="mGrid2">
      <section className="chalkBox">
        <p className="chalkKicker">HIGNN · Research Intern · Summer 2024</p>
        <h2 className="chalkText">Graphs that simulate particles</h2>
        <p>
          Particles suspended in a fluid push and pull on each other through the fluid around them.
          HIGNN, the Hydrodynamic Interaction Graph Neural Network, simulates these systems by
          treating particles as the nodes of a graph and their interactions as its edges. I worked on
          it in Prof. Wenxiao Pan's research group at the University of Wisconsin–Madison.
        </p>

        <p className="formula formulaWide">
          h<sub>v</sub>
          <sup>(k+1)</sup> = σ( W<sup>(k)</sup> · AGG{"{"} h<sub>u</sub>
          <sup>(k)</sup> : u ∈ N(v) {"}"} )
          <span className="formulaNote">each particle hears from its neighbours, k times over</span>
        </p>

        <ul className="chalkList">
          <li>Developed the Python interface for HIGNN, connecting user-facing Python to the C++ computational backend.</li>
          <li>Code was merged into the project, making the simulation framework usable from Python.</li>
          <li>Optimized the data pipeline, cutting preprocessing time by 35%.</li>
          <li>Documented the framework to help new contributors get started.</li>
        </ul>

        <div className="chalkTags">
          <span>PyTorch Geometric</span>
          <span>Python</span>
          <span>C++</span>
          <span>Graph Neural Networks</span>
        </div>
      </section>

      <figure className="particleDiagram">
        <svg
          viewBox="0 0 340 260"
          role="img"
          aria-label="Particles drawn as a graph, with nearby particles passing messages to one particle"
        >
          <circle className="chalkStroke cutoffRing" cx={target.x} cy={target.y} r={CUTOFF} />

          <g className="chalkStroke">
            {EDGES.map(([p, q]) => (
              <line key={`${p.id}-${q.id}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} />
            ))}
          </g>

          {NEIGHBOURS.map((from, i) => (
            <circle
              key={from.id}
              className="messageDot"
              r="4"
              style={
                {
                  offsetPath: `path("M ${from.x} ${from.y} L ${target.x} ${target.y}")`,
                  animationDelay: `${i * 0.4}s`,
                } as CSSProperties
              }
            />
          ))}

          {PARTICLES.map((p) => (
            <circle
              key={p.id}
              className={`particle ${p.id === TARGET ? "isTarget" : ""} ${NEIGHBOURS.includes(p) ? "isNeighbour" : ""}`}
              cx={p.x}
              cy={p.y}
              r={p.r}
            />
          ))}

          <text className="chalkLabelSmall" x={target.x - 5} y={target.y + 5}>
            v
          </text>
          <text className="chalkLabelSmall" x="12" y="250">
            dashed ring: who counts as a neighbour
          </text>
        </svg>
        <figcaption>fig. 2: message passing, one round</figcaption>
      </figure>
    </div>
  );
}
