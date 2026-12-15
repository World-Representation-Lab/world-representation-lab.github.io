import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname, relative, sep, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { lab, members, papers, directions, featuredQuestions } from "./content.mjs";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const dist = projectRoot;
const sourceRoot = resolve(projectRoot, "source");
const assetDirectory = resolve(sourceRoot, "assets");
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const route = topic => topic ? "/research/" + topic.slug + "/" : "/";
const asset = file => "/assets/" + file;

const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  book: '<path d="M5 3h12a2 2 0 0 1 2 2v15H6a3 3 0 0 1-3-3V6a3 3 0 0 1 2-3Zm-2 14a3 3 0 0 1 3-3h13"/><path d="M8 7h7"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14.5 4l-5 16"/>',
  mail: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  page: '<path d="M5 3h9l5 5v13H5zM14 3v5h5M8 13h7m-7 4h7"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
}
function brand(footer = false) {
  if (footer) {
    return `<a href="/" class="brand brand-footer" aria-label="${esc(lab.name)}"><span class="brand-lockup" aria-hidden="true"></span></a>`;
  }
  return `<a href="/" class="brand"><span class="brand-glyph" aria-hidden="true"></span><span>${esc(lab.name)}</span></a>`;
}

const sectionNames = { research: "Research", vision: "Vision", members: "Members", publications: "Publications" };
function header(topic) {
  const links = Object.entries(sectionNames).map(([id, label]) => {
    const current = topic && id === "research" ? ' aria-current="page"' : "";
    return `<a data-nav="${id}" href="/#${id}"${current}>${label}</a>`;
  }).join("");
  return `<header class="topbar"><div class="wrap topbar-inner">${brand()}
    <nav id="site-nav" class="main-nav" aria-label="Main navigation">${links}</nav>
    <div class="nav-tools"><a class="contact-link" href="#contact" aria-label="Contact">${icon("mail")}<span>Contact</span></a>
      <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Menu" hidden>${icon("menu")}</button></div>
    </div></header>`;
}
function footer() {
  const contacts = members.faculty.filter(person => person.email).map(person => {
    const name = esc(memberField(person.name));
    const email = esc(person.email);
    const scholar = person.scholar
      ? `<a class="contact-scholar" href="${esc(person.scholar)}" aria-label="Google Scholar for ${name}">Google Scholar${icon("external")}</a>`
      : "";
    return `<div class="faculty-contact">
      <h3>${name}</h3>
      <a class="email-link" href="mailto:${email}">${icon("mail")}<span>${email}</span></a>
      ${scholar}
    </div>`;
  }).join("");
  return `<footer id="contact" class="footer"><div class="wrap">
    <div class="footer-contact"><div><p class="eyebrow">Contact</p>
    <h2>Get in touch.</h2><p>Interested in joining the lab or collaborating on a project? Email either of us.</p></div>
    <div class="faculty-contacts">${contacts}</div></div>
    <div class="footer-base"><div class="footer-identity">${brand(true)}<p>${lab.school}<br>${lab.institution}</p></div>
    <div class="external-links"><a href="${esc(lab.github)}">GitHub${icon("external")}</a></div></div>
  </div></footer>`;
}
function researchCard(topic) {
  return `<article class="research-card ${topic.color}"><a href="${route(topic)}" aria-label="${esc(topic.title)}">
    <div class="research-img"><img src="${asset(topic.image)}" width="1120" height="630" alt="${esc(topic.alt)}" decoding="async"></div>
    <div class="card-heading"><h3>${esc(topic.title)}</h3><span class="detail-sign">${icon("plus")}</span></div>
    <p>${esc(topic.summary)}</p></a></article>`;
}
function research() {
  return `<section id="research" class="research-section light-region" aria-labelledby="research-heading"><div class="wrap">
    <div class="section-head"><h2 id="research-heading">Research directions</h2>
      <a class="text-link" href="#publications">${icon("book")}<span class="wide-link-label">Selected publications</span><span class="short-link-label">Papers</span></a></div>
    <div class="research-grid">${directions.map(researchCard).join("")}</div></div></section>`;
}
function questionExplorer() {
  const tabs = featuredQuestions.map((item, index) => `<button type="button" role="tab"
    id="tab-${item.paper}" data-paper="${item.paper}" aria-controls="question-${item.paper}"
    aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${esc(item.label)}</button>`).join("");
  const panels = featuredQuestions.map((item, index) => {
    const paper = papers[item.paper];
    return `<article id="question-${item.paper}" role="tabpanel" aria-labelledby="tab-${item.paper}" class="question-panel"${index === 0 ? "" : " hidden"}>
      <div class="question-art"><img src="${asset(item.image)}" width="1200" height="520"
        alt="${esc(item.alt)}" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}></div>
      <div class="question-caption">
        <h2>${esc(item.question)}</h2>
        <div class="featured-citation"><a href="${esc(paper.paper)}" aria-label="${esc("Read paper · " + paper.title)}">${icon("page")}<span lang="en">${esc(item.shortTitle)}</span></a>
        <span class="featured-venue">${esc(paper.venue)} ${paper.year}</span></div>
      </div></article>`;
  }).join("");
  return `<div class="question-explorer">
    <div class="explorer-head"><span id="explorer-label">Research questions</span>
      <div class="question-tabs" role="tablist" aria-labelledby="explorer-label" hidden>${tabs}</div></div>
    ${panels}</div>`;
}
function hero() {
  return `<section class="hero" aria-labelledby="hero-heading"><div class="wrap hero-layout">
    <div class="hero-copy"><div class="hero-affiliation"><span class="affiliation-rule"></span><span>${lab.institution}</span></div>
    <h1 id="hero-heading">The world,<br><em>represented.</em></h1>
    <p>We study how models learn from language, vision, and interaction, and how they use those representations to retrieve, reason, and generate.</p>
    <div class="hero-actions"><a class="primary-button" href="#research">${icon("grid")}Explore research</a>
    <a class="vision-link" href="#vision">Our vision</a></div></div>
    ${questionExplorer()}
    </div></section>`;
}
function vision() {
  return `<section id="vision" class="vision-section light-region" aria-labelledby="vision-heading"><div class="wrap vision-grid">
    <div class="vision-copy"><p class="eyebrow"><i></i>Our vision</p>
      <h2 id="vision-heading">How does experience become <em>knowledge?</em></h2></div>
    <div class="vision-statement">
      <p>We want to understand how models build knowledge of the world, and what makes that knowledge useful in unfamiliar settings.</p>
      <p>Representation learning gives us a way to study both questions. We trace what models learn during pretraining, then use retrieval and reasoning tasks to test what carries across languages, modalities, and environments. In the longer term, we want to understand how an agent revises that knowledge as it encounters new evidence.</p>
    </div></div></section>`;
}
function memberField(value) {
  return typeof value === "string" ? value : value?.en || "";
}
function memberPhoto(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const file = path.replace(/^\/?assets\//, "").replace(/^\.\//, "");
  if (file.startsWith("/") || file.split("/").includes("..") || !existsSync(resolve(assetDirectory, file))) return "";
  return asset(file.split("/").map(encodeURIComponent).join("/"));
}
function personCard(person) {
  const name = memberField(person.name);
  const title = memberField(person.title) || memberField(person.role);
  const words = name.trim().split(/\s+/);
  const initials = words.length > 1 ? words[0].slice(0, 1) + words.at(-1).slice(0, 1) : words[0].slice(0, 2);
  const photo = memberPhoto(person.photo);
  const portrait = photo ? `<img data-portrait src="${esc(photo)}" alt="Portrait of ${esc(name)}" loading="lazy" decoding="async" width="240" height="240">` : "";
  const displayName = person.url ? `<a href="${esc(person.url)}">${esc(name)}</a>` : esc(name);
  return `<li class="member-card"><div class="member-portrait"><span aria-hidden="true">${esc(initials.toUpperCase())}</span>${portrait}</div>
    <h4>${displayName}</h4>${title ? '<p class="member-title">' + esc(title) + '</p>' : ""}</li>`;
}
function directory() {
  const groups = [
    ["faculty", "Faculty", "Faculty profiles will be listed here."],
    ["students", "Students", "Student profiles will be listed here."],
    ["advisory", "Advisory Board", "Advisory board profiles will be listed here."]
  ];
  const lists = groups.map(([key, label, empty]) => {
    const people = members[key];
    const content = people.length
      ? `<ul class="member-grid" aria-labelledby="${key}-heading">${people.map(personCard).join("")}</ul>`
      : `<p class="empty-roster">${empty}</p>`;
    return `<article class="member-group" id="${key}" aria-labelledby="${key}-heading"><h3 id="${key}-heading">${label}</h3>${content}</article>`;
  }).join("");
  return `<section id="members" class="members-section light-region" aria-labelledby="members-heading"><div class="wrap"><div class="section-head"><h2 id="members-heading">Members</h2></div><div class="member-groups">${lists}</div></div></section>`;
}
function paperResource(paper, className) {
  const [url, label, glyph] = paper.code
    ? [paper.code, "Code", "code"]
    : [paper.project, "Project", "external"];
  if (!url) return "";
  return `<a class="${className}" href="${esc(url)}" aria-label="${label} for ${esc(paper.title)}">${icon(glyph)}<span>${label}</span></a>`;
}
function publications() {
  const selected = Object.values(papers).filter(p => p.selected !== false);
  const rows = selected.map(p=>`<li data-year="${p.year}"><div class="venue"><span>${esc(p.venue)}</span><span>${p.year}</span></div>
    <div class="paper-title"><a href="${esc(p.paper)}" lang="en">${esc(p.title)}</a><p>${esc(p.credit)}</p></div>
    ${paperResource(p, "code-link")}</li>`).join("");
  const years = [...new Set(selected.map(p=>String(p.year)))].sort().reverse();
  const scholars = members.faculty.filter(person => person.scholar).map(person => {
    const name = esc(memberField(person.name));
    return `<a class="text-link" href="${esc(person.scholar)}" aria-label="${name} on Google Scholar">${name}${icon("external")}</a>`;
  }).join("");
  return `<section id="publications" class="publications-section light-region" aria-labelledby="pub-heading"><div class="wrap">
    <div class="section-head"><h2 id="pub-heading">Selected publications</h2><div class="paper-filters" role="group" aria-label="Filter by publication year" hidden>
    ${["all",...years].map(year=>'<button type="button" data-year-filter="'+year+'" aria-pressed="'+(year==="all")+'">'+(year==="all"?"All":year)+'</button>').join("")}</div></div>
    <ul class="paper-list">${rows}</ul><p class="sr-only" id="paper-count" role="status"></p>
    ${scholars ? `<div class="scholar-links"><span>${icon("book")}Google Scholar profiles</span>${scholars}</div>` : ""}
    </div></section>`;
}
function detail(topic) {
  const works = topic.works.map(key => {
    const p = papers[key];
    return `<article class="work-item"><p class="work-venue">${p.venue} · ${p.year}</p><h3><a lang="en" href="${esc(p.paper)}">${esc(p.title)}</a></h3><p>${esc(p.note)}</p><div class="work-links">
    <a class="text-link" href="${esc(p.paper)}">${icon("page")}Paper</a>${paperResource(p, "text-link")}</div></article>`;
  }).join("");
  return `<section class="detail-hero"><div class="wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/#research">Research</a><span aria-hidden="true">/</span><span>${esc(topic.title)}</span></nav>
    <div class="detail-intro"><div><h1>${esc(topic.title)}</h1><p>${esc(topic.summary)}</p></div><img src="${asset(topic.image)}" width="1120" height="630" alt="${esc(topic.alt)}"></div></div></section>
    <section class="detail-description light-region"><div class="wrap detail-columns"><h2>${esc(topic.question)}</h2><div><p>${esc(topic.approach)}</p><p>${esc(topic.next)}</p></div></div></section>
    <section class="related-section light-region"><div class="wrap"><h2>Related work</h2><div class="related-grid">${works}</div></div></section>
    <nav class="other-directions light-region" aria-label="Other research directions"><div class="wrap"><h2>Other directions</h2><div>${directions.filter(d=>d!==topic).map(d=>'<a href="'+route(d)+'">'+esc(d.title)+'</a>').join("")}</div></div></nav>`;
}
function page(topic = null) {
  const title = (topic ? topic.title + " · " : "") + lab.name + " · SUFE";
  const description = topic ? topic.summary : "Chenghao Xiao’s research group at Shanghai University of Finance and Economics studies world representations, generative pretraining, and retrieval for agents.";
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#e6c1ed">
<link rel="icon" href="/assets/wrl_logo.png" type="image/png">
<link rel="preload" href="/assets/fonts/roboto-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css"><script type="module" src="/site.js"></script>
</head><body>
<a class="skip-link" href="#main">Skip to content</a>${header(topic)}
<main id="main">${topic ? detail(topic) : hero() + research() + vision() + directory() + publications()}</main>${footer()}</body></html>`;
}

const mimeTypes = {
  ".avif": "image/avif", ".gif": "image/gif", ".jpeg": "image/jpeg", ".jpg": "image/jpeg",
  ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".woff": "font/woff", ".woff2": "font/woff2"
};
const embedded = new Map();
function embedAsset(url) {
  if (embedded.has(url)) return embedded.get(url);
  const file = resolve(sourceRoot, "." + decodeURIComponent(url));
  const type = mimeTypes[extname(file).toLowerCase()];
  if (!type) throw new Error("Unsupported local asset: " + url);
  const value = "data:" + type + ";base64," + readFileSync(file).toString("base64");
  embedded.set(url, value);
  return value;
}

const stylesheet = readFileSync(resolve(sourceRoot, "site.css"), "utf8").replace(
  /url\("(\/assets\/[^"]+)"\)/g, (_, url) => 'url("' + embedAsset(url) + '")'
);
const script = readFileSync(resolve(sourceRoot, "site.js"), "utf8").replace(/<\/script/gi, "<\\/script");

function portablePage(html, file) {
  const body = html
    .replace(/<link rel="preload"[^>]+>/g, "")
    .replace('<link rel="stylesheet" href="/site.css">', () => "<style>\n" + stylesheet + "\n</style>")
    .replace('<script type="module" src="/site.js"></script>', "")
    .replace(/(href|src)="(\/[^"]*)"/g, (_, attribute, url) => {
      if (url.startsWith("/assets/")) return attribute + '="' + embedAsset(url) + '"';
      const [pathname, fragment] = url.split("#");
      const target = resolve(dist, "." + pathname, "index.html");
      const path = relative(dirname(file), target).split(sep).join("/");
      return attribute + '="' + path + (fragment ? "#" + fragment : "") + '"';
    });
  return body.replace("</body>", () => "<script>\n(() => {\n" + script + "\n})();\n</script></body>");
}

for (const topic of [null, ...directions]) {
  const file = resolve(dist, "." + route(topic), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, portablePage(page(topic), file));
}
