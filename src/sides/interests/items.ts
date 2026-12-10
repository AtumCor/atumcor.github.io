export type Item = {
  id: string;
  name: string;
  /** shown under the name, like an item's subgroup */
  kind: string;
  /** a stack count shown in the slot corner, and what it counts */
  stack?: { count: number; of: string };
  text: string[];
};

// Descriptions stay spoiler-free on purpose.
export const ITEMS: Item[] = [
  {
    id: "rainworld",
    name: "Rain World",
    kind: "Game · survival platformer",
    text: [
      "A survival platformer about a small creature in a huge, ruined world that runs on its own rules. Predators hunt, food chains happen, and nobody is waiting for you to arrive.",
      "The most alive ecosystem I've seen in a game.",
    ],
  },
  {
    id: "inscription",
    name: "Inscription",
    kind: "Game · card game",
    text: [
      "A deckbuilding card game played across a table in a dark cabin, against someone who very much wants you to keep playing.",
      "Go in knowing as little as possible. That's all I'll say.",
    ],
  },
  {
    id: "spire",
    name: "Slay the Spire",
    kind: "Game · deckbuilding roguelike",
    stack: { count: 4, of: "characters" },
    text: [
      "Climb a tower one room at a time, building a deck as you go. Every run is a new puzzle of risk, synergy, and one more card.",
      "One more run. Always one more run.",
    ],
  },
  {
    id: "tf2",
    name: "Team Fortress 2",
    kind: "Game · team shooter",
    stack: { count: 9, of: "classes" },
    text: [
      "Nine classes, two teams, and an unreasonable number of hats. Every class has a personality and every match turns into a story.",
      "Why the CS side has a payload cart and a voice menu.",
    ],
  },
  {
    id: "factorio",
    name: "Factorio",
    kind: "Game · factory building",
    text: [
      "Land on an alien planet, mine by hand, then automate the mining, then automate the automation. Basically engineering with conveyor belts.",
      "Hence this page. I also built a rocket-launch calculator for it.",
    ],
  },
  {
    id: "cats",
    name: "Cats",
    kind: "Animal · domestic",
    stack: { count: 9, of: "lives" },
    text: [
      "Small, warm, judgemental. Will sit on the exact page of the textbook you need.",
      "The Cat Lover title on the CS side is not a joke.",
    ],
  },
  {
    id: "rockets",
    name: "Rockets & Space",
    kind: "Hobby · rocketry",
    stack: { count: 2, of: "rocketry teams" },
    text: [
      "Rocketry since high school: Madison West Rocketry, then the Buckeye Space Launch Initiative, both building for NASA Student Launch.",
      "Still doing orbital mechanics on napkins. Try the Orbit Lab on the Math side.",
    ],
  },
];
