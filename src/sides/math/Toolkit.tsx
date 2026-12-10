import type { ReactNode } from "react";
import { useMathSide } from "./mathSideContext";

type Topic = { name: string; formula: ReactNode; note: string };

const TOPICS: Topic[] = [
  {
    name: "Linear Algebra",
    formula: (
      <>
        A<b>v</b> = λ<b>v</b>
      </>
    ),
    note: "the vector that stays on its own line",
  },
  {
    name: "Probability",
    formula: <>P(A | B) = P(B | A) P(A) ⁄ P(B)</>,
    note: "update your beliefs",
  },
  {
    name: "Statistics",
    formula: <>x̄ ± z · σ ⁄ √n</>,
    note: "how sure are we?",
  },
  {
    name: "Discrete Math",
    formula: (
      <>
        Σ<sub>k</sub> C(n, k) = 2<sup>n</sup>
      </>
    ),
    note: "every subset, counted once",
  },
  {
    name: "Proofs",
    formula: <>Suppose not. … ⊥ ∎</>,
    note: "assume the opposite, find the absurdity",
  },
  {
    name: "Optimization",
    formula: (
      <>
        ∇f(x<sup>*</sup>) = 0
      </>
    ),
    note: "the bottom of the bowl",
  },
  {
    name: "Machine Learning",
    formula: <>θ ← θ − η ∇L(θ)</>,
    note: "walk downhill, repeat",
  },
];

export default function Toolkit() {
  const { onSwitch } = useMathSide();

  return (
    <div className="toolkit">
      <p className="chalkLead">
        The mathematical side of the toolkit, one formula each. Tools of the trade:{" "}
        <b>MATLAB</b> and <b>Python</b>.
      </p>

      <div className="toolkitGrid">
        {TOPICS.map((topic) => (
          <article key={topic.name} className="toolCard">
            <h3>{topic.name}</h3>
            <p className="formula">{topic.formula}</p>
            <p className="toolNote">{topic.note}</p>
          </article>
        ))}
      </div>

      <button type="button" className="chalkLink" onClick={onSwitch}>
        The software side of the toolkit lives on the CS side →
      </button>
    </div>
  );
}
