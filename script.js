// Builds the page from data.js. You normally don't need to edit this file.

const $ = (sel) => document.querySelector(sel);

// Small helper to create elements safely (text is never treated as HTML).
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val == null || val === false) continue;
    if (key === "class") el.className = val;
    else if (key.startsWith("on")) el.addEventListener(key.slice(2), val);
    else el.setAttribute(key, val);
  }
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    el.append(child.nodeType ? child : document.createTextNode(child));
  }
  return el;
}

function linkButton(link, primary = false) {
  return h(
    "a",
    { class: "btn" + (primary ? " btn-primary" : ""), href: link.url, target: "_blank", rel: "noopener noreferrer" },
    link.label
  );
}

// ---------- Static sections ----------
function renderSite() {
  document.title = `${SITE.name} | Portfolio`;
  $("#brand").textContent = SITE.name;
  $("#hero-title").textContent = SITE.title;
  $("#hero-name").textContent = SITE.name;
  $("#hero-intro").textContent = SITE.intro;
  $("#footer-text").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;

  const heroLinks = $("#hero-links");
  SITE.links.forEach((l, i) => heroLinks.append(linkButton(l, i === 0)));

  SITE.about.forEach((p) => $("#about-text").append(h("p", {}, p)));
  SITE.skills.forEach((s) => $("#skills").append(h("li", {}, s)));

  const contact = $("#contact-links");
  if (SITE.email) contact.append(h("a", { class: "btn btn-primary", href: `mailto:${SITE.email}` }, SITE.email));
  SITE.links.forEach((l) => contact.append(linkButton(l)));
}

// ---------- Projects ----------
let activeTab = "All";

// A colored placeholder is used when a project has no image.
function placeholder(project) {
  let hue = 0;
  for (const ch of project.title) hue = (hue * 31 + ch.charCodeAt(0)) % 360;
  return h(
    "div",
    { class: "placeholder", style: `--hue:${hue}`, "aria-hidden": "true" },
    h("span", {}, (project.title.trim()[0] || "?").toUpperCase())
  );
}

function cover(project) {
  const first = project.images && project.images[0];
  return first ? h("img", { src: first, alt: project.title, loading: "lazy" }) : placeholder(project);
}

function card(project) {
  return h(
    "button",
    { class: "card" + (project.wide ? " wide" : ""), type: "button", onclick: () => openProject(project) },
    h("div", { class: "thumb" }, cover(project)),
    h(
      "div",
      { class: "card-body" },
      h(
        "div",
        { class: "card-meta" },
        h("span", {}, project.category),
        project.status && h("span", { class: "status" + (project.status === "In progress" ? " wip" : "") }, project.status)
      ),
      h("h3", {}, project.title),
      project.description && h("p", {}, project.description)
    )
  );
}

function renderTabs() {
  const tabs = $("#tabs");
  tabs.replaceChildren();
  ["All", ...TABS].forEach((name) => {
    tabs.append(
      h(
        "button",
        {
          class: "tab",
          type: "button",
          role: "tab",
          "aria-selected": String(name === activeTab),
          onclick: () => {
            activeTab = name;
            renderTabs();
            renderGrid();
          },
        },
        name
      )
    );
  });
}

function renderGrid() {
  const grid = $("#grid");
  grid.replaceChildren();
  const list = PROJECTS.filter((p) => activeTab === "All" || p.category === activeTab);
  list.forEach((p) => grid.append(card(p)));
  $("#empty").hidden = list.length > 0;
}

// ---------- Project popup ----------
const dialog = $("#dialog");

function openProject(p) {
  const body = $("#dialog-body");
  body.replaceChildren(
    h("h3", { id: "dialog-title" }, p.title),
    h(
      "div",
      { class: "card-meta" },
      h("span", {}, p.category),
      p.year && h("span", {}, p.year),
      p.status && h("span", { class: "status" + (p.status === "In progress" ? " wip" : "") }, p.status)
    ),
    p.youtube &&
      h("iframe", {
        class: "video",
        src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.youtube)}`,
        title: p.title,
        allowfullscreen: "",
        loading: "lazy",
      }),
    p.images && p.images.length
      ? h("div", { class: "gallery", style: `--cols:${p.columns || 1}` }, p.images.map((src) => h("img", { src, alt: p.title, loading: "lazy" })))
      : !p.youtube && h("div", { class: "thumb big" }, placeholder(p)),
    p.description && h("p", {}, p.description),
    p.tags && p.tags.length && h("ul", { class: "chips" }, p.tags.map((t) => h("li", {}, t))),
    p.links && p.links.length && h("div", { class: "button-row" }, p.links.map((l, i) => linkButton(l, i === 0)))
  );
  dialog.showModal();
}

$("#dialog-close").addEventListener("click", () => dialog.close());
// Click on the dark backdrop closes the popup.
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
// Stop a playing video when the popup closes.
dialog.addEventListener("close", () => $("#dialog-body").replaceChildren());

// ---------- Start ----------
PROJECTS.forEach((p) => {
  if (!TABS.includes(p.category)) {
    console.warn(`Project "${p.title}" has category "${p.category}" which is not in TABS. It only shows under "All".`);
  }
});
renderSite();
renderTabs();
renderGrid();
