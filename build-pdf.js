const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = __dirname;
const cv = vm.runInNewContext(fs.readFileSync(path.join(root, "content.js"), "utf8") + "\ncv;");
const pages = [];
let commands = [], y = 0;
const special = {"’": 146, "‘": 145, "–": 150, "—": 151, "œ": 156, "Œ": 140, "…": 133, "•": 149, "€": 128, "↗": 62};
function literal(s) {
  let out = "";
  for (const c of String(s)) {
    let n = special[c] ?? c.codePointAt(0);
    if (n > 255) n = 63;
    if (n < 32 || n > 126) out += "\\" + n.toString(8).padStart(3, "0");
    else out += /[()\\]/.test(c) ? "\\" + c : c;
  }
  return "(" + out + ")";
}
function line(s, x, yy, size, font, color = "0.19 0.16 0.14") {
  commands.push("BT /" + font + " " + size + " Tf " + color + " rg 1 0 0 1 " + x + " " + yy + " Tm " + literal(s) + " Tj ET");
}
function rule(yy) { commands.push("0.62 0.49 0.32 RG 0.6 w 48 " + yy + " m 547 " + yy + " l S"); }
function newPage() {
  if (commands.length) pages.push(commands);
  commands = [];
  y = 788;
  if (pages.length) {
    line(cv.name + "  ·  " + cv.title, 48, y, 10, "F1", "0.46 0.35 0.26");
    rule(y - 8); y -= 28;
  }
}
function ensure(h) { if (y - h < 54) newPage(); }
function wrap(s, max) {
  const rows = []; let row = "";
  for (const word of String(s).split(/\s+/)) {
    if (row && (row + " " + word).length > max) { rows.push(row); row = word; }
    else row += (row ? " " : "") + word;
  }
  if (row) rows.push(row);
  return rows;
}
function para(s, options = {}) {
  const {size = 10, font = "F1", indent = 0, color = "0.23 0.21 0.19", gap = 3} = options;
  const rows = wrap(s, Math.floor((499 - indent) / (size * .51)));
  if (rows.length <= 8) ensure(rows.length * size * 1.32 + gap);
  for (const row of rows) { ensure(size * 1.32); line(row, 48 + indent, y, size, font, color); y -= size * 1.32; }
  y -= gap;
}
function heading(s) {
  ensure(85); y -= 8; line(s, 48, y, 17, "F2", "0.46 0.35 0.26"); y -= 9; rule(y); y -= 19;
}
function sub(s) { ensure(34); para(s, {size: 11, font: "F3", gap: 1}); }
newPage();
line(cv.name, 48, y - 10, 32, "F2"); y -= 42;
para(cv.title, {size: 15, font: "F2", color: "0.46 0.35 0.26"});
para(cv.intro, {size: 11, color: "0.46 0.35 0.26"});
para([cv.location, cv.email, cv.linkedin].filter(Boolean).join(" · "), {size: 10});
rule(y); y -= 18;
heading("Profil");
cv.about.forEach(p => para(p));
heading("Compétences clés");
for (const s of cv.skills) {
  sub(s.title);
  s.items.forEach(i => para("• " + i, {indent: 8, gap: 1}));
  y -= 5;
}
heading("Expériences professionnelles");
for (const job of cv.experience) {
  sub(job.company + " · " + job.period);
  for (const role of job.roles) {
    ensure(45);
    sub(role.title);
    para(role.period, {size: 9, color: "0.46 0.35 0.26", gap: 2});
    if (role.groups) {
      for (const group of role.groups) {
        if (group.title) { ensure(32); para(group.title, {font: "F3", size: 10, gap: 2}); }
        group.duties.forEach(d => para("• " + d, {indent: 8, gap: 1}));
      }
    } else role.duties.forEach(d => para("• " + d, {indent: 8, gap: 1}));
    y -= 5;
  }
}
heading("Réalisations techniques & projets R&D");
for (const p of cv.projects) {
  sub(p.period + " – " + p.title);
  p.details.forEach(d => para("• " + d, {indent: 8, gap: 1}));
  para("Environnement · " + p.environment, {size: 9, color: "0.46 0.35 0.26"});
}
heading("Formation");
for (const e of cv.education) para(e.title + " · " + e.school + " · " + e.period);
heading("Certifications");
for (const c of cv.certifications) { sub(c.title); c.items.forEach(i => para("• " + i, {indent: 8, gap: 1})); y -= 5; }
heading("Environnement technique");
for (const s of cv.technical) para(s.title + " · " + s.items.join(", "));
heading("Langues");
para(cv.languages);
if (commands.length) pages.push(commands);
const objects = [];
const add = s => { objects.push(s); return objects.length; };
add("<< /Type /Catalog /Pages 2 0 R >>");
add("");
add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
add("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>");
add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
const ids = [];
pages.forEach((ops, i) => {
  const footer = "BT /F1 9 Tf 0.46 0.35 0.26 rg 1 0 0 1 48 30 Tm " + literal(cv.name + "  ·  " + (i + 1) + " / " + pages.length) + " Tj ET";
  const stream = ops.concat(footer).join("\n");
  const pageId = objects.length + 1;
  ids.push(pageId);
  add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents " + (pageId + 1) + " 0 R >>");
  add("<< /Length " + Buffer.byteLength(stream) + " >>\nstream\n" + stream + "\nendstream");
});
objects[1] = "<< /Type /Pages /Count " + pages.length + " /Kids [" + ids.map(n => n + " 0 R").join(" ") + "] >>";
let pdf = "%PDF-1.4\n", offsets = [0];
objects.forEach((obj, i) => { offsets.push(Buffer.byteLength(pdf)); pdf += (i + 1) + " 0 obj\n" + obj + "\nendobj\n"; });
const start = Buffer.byteLength(pdf);
pdf += "xref\n0 " + offsets.length + "\n0000000000 65535 f \n";
offsets.slice(1).forEach(n => { pdf += String(n).padStart(10, "0") + " 00000 n \n"; });
pdf += "trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + start + "\n%%EOF\n";
fs.writeFileSync(path.join(root, "CV-Thais-Valade.pdf"), pdf);
process.stdout.write(pages.length + " pages générées.\n");
