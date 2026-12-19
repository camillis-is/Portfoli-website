// =====================================================
//  EDIT THIS FILE to change your website.
//  You never need to touch index.html or script.js
//  to add, change or remove content.
// =====================================================

const SITE = {
  name: "Camilla Jessen",
  title: "Datamatiker student · Game developer & illustrator",
  intro:
    "I'm a 2nd semester Computer Science (Datamatiker) student who makes video games, illustrations and art. Here is some of what I've made and what I'm working on.",

  about: [
    "Write a few sentences about yourself here. Who are you, what do you love making, and what are you looking for (internship, collaboration, jobs)?",
    "Add a second paragraph if you want, or delete this line.",
  ],

  skills: [
    "Game development",
    "Illustration",
    "Digital painting",
    // add or remove skills here
  ],

  email: "you@example.com", // set to "" to hide the email button

  // Buttons in the top section and contact section. Remove any you don't use.
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "itch.io", url: "https://your-username.itch.io" },
    // { label: "ArtStation", url: "https://www.artstation.com/your-username" },
  ],
};

// The project tabs. "All" is added automatically.
// A project's "category" must match one of these names exactly.
// Add, rename, remove or reorder them however you like.
const TABS = ["Games", "Art & Illustration", "Video", "School projects"];

// =====================================================
//  PROJECTS
//  Copy one block { ... }, paste it, and edit it.
//  Delete a block to remove a project.
//
//  Fields:
//   title        (required)
//   category     (required) must match a name in TABS above
//   status       "Finished" or "In progress"  (optional)
//   year         "2026"                       (optional)
//   description  short text                   (optional)
//   tags         ["Unity", "C#"]              (optional)
//   images       ["images/my-game-1.png", ...] first one is the cover.
//                No images? A colored placeholder is shown instead.
//   youtube      YouTube video ID, e.g. "dQw4w9WgXcQ" (optional)
//   links        [{ label: "Play", url: "https://..." }]  (optional)
// =====================================================

const PROJECTS = [
  {
    title: "My Game Title",
    category: "Games",
    status: "In progress",
    year: "2026",
    description:
      "Describe your game: what is it about, what did you do (code, art, design), and what engine did you use?",
    tags: ["Unity", "C#", "2D"],
    images: [],
    links: [{ label: "itch.io page", url: "https://your-username.itch.io/your-game" }],
  },
  {
    title: "Character Illustration",
    category: "Art & Illustration",
    status: "Finished",
    year: "2026",
    description: "Describe the piece: tools used, how long it took, what inspired it.",
    tags: ["Procreate", "Character design"],
    images: [], // e.g. ["images/character-1.png", "images/character-sketch.png"]
  },
  {
    title: "Gameplay Trailer",
    category: "Video",
    status: "Finished",
    year: "2026",
    description: "A short trailer or edit. Paste the YouTube video ID below to embed it.",
    tags: ["Video editing"],
    images: [],
    // youtube: "YOUTUBE_VIDEO_ID",
  },
  {
    title: "Semester Project",
    category: "School projects",
    status: "Finished",
    year: "2026",
    description: "A project from your Datamatiker studies. What did you build and learn?",
    tags: ["Programming", "Teamwork"],
    images: [],
    links: [{ label: "Source code", url: "https://github.com/your-username/your-repo" }],
  },
];
