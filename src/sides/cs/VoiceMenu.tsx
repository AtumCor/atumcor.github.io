import Entity from "./Entity";
import { useEditor } from "./editorContext";
import { CONTACT_LINKS, linkProps, type ContactLink } from "../../data/contact";

const VOICE_LINES: { id: ContactLink["id"]; line: string; action: string }[] = [
  { id: "email", line: "MEDIC!", action: "Email me" },
  { id: "linkedin", line: "Thanks!", action: "Connect on LinkedIn" },
  { id: "github", line: "Go! Go! Go!", action: "Browse my GitHub" },
  { id: "instagram", line: "Cheers!", action: "Follow on Instagram" },
  { id: "resume", line: "Need a dispenser here!", action: "Grab my resume" },
];

export default function VoiceMenu() {
  const { runCommand } = useEditor();

  return (
    <div className="contactLayout">
      <div className="contactPitch">
        <h2>Let's build something.</h2>
        <p>
          Internships, collaborations, or questions: the fastest way to reach me is email. Or open the
          console with <kbd>`</kbd> and type <code>sudo hire jerry</code>.
        </p>
        <p className="contactFunFact">
          Fun fact: press <kbd>Space</kbd> a few times.
        </p>
      </div>

      <Entity info={{ classname: "voice_menu", targetname: "contact", options: String(VOICE_LINES.length) }}>
        <nav className="voiceMenu" aria-label="Contact links">
          <p className="voiceMenuTitle">Voice Menu 1</p>
          <ol>
            {VOICE_LINES.map((v, i) => {
              const link = CONTACT_LINKS.find((l) => l.id === v.id)!;
              return (
                <li key={v.id}>
                  <a {...linkProps(link)}>
                    <span className="voiceKey">{i + 1}.</span>
                    <span className="voiceLine">{v.line}</span>
                    <span className="voiceAction">
                      {v.action} <span className="voiceValue">{link.value}</span>
                    </span>
                  </a>
                </li>
              );
            })}
            <li>
              <button type="button" onClick={() => runCommand("disconnect")}>
                <span className="voiceKey">0.</span>
                <span className="voiceLine">Exit</span>
                <span className="voiceAction">back to the doors</span>
              </button>
            </li>
          </ol>
        </nav>
      </Entity>
    </div>
  );
}
