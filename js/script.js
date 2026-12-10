/* ===================================================================
   PORTFOLIO 2027 — content + behaviour
   Edit the CONFIG object below to change the text on the page.
   =================================================================== */

const CONFIG = {
  name: "Fatema Sayed",
  role: "SOFTWARE DEVELOPER",
  marquee: ["AI agentic", "SOFTWARE DEVELOPER",  "Node.js• React • Python "],
  bind: {
    role: "SOFTWARE DEVELOPER",
    degree: "Bachelor of business adminstration",
    school: "Cairo University",
    eduYears: "2010 – 2013",
    
  },
  
  skills: [
    { label: "HTML",icon: "fa-brands fa-html5", bg: "#2b0f06", fg: "#ff6a2b" },   // HTML
    { label: "CSS", icon: "fa-brands fa-css3-alt", bg: "#07182e", fg: "#3aa0ff" },   // CSS
    { label: "Javascript",icon: "fa-brands fa-js", bg: "#2a2505", fg: "#f7df1e" },   // JavaScript
    { label: "React",  icon: "fa-brands fa-react", bg: "#06222b", fg: "#61dafb" },   // React
    { label: "node.js",   icon: "fa-brands fa-node-js", bg: "#2b0d09", fg: "#56f033" },   // node.js
    { label: "Python", icon: "fa-brands fa-python", bg: "#1b0f2e", fg: "#acb1f9" }, 
    
  ],
  experience: [
    { when: "2020 · Present", title: "CEO", where: "Digitalsai.net" },
    { when: "2020 · 2025",   title: "web Developer", where: "Hemaia Law firm" },
  ],
  projects: [
    { title: "Automation", tag: "Automation",    img: "assets/automation-workflow.png", href: "#", rot: -3 },
    { title: "Web App",    tag: "Web",   img: "assets/project-2.jpg", href: "#", rot: 2.6 },
    { title: "Online Store", tag: "Shop",  img: "assets/project-3.jpg", href: "#", rot: -1.5 },
  ],
  email: "fatema@digitalsai.net",
  links: [
    { label: "GitHub",   href: "https://github.com/FATEMASAYED25" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fatema-sayed/" },
    { label: "website",  href: "https://digitalsai.net/" },
  ],
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const rand = (a, b) => a + Math.random() * (b - a);

/* ---------- text binding ---------- */
document.querySelectorAll("[data-bind]").forEach((el) => {
  const key = el.dataset.bind;
  if (CONFIG.bind[key]) el.textContent = CONFIG.bind[key];
});
const greet = $('[data-bind="greeting"]');
if (greet) greet.innerHTML = `Hi, I'm <b>${esc(CONFIG.name)}</b>.`;

/* ---------- skills + experience ---------- */
/* ---------- skills + experience ---------- */
$("#skills").innerHTML = CONFIG.skills
  .map((s) => {
    const content = s.icon
      ? `<i class="${esc(s.icon)}" aria-hidden="true"></i>`
      : `<span>${esc(s.label)}</span>`;
    return `<li class="skill" style="--bg:${esc(s.bg)};--fg:${esc(s.fg)}" title="${esc(s.label)}">${content}</li>`;
  })
  .join("");

$("#experience").innerHTML = CONFIG.experience
  .map((e) => `<li><span class="when">${esc(e.when)}</span><small><b>${esc(e.title)}</b></small><small>${esc(e.where)}</small></li>`)
  .join("");

/* ---------- projects ---------- */
$("#polaroids").innerHTML = CONFIG.projects
  .map(
    (p) => `
  <a class="polaroid" href="${esc(p.href)}" style="--r:${p.rot}deg">
    <img src="${esc(p.img)}" alt="${esc(p.title)} preview" loading="lazy">
    <figcaption>${esc(p.title)}<em>${esc(p.tag)}</em></figcaption>
  </a>`
  )
  .join("");

/* ---------- contact ---------- */
const mail = $("#mail");
mail.textContent = CONFIG.email;
mail.href = "mailto:" + CONFIG.email;
$("#links").innerHTML = CONFIG.links
  .map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`)
  .join("");

/* ---------- marquee ---------- */
(function buildMarquee() {
  const glyphs = ["g-burst", "g-star", "g-club"];
  const track = $("#marquee");
  let html = "";
  CONFIG.marquee.forEach((word, i) => {
    html += `<span class="tilt">${esc(word)}</span>`;
    // little group of decorative glyphs between words (✸ ✦ ♣)
    const g = glyphs.slice(0, 2 + (i % 2)).map((id) => `<svg><use href="#${id}"/></svg>`).join("");
    html += g;
  });
  // two identical halves → seamless -50% loop
  track.innerHTML = html + html;
})();

/* ---------- torn paper edges ---------- */
function tornPoints(side, depth = 0.9, step = 1.1) {
  // random-walk tear: soft slopes with the odd sharp notch, like ripped paper
  const pts = [];
  let y = depth / 2;
  for (let x = 0; x <= 100 + step; x += step * rand(0.45, 1.3)) {
    y += rand(-depth * 0.45, depth * 0.45);
    if (Math.random() < 0.12) y += rand(-depth, depth);
    y = Math.min(depth * 1.3, Math.max(0, y));
    pts.push([Math.min(100, x), y]);
  }
  const edge = pts.map(([x, j]) =>
    side === "bottom" ? `${x.toFixed(2)}% calc(100% - ${j.toFixed(2)}em)` : `${x.toFixed(2)}% ${j.toFixed(2)}em`
  );
  return side === "bottom"
    ? `polygon(0 0, 100% 0, ${edge.reverse().join(", ")})`
    : `polygon(${edge.join(", ")}, 100% 100%, 0 100%)`;
}
$("#hero").style.clipPath = tornPoints("bottom", 1.5, 1.6);
$("#work").style.clipPath = tornPoints("top", 1.5, 1.6);

/* ---------- signature typewriter (loops) ---------- */
(function typeSignature() {
  const el = $("#signature");
  const text = CONFIG.name;
  let i = 0, dir = 1;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = text; return; }
  (function tick() {
    i += dir;
    el.textContent = text.slice(0, i);
    let wait = 120 + rand(-30, 40);
    if (i >= text.length) { dir = -1; wait = 2600; }
    else if (i <= 0) { dir = 1; wait = 700; }
    else if (dir < 0) wait = 45;
    setTimeout(tick, wait);
  })();
})();

/* ---------- re-roll the ghost reveal when hero re-enters view ---------- */
if ("IntersectionObserver" in window) {
  const img = $(".figure__inner img");
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && e.intersectionRatio > 0.6 && img.dataset.seen) {
        img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
      }
      if (e.isIntersecting) img.dataset.seen = "1";
    });
  }, { threshold: [0.6] }).observe($("#figure"));
}
