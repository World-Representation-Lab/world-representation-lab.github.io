const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#site-nav");
const isHome = Boolean(document.querySelector(".hero"));
document.body.classList.add("nav-ready");
menuButton.hidden = false;

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (event.target.closest("#site-nav a") || !event.target.closest(".topbar")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia("(min-width: 801px)").addEventListener("change", () => setMenu(false));

if (isHome) {
  let activeSection = "";
  const areas = [...document.querySelectorAll("main section[id],footer[id]")];
  const links = [...menu.querySelectorAll("a[data-nav]")];
  let frame = 0;
  function updateNavigation() {
    frame = 0;
    const line = Math.min(window.innerHeight * .32, 220);
    let current = "";
    for (const area of areas) {
      if (area.getBoundingClientRect().top <= line) current = area.id;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = "contact";
    if (activeSection === current) return;
    activeSection = current;
    for (const link of links) {
      if (link.dataset.nav === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(updateNavigation); };
  window.addEventListener("scroll", schedule, {passive:true});
  window.addEventListener("resize", schedule);
  updateNavigation();
}

const filters = document.querySelector(".paper-filters");
if (filters) {
  filters.hidden = false;
  const buttons = [...filters.querySelectorAll("button")];
  const rows = [...document.querySelectorAll(".paper-list li")];
  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-year-filter]");
    if (!button) return;
    const year = button.dataset.yearFilter;
    for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
    let visible = 0;
    for (const row of rows) {
      row.hidden = year !== "all" && row.dataset.year !== year;
      if (!row.hidden) visible++;
    }
    document.getElementById("paper-count").textContent = visible + (visible === 1 ? " publication shown." : " publications shown.");
  });
}

const questionTabs = document.querySelector(".question-tabs");
if (questionTabs) {
  const tabs = [...questionTabs.querySelectorAll('[role="tab"]')];
  function selectTab(tab) {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    }
  }
  questionTabs.hidden = false;
  const initialPaper = new URLSearchParams(location.search).get("paper");
  selectTab(tabs.find(tab => tab.dataset.paper === initialPaper) || tabs[0]);
  questionTabs.addEventListener("click", event => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectTab(tab);
  });
  questionTabs.addEventListener("keydown", event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    let next;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break;
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
      case "Home": next = 0; break;
      case "End": next = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    selectTab(tabs[next]);
    tabs[next].focus();
  });
}

for (const image of document.querySelectorAll("[data-portrait]")) {
  const showInitials = () => { image.hidden = true; };
  image.addEventListener("error", showInitials, {once:true});
  if (image.complete && image.naturalWidth === 0) showInitials();
}
