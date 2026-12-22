const select = id => document.getElementById(id);
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const list = items => "<ul>" + items.map(item => "<li>" + escapeText(item) + "</li>").join("") + "</ul>";
const tags = items => '<div class="tags">' + items.map(item => '<span>' + escapeText(item) + '</span>').join("") + '</div>';
const put = (id, html) => { select(id).innerHTML = html; };
document.title = cv.name + " — IT & Innovation";
select("person-name").textContent = cv.name;
select("person-role").textContent = cv.title;
select("person-intro").textContent = cv.intro;
select("objective").textContent = cv.objective;
select("languages").textContent = cv.languages;
put("about-copy", cv.about.map(p => "<p>" + escapeText(p) + "</p>").join(""));
const initials = cv.name.split(/\s+/).map(s => s[0]).slice(0, 2).join("");
document.querySelector(".portrait-initials").textContent = initials;
document.querySelector(".brand").innerHTML = escapeText(initials) + "<span>.</span>";
document.querySelector(".portrait-caption").textContent = cv.location;
if (cv.photo) {
  const image = new Image();
  image.alt = "Portrait de " + cv.name;
  image.src = cv.photo;
  select("portrait").querySelector(".portrait-arch").replaceChildren(image);
}
put("timeline", cv.experience.map(job => '<article class="job"><div class="job-heading"><h3>' + escapeText(job.company) + '</h3><span class="date">' + escapeText(job.period) + '</span></div>' +
  job.roles.map(role => '<div class="role-entry"><p class="date">' + escapeText(role.period) + '</p><h4>' + escapeText(role.title) + '</h4>' + roleContent(role) + '</div>').join("") + '</article>').join(""));
function roleContent(role) {
  return role.groups ? role.groups.map(g => (g.title ? '<h5>' + escapeText(g.title) + '</h5>' : '') + list(g.duties)).join("") : list(role.duties);
}
put("projects", cv.projects.map(p => '<article class="card"><p class="date">' + escapeText(p.period) + '</p><h3>' + escapeText(p.title) + '</h3>' + list(p.details) + '<p class="environment"><strong>Environnement</strong> · ' + escapeText(p.environment) + '</p></article>').join(""));
put("education", cv.education.map(e => '<article class="education-row"><div><h3>' + escapeText(e.title) + '</h3><p>' + escapeText(e.school) + '</p></div><span class="date">' + escapeText(e.period) + '</span></article>').join(""));
put("certifications", cv.certifications.map(c => '<article class="card"><h3>' + escapeText(c.title) + '</h3>' + list(c.items) + '</article>').join(""));
put("skills", cv.skills.map(s => '<article class="card"><h3>' + escapeText(s.title) + '</h3>' + list(s.items) + '</article>').join(""));
put("technical", cv.technical.map(s => '<article class="card"><h3>' + escapeText(s.title) + '</h3>' + tags(s.items) + '</article>').join(""));
const contact = select("contact-links");
function contactItem(label, value, href) {
  const el = document.createElement(href ? "a" : "span");
  el.className = "contact-item";
  el.textContent = label + " · " + value;
  if (href) { el.href = href; if (href.startsWith("https://")) { el.target = "_blank"; el.rel = "noopener noreferrer"; } }
  contact.append(el);
}
contactItem("Localisation", cv.location);
contactItem("E-mail", cv.email || "À compléter", cv.email ? "mailto:" + cv.email : "");
const linkedin = /^https:\/\/(www\.)?linkedin\.com\//i.test(cv.linkedin) ? cv.linkedin : "";
contactItem("LinkedIn", linkedin ? "Voir le profil ↗" : "À compléter", linkedin);
select("print-cv").innerHTML = '<header><p class="print-kicker">Curriculum vitæ</p><h1>' + escapeText(cv.name) + '</h1><h2>' + escapeText(cv.title) + '</h2><p>' + escapeText(cv.intro) + '</p><p>' + escapeText([cv.location, cv.email, cv.linkedin].filter(Boolean).join(" · ")) + '</p></header>' +
  '<section><h2>Profil</h2><p>' + escapeText(cv.about.join(" ")) + '</p></section>' +
  '<section><h2>Compétences clés</h2>' + cv.skills.map(s => '<h3>' + escapeText(s.title) + '</h3>' + list(s.items)).join("") + '</section>' +
  '<section><h2>Expériences professionnelles</h2>' + cv.experience.map(j => '<h3>' + escapeText(j.company) + ' · ' + escapeText(j.period) + '</h3>' + j.roles.map(r => '<h4>' + escapeText(r.title) + ' · ' + escapeText(r.period) + '</h4>' + roleContent(r)).join("")).join("") + '</section>' +
  '<section><h2>Projets & réalisations</h2>' + cv.projects.map(p => '<h3>' + escapeText(p.title) + ' · ' + escapeText(p.period) + '</h3>' + list(p.details) + '<p>Environnement · ' + escapeText(p.environment) + '</p>').join("") + '</section>' +
  '<section><h2>Formation</h2>' + cv.education.map(e => '<p><strong>' + escapeText(e.title) + '</strong> · ' + escapeText(e.school) + ' · ' + escapeText(e.period) + '</p>').join("") + '</section>' +
  '<section><h2>Certifications</h2>' + cv.certifications.map(c => '<h3>' + escapeText(c.title) + '</h3>' + list(c.items)).join("") + '</section>' +
  '<section><h2>Environnement technique</h2>' + cv.technical.map(s => '<p><strong>' + escapeText(s.title) + '</strong> · ' + escapeText(s.items.join(", ")) + '</p>').join("") + '</section>' +
  '<section><h2>Langues</h2><p>' + escapeText(cv.languages) + '</p></section>';
document.querySelector(".print").addEventListener("click", () => window.print());
const toggle = document.querySelector(".menu-toggle");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  select("navigation").classList.toggle("open", open);
});
select("navigation").addEventListener("click", e => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    select("navigation").classList.remove("open");
  }
});
