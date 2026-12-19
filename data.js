// =====================================================
//  EDIT THIS FILE to change your website.
//  You never need to touch index.html or script.js
//  to add, change or remove content.
// =====================================================

const SITE = {
  name: "Camilla Jessen",
  title: "Datamatiker student · Game developer & illustrator",
  intro:
    "I'm a 2nd semester at Datamatiker student, who makes video games, illustrations and art. Here is some of what I've made and what I'm working on.",

  about: [
    "Hello - living in denmark ",
  ],

  skills: [
    "Game coding (Unity)",
    "Self Learnd Illustration/Digital painting",
    // add or remove skills here
  ],

  email: "camcam.com", // set to "" to hide the email button

  // Buttons in the top section and contact section. Remove any you don't use.
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/camilla-jessen-11508821a/" },
    { label: "GitHub", url: "https://github.com/camillis-is" },
    { label: "Charred Toast Studi", url: "https://www.instagram.com/charred_toast_studio/"},
    { label: "Instagram", url: "https://www.instagram.com/camillis.art/"}
    // { label: "ArtStation", url: "https://www.artstation.com/your-username" },
  ],
};

// The project tabs. "All" is added automatically.
// A project's "category" must match one of these names exactly.
const TABS = ["School projects", "Art & Illustration", "Games", "CTS"];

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
    title: "Sketch Fight",
    category: "Games",
    status: "Made at a Game jam/In progress",
    year: "2026",
    description:
      "A game made at a Game Jam in 2026, I stood for all the design, grahpic stuff, animation and the other visual stuff (gonna add a video of the game later) - We won best grahpic and best game :)",
    tags: ["Unity", "C#", "2D"],
    images: ["images/SF.png","images/en1.png","images/Frame.png"],
    columns: 3,
    links: [{ label: "itch.io page", url: "https://your-username.itch.io/your-game" }],
  },
  {
    title: "Pokemon illustration",
    category: "CTS",
    status: "Finished",
    year: "2026",
    description: "Illustration of pokemon, to get turned into fanmade pokemon cards.",
    tags: ["Krita", "illustration"],
    images: ["images/deewot.png", "images/dragonite.png","images/margicarp.png", "images/snivy.jpg", "images/ven.png", "images/wurmpel.png","images/hound.png"],
    columns: 3,
  },

  {
    title: "Semester 2 Project",
    category: "School projects",
    status: "Finished",
    year: "2026",
    description: "Our examen project for semester 2 - A whisky storage system - (gonna add my grade later :))",
    tags: ["Programming", "Teamwork","Planing"],
    images: [],
    links: [{ label: "Source code", url: "https://github.com/ullkhp/MCK" }],
  },

  {
    title: "Plant art",
    category: "Art & Illustration",
    status: "Finished",
    year: "2026",
    description: "Most of them was done with paint first, then cleaned digital",
    tags: ["Art","painting"],
    images: ["images/p1.png", "images/p2.png", "images/p3.png","images/p4.png","images/p5.png", "images/p6.png","images/p7.png","images/p8.png","images/p9.png","images/p10.png","images/p11.png","images/p12.png","images/p13.png"],
    columns: 4
  },
  {
    title: "<3 Own game <3",
    status: "On going",
    year:"2026",
    description: "My own personaly project, making a game in unity and making the art - to try and learn more stuff by making this",
    tag: ["Art","Programming","Game"],
    images:["images/vex FBLR.png"],
  }
];
