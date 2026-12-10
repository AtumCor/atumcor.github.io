import { useMathSide } from "./mathSideContext";

export default function Rocketry() {
  const { goTo } = useMathSide();

  return (
    <div className="mGrid2">
      <section className="chalkBox">
        <p className="chalkKicker">Buckeye Space Launch Initiative · NASA Student Launch · 2022–2024</p>
        <h2 className="chalkText">Building a Level 3 rocket</h2>

        <ul className="chalkList">
          <li>
            Designed, built, and launched a Level 3 certified high-power rocket as part of a
            20-member engineering team.
          </li>
          <li>Improved the Arduino communication systems, cutting latency by 20% and making them more reliable.</li>
          <li>Integrated sensors and telemetry for real-time flight data collection.</li>
        </ul>

        <div className="formulaBoard">
          <p className="formula">
            Δv = v<sub>e</sub> ln(m<sub>0</sub> ⁄ m<sub>f</sub>)
            <span className="formulaNote">how much speed the propellant buys</span>
          </p>
          <p className="formula">
            F<sub>D</sub> = ½ ρ v² C<sub>D</sub> A<span className="formulaNote">what the air takes back</span>
          </p>
          <p className="formula">
            SM = (x<sub>CP</sub> − x<sub>CG</sub>) ⁄ d ≥ 1
            <span className="formulaNote">stable when CP sits a caliber behind CG</span>
          </p>
        </div>

        <button type="button" className="chalkLink" onClick={() => goTo(2)}>
          Now launch your own in the Orbit Lab →
        </button>
      </section>

      <figure className="rocketDiagram">
        <RocketSchematic />
        <figcaption>fig. 1: not to scale</figcaption>
      </figure>
    </div>
  );
}

function RocketSchematic() {
  return (
    <svg viewBox="0 0 300 500" role="img" aria-label="Chalk diagram of a high-power rocket with labeled parts">
      <g className="chalkStroke">
        {/* nose cone, body tube, fins, nozzle */}
        <path d="M110 18 C130 48 140 80 140 112 L80 112 C80 80 90 48 110 18 Z" />
        <rect x="80" y="112" width="60" height="300" />
        <path d="M80 352 L42 428 L42 450 L80 418 Z" />
        <path d="M140 352 L178 428 L178 450 L140 418 Z" />
        <path d="M95 412 L91 432 L129 432 L125 412" />

        {/* section breaks */}
        <line x1="80" y1="192" x2="140" y2="192" />
        <line x1="80" y1="240" x2="140" y2="240" />
        <line x1="80" y1="304" x2="140" y2="304" />

        {/* leader lines */}
        <line className="leader" x1="128" y1="72" x2="190" y2="72" />
        <line className="leader" x1="140" y1="216" x2="190" y2="216" />
        <line className="leader" x1="140" y1="272" x2="190" y2="272" />
        <line className="leader" x1="128" y1="404" x2="190" y2="404" />
        <line className="leader" x1="170" y1="438" x2="196" y2="452" />

        {/* centre of gravity and centre of pressure markers, and the margin between them */}
        <circle cx="110" cy="262" r="9" />
        <path className="chalkFill" d="M110 262 L110 253 A9 9 0 0 1 119 262 Z M110 262 L110 271 A9 9 0 0 1 101 262 Z" />
        <circle cx="110" cy="336" r="9" />
        <circle className="chalkFill" cx="110" cy="336" r="2.5" />
        <path className="leader" d="M58 262 L50 262 L50 336 L58 336" />
      </g>

      <g className="chalkLabel">
        <text x="196" y="77">nose cone</text>
        <text x="196" y="212">avionics bay</text>
        <text x="196" y="230" className="chalkLabelSmall">Arduino · telemetry</text>
        <text x="196" y="277">main parachute</text>
        <text x="196" y="409">motor</text>
        <text x="202" y="462">fins</text>
        <text x="64" y="258" textAnchor="end">CG</text>
        <text x="64" y="340" textAnchor="end">CP</text>
        <text x="44" y="304" textAnchor="end" className="chalkLabelSmall">
          ≥ 1 cal
        </text>
      </g>
    </svg>
  );
}
