import { useMathSide } from "./mathSideContext";

export default function MathHome() {
  const { goTo } = useMathSide();

  return (
    <div className="mHome">
      <div className="mHomeText">
        <p className="chalkKicker">Lecture 0 · Introductions</p>
        <h2 className="mHomeName chalkText">Jiaming (Jerry) Meng</h2>

        <dl className="proof">
          <div>
            <dt>Definition.</dt>
            <dd>
              Jerry is a dual-degree student at The Ohio State University: a B.S. in Mathematics and
              a B.E. in Computer Science &amp; Engineering, both expected May 2027.
            </dd>
          </div>
          <div>
            <dt>Claim.</dt>
            <dd>
              Jerry ∈ <i>Mathematicians</i> ∩ <i>Rocket Scientists</i> ∩ <i>Cat Lovers</i>.
            </dd>
          </div>
          <div>
            <dt>Proof.</dt>
            <dd>
              <ol className="proofSteps">
                <li>
                  ∈ <i>Mathematicians</i>: see the{" "}
                  <button type="button" className="chalkLink" onClick={() => goTo(4)}>
                    Toolkit
                  </button>{" "}
                  and{" "}
                  <button type="button" className="chalkLink" onClick={() => goTo(3)}>
                    Research
                  </button>
                  .
                </li>
                <li>
                  ∈ <i>Rocket Scientists</i>: see{" "}
                  <button type="button" className="chalkLink" onClick={() => goTo(1)}>
                    Rocketry
                  </button>{" "}
                  and the{" "}
                  <button type="button" className="chalkLink" onClick={() => goTo(2)}>
                    Orbit Lab
                  </button>
                  .
                </li>
                <li>
                  ∈ <i>Cat Lovers</i>: classified. <span className="chalkWhisper">(↑ ↑ ↓ ↓ …)</span>
                </li>
              </ol>
              <span className="qed" aria-label="end of proof">
                ∎
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <figure className="polaroid">
        <span className="tape" aria-hidden="true" />
        <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Portrait of Jerry Meng" />
        <figcaption>exhibit A</figcaption>
      </figure>

      <div className="mHomeDoodles" aria-hidden="true">
        <span style={{ left: "2%", top: "4%", rotate: "-5deg" }}>
          e<sup>iπ</sup> + 1 = 0
        </span>
        <span style={{ right: "4%", top: "2%", rotate: "4deg" }}>
          ∫<sub>0</sub>
          <sup>∞</sup> e<sup>−x²</sup> dx = √π ⁄ 2
        </span>
        <span style={{ left: "38%", bottom: "4%", rotate: "3deg" }}>
          F = G m₁m₂ ⁄ r²
        </span>
      </div>
    </div>
  );
}
