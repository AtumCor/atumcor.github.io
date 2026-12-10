import { CONTACT_LINKS, linkProps } from "../../data/contact";
import { useMathSide } from "./mathSideContext";

export default function MathContact() {
  const { onSwitch } = useMathSide();

  return (
    <div className="officeHours">
      <p className="chalkKicker">Office hours: always open</p>
      <h2 className="chalkText">Questions, collaborations, or just to talk math?</h2>

      <ul className="officeList">
        {CONTACT_LINKS.map((link) => (
          <li key={link.id}>
            <a {...linkProps(link)}>
              <span className="officeLabel">{link.label}</span>
              <span className="officeDots" aria-hidden="true" />
              <span className="officeValue">{link.value}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="chalkHint">
        Fun facts: press <kbd>Space</kbd> a few times. Gravity lives on <kbd>G</kbd>.
      </p>

      <button type="button" className="chalkLink" onClick={onSwitch}>
        Looking for code? Try the CS side →
      </button>
    </div>
  );
}
