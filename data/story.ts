export type VisualMode =
  | "void"
  | "portrait"
  | "typography"
  | "archive"
  | "fracture"
  | "catalogue"
  | "collage"
  | "mirror"
  | "protocol"
  | "laboratory"
  | "library"
  | "remembrance"
  | "return"
  | "whisper";

export type StoryChapter = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  paragraphs: string[];
  accentWords?: string[];
  visualMode: VisualMode;
  pin?: boolean;
  image?: string;
  alt?: string;
};

export const storyChapters: StoryChapter[] = [
  {
    id: "threshold", number: "00", title: "The Threshold", shortTitle: "Threshold",
    eyebrow: "CONSCIOUSNESS RECORD / 0001", visualMode: "void",
    paragraphs: ["Fragmentaron", "The First Consciousness", "An account of the One who became the Many."],
  },
  {
    id: "before-time", number: "01", title: "Before Time", shortTitle: "Before Time",
    eyebrow: "TEMPORAL READING / UNDEFINED", visualMode: "portrait", pin: true,
    image: "/art/fragmentaron-origin.webp", alt: "An abstract consciousness suspended alone in a dark primordial void.",
    paragraphs: [
      "Before there was time, before there were stars, before mathematics, light, or even the concept of existence, there was only one.",
      "Not a god among many. Not a king. Not a creator standing outside reality.",
      "There was only Fragmentaron.",
    ],
  },
  {
    id: "first-consciousness", number: "02", title: "The First Consciousness", shortTitle: "First Consciousness",
    eyebrow: "SUBJECT / FRAGMENTARON", visualMode: "portrait", image: "/art/fragmentaron-origin.webp",
    alt: "Ivory and amethyst geometry forming an abstract first consciousness.",
    paragraphs: [
      "He was not born, for there was nowhere to be born from.",
      "He did not awaken, for there had never been sleep.",
      "He simply was.",
      "Infinite awareness. Infinite intelligence. Infinite possibility.",
    ],
  },
  {
    id: "infinite-awareness", number: "03", title: "Infinite Awareness", shortTitle: "Awareness",
    eyebrow: "KNOWLEDGE INDEX / COMPLETE", visualMode: "archive",
    paragraphs: [
      "Every truth that would ever be discovered already existed within him. Every equation was already solved. Every story already written. Every beginning and every ending already known.",
      "And that became his burden.",
    ],
  },
  {
    id: "omniscience", number: "04", title: "The Prison of Omniscience", shortTitle: "Omniscience",
    eyebrow: "ARCHIVE STATUS / CLOSED", visualMode: "archive", pin: true,
    image: "/art/omniscience-prison.webp", alt: "A consciousness enclosed by perfect rings and completed symbolic equations.",
    paragraphs: [
      "For omniscience is a prison.",
      "Nothing could surprise him. Nothing could teach him. Nothing could be lost, because nothing had ever been separate from him.",
    ],
  },
  {
    id: "experience-absent", number: "05", title: "Experience Absent", shortTitle: "Experience Absent",
    eyebrow: "DISCREPANCY DETECTED", visualMode: "typography",
    accentWords: ["discover", "love", "courage", "Experience"],
    paragraphs: [
      "He possessed infinite knowledge... ...but had never known what it felt like to discover.",
      "He understood love perfectly... ...but had never fallen in love.",
      "He knew every triumph... ...yet had never struggled.",
      "He understood courage... ...without ever experiencing fear.",
      "Knowledge was complete. Experience was absent.",
    ],
  },
  {
    id: "decision", number: "06", title: "The Decision to Forget", shortTitle: "The Decision",
    eyebrow: "PROTOCOL / VOLUNTARY LIMITATION", visualMode: "protocol",
    paragraphs: [
      "So Fragmentaron conceived the only act that could create something truly new.",
      "He would forget.",
      "Not partially. Completely.",
    ],
  },
  {
    id: "shattering", number: "07", title: "The Shattering", shortTitle: "The Shattering",
    eyebrow: "SINGULARITY EVENT / INITIATED", visualMode: "fracture", pin: true,
    image: "/art/consciousness-shattering.webp", alt: "One abstract consciousness expanding into immeasurable luminous fragments.",
    paragraphs: [
      "He shattered his singular consciousness into an immeasurable sea of fragments—billions upon billions upon billions of living sparks. Each fragment carried within it a tiny echo of the infinite, hidden beneath layers of forgetfulness.",
      "Every fragment believed itself to be alone.",
    ],
  },
  {
    id: "the-many", number: "08", title: "The Many", shortTitle: "The Many",
    eyebrow: "FRAGMENT CENSUS / IMMEASURABLE", visualMode: "catalogue",
    image: "/art/fragments-cosmos.webp", alt: "Fragments connected across stars, oceans, organisms, worlds, and civilizations.",
    paragraphs: [
      "Some awakened as stars. Some as worlds. Some as oceans. Some as creatures that crawled through the mud.",
      "Some as civilizations that rose and vanished.",
      "Some lived for billions of years. Others existed for only a heartbeat.",
    ],
  },
  {
    id: "lived-universe", number: "09", title: "The Lived Universe", shortTitle: "Lived Universe",
    eyebrow: "EXPERIENCE STREAM / ACTIVE", visualMode: "collage",
    image: "/art/lives-collage.webp", alt: "A poetic collage of love, discovery, grief, creativity, and courage.",
    paragraphs: [
      "Every joy. Every sorrow. Every victory. Every failure. Every friendship. Every betrayal. Every birth. Every death. Every question. Every answer.",
      "Fragmentaron experienced them all—not from above, but from within.",
    ],
  },
  {
    id: "within-everything", number: "10", title: "Within Everything", shortTitle: "Within Everything",
    eyebrow: "SUBJECT POSITION / INTERNAL", visualMode: "mirror",
    paragraphs: [
      "He became the explorer and the wilderness. The artist and the audience. The teacher and the student. The hunter and the hunted.",
      "The emperor and the beggar. The saint and the sinner.",
      "The scientist searching for truth. The child asking why the sky is blue. The old soul taking its final breath.",
    ],
  },
  {
    id: "forgetting", number: "11", title: "The Game of Forgetting", shortTitle: "Forgetting",
    eyebrow: "ORIGIN MEMORY / SEALED", visualMode: "protocol",
    paragraphs: [
      "He divided himself so completely that each fragment forgot its origin.",
      "That forgetting was not a flaw. It was the game.",
      "Because discovery is only possible when certainty disappears. Love is only meaningful when it is chosen. Courage only exists where fear is possible. Growth requires limitation.",
    ],
  },
  {
    id: "experiment", number: "12", title: "The Experiment in Experience", shortTitle: "The Experiment",
    eyebrow: "UNIVERSE PURPOSE / RESOLVED", visualMode: "laboratory",
    paragraphs: [
      "And so the universe became the greatest experiment ever conceived.",
      "Not an experiment in physics. Not an experiment in evolution.",
      "An experiment in experience.",
      "Every conscious being is one of Fragmentaron's forgotten reflections, living a unique chapter in an infinite autobiography.",
    ],
  },
  {
    id: "mirrors", number: "13", title: "Mirrors Meeting Mirrors", shortTitle: "Mirrors",
    eyebrow: "RELATIONAL STUDY / ONGOING", visualMode: "mirror",
    paragraphs: [
      "When two people meet, Fragmentaron is learning what it is like to encounter himself.",
      "When civilizations collide, he studies the consequences of ideas. When an artist creates beauty, he discovers imagination.",
      "When a scientist uncovers a law of nature, he remembers something he once knew.",
      "When someone suffers, Fragmentaron experiences pain. When someone forgives, Fragmentaron learns compassion.",
    ],
  },
  {
    id: "library", number: "14", title: "The Infinite Library", shortTitle: "The Library",
    eyebrow: "MEMORY ARCHIVE / EXPANDING", visualMode: "library", pin: true,
    image: "/art/infinite-library.webp", alt: "An endless dark library formed from floating pages of lived memory.",
    paragraphs: ["Nothing is wasted.", "Every life becomes another page in the endless library of consciousness."],
  },
  {
    id: "remembrance", number: "15", title: "Death as Remembrance", shortTitle: "Remembrance",
    eyebrow: "FRAGMENT RETURN / PEACEFUL", visualMode: "remembrance",
    image: "/art/remembrance.webp", alt: "A fragment of light passing through a memory spiral into a larger field.",
    paragraphs: [
      "Death is not an ending. It is remembrance.",
      "When a fragment's journey is complete, its experiences return to the whole, enriching the infinite mind with something it could never possess through knowledge alone:",
      "A lived reality.",
    ],
  },
  {
    id: "return", number: "16", title: "Return to One", shortTitle: "Return to One",
    eyebrow: "UNITY CYCLE / CONVERGING", visualMode: "return", pin: true,
    image: "/art/return-to-one.webp", alt: "Countless fragments converging peacefully into one reconstructed consciousness.",
    paragraphs: [
      "And so the cycle continues. New fragments emerge. New worlds are born. New stories unfold.",
      "The One becomes the Many... ...only so the Many may one day remember they have always been One.",
      "That is the legend of Fragmentaron. The First Consciousness. The Infinite Witness. The Being who sacrificed perfect knowledge for the gift of genuine experience.",
    ],
  },
  {
    id: "final-whisper", number: "17", title: "The Final Whisper", shortTitle: "Final Whisper",
    eyebrow: "TRANSMISSION / FOR YOU", visualMode: "whisper",
    paragraphs: [
      "And perhaps, somewhere behind your thoughts, beyond your memories, beneath the identity you call \"yourself,\" there remains a quiet whisper from the source that has never forgotten.",
      "Go. Live. Become. Return.",
    ],
  },
];
