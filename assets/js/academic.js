/* Menggambar data.js ke tampilan akademis (index.html).
   Bapak tidak perlu mengedit file ini; isi diatur lewat data.js / admin.html,
   dan bagian CV diperbarui otomatis dari PDF di folder cv/. */

(function () {
  "use strict";

  const data = CV_DATA;
  const p = data.profile || {};

  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function $(id) { return document.getElementById(id); }
  function fill(id, html) { const el = $(id); if (el) el.innerHTML = html; }
  function hideIfEmpty(listId, headId, items) {
    if (items && items.length) return;
    const list = $(listId); if (list) list.style.display = "none";
    const head = headId && $(headId); if (head) head.style.display = "none";
  }

  /* ---------- kepala halaman ---------- */
  const fullName = p.name + (p.credentials ? ", " + p.credentials : "");
  document.title = fullName;
  fill("name", esc(fullName));
  const navName = $("navName");
  if (navName) { navName.title = p.name; navName.setAttribute("aria-label", p.name + ", back to top"); }
  fill("role", esc(p.role));
  fill("affil", [p.department, p.institution, p.location].filter(Boolean).map(esc).join(" &middot; "));

  const photo = $("photo");
  if (p.photo) {
    photo.src = p.photo;
    photo.alt = "Photo of " + p.name;
    photo.onerror = function () { photo.remove(); document.querySelector(".masthead").classList.add("no-photo"); };
  } else {
    photo.remove();
    document.querySelector(".masthead").classList.add("no-photo");
  }

  const social = p.social || {};
  const links = [];
  if (p.email) links.push(`<li><a href="mailto:${esc(p.email)}"><i class="bi bi-envelope"></i>${esc(p.email)}</a></li>`);
  if (social.orcid) links.push(`<li><a href="${esc(social.orcid)}" target="_blank" rel="noopener"><i class="ai ai-orcid"></i>ORCID</a></li>`);
  if (social.googleScholar) links.push(`<li><a href="${esc(social.googleScholar)}" target="_blank" rel="noopener"><i class="ai ai-google-scholar"></i>Google Scholar</a></li>`);
  if (social.scopus) links.push(`<li><a href="${esc(social.scopus)}" target="_blank" rel="noopener"><i class="ai ai-scopus"></i>Scopus</a></li>`);
  // GitHub: pakai link dari data.js; kalau kosong dan situs dibuka dari
  // <username>.github.io, link dibentuk otomatis dari username tersebut.
  let github = social.github || "";
  const ghHost = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if (!github && ghHost) github = "https://github.com/" + ghHost[1];
  if (github) links.push(`<li><a href="${esc(github)}" target="_blank" rel="noopener"><i class="bi bi-github"></i>GitHub</a></li>`);
  if (social.researchgate) links.push(`<li><a href="${esc(social.researchgate)}" target="_blank" rel="noopener"><i class="ai ai-researchgate"></i>ResearchGate</a></li>`);
  if (social.linkedin) links.push(`<li><a href="${esc(social.linkedin)}" target="_blank" rel="noopener"><i class="bi bi-linkedin"></i>LinkedIn</a></li>`);
  if (p.cvFile) links.push(`<li><a class="cv-btn" href="${esc(encodeURI(p.cvFile))}" target="_blank" rel="noopener"><i class="bi bi-file-earmark-pdf"></i>Download CV (PDF)</a></li>`);
  fill("links", links.join(""));

  /* ---------- about ---------- */
  const about = data.about || {};
  fill("bio", (about.bio || []).map(t => `<p>${esc(t)}</p>`).join(""));
  fill("interests", (about.focusAreas || []).map(f =>
    `<li><strong>${esc(f.label)}</strong>${f.description ? `<span>${esc(f.description)}</span>` : ""}</li>`).join(""));

  /* ---------- publikasi (Vancouver, sama dengan CV) ---------- */
  const self = (function () {
    const parts = String(p.name || "").trim().split(/\s+/);
    if (parts.length < 2) return "";
    const last = parts.pop();
    return last + " " + parts.map(w => w[0].toUpperCase()).join("");
  })();

  function citation(pub) {
    const names = String(pub.authors || "").split(",").map(s => s.trim()).filter(Boolean);
    const shown = names.filter(n => !/^et al\.?$/i.test(n)).slice(0, 6)
      .map(n => (n === self ? `<strong>${esc(n)}</strong>` : esc(n)));
    if (names.length > 6) shown.push("et al");
    let src = esc(pub.journalAbbr || pub.journal || "");
    if (src) src += ".";
    if (pub.year) src += (src ? " " : "") + esc(pub.year);
    if (pub.volume) {
      src += ";" + esc(pub.volume);
      if (pub.issue) src += "(" + esc(pub.issue) + ")";
      if (pub.pages) src += ":" + esc(pub.pages);
    }
    if (src) src += ".";
    return (shown.length ? shown.join(", ") + ". " : "") + src;
  }

  const pubs = data.publications || [];
  fill("pubCount", pubs.length ? "(" + pubs.length + ")" : "");
  fill("pubs", pubs.map(pub => {
    const href = pub.link || (pub.doi ? "https://doi.org/" + pub.doi : "");
    const title = href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(pub.title)}</a>` : esc(pub.title);
    const doi = pub.doi
      ? ` <a class="pub-doi" href="https://doi.org/${esc(pub.doi)}" target="_blank" rel="noopener">doi:${esc(pub.doi)}</a>` : "";
    return `<li><span class="pub-title">${title}</span><span class="pub-cite">${citation(pub)}${doi}</span></li>`;
  }).join(""));

  /* ---------- baris berulang dengan tahun di kanan ---------- */
  function row(main, year) {
    return `<li><div>${main}</div><div class="yr">${esc(year || "")}</div></li>`;
  }

  fill("researchList", (data.experience || []).map(e => row(
    `<span class="lead">${esc(e.role)}</span>${e.project ? ", " + esc(e.project) : ""}` +
    (e.funder ? ` <span class="fund">(${esc(e.funder)})</span>` : ""), e.period)).join(""));

  fill("teachingList", (data.teaching || []).map(t => row(
    `<span class="lead">${esc(t.role)}</span>${t.description ? ", " + esc(t.description) : ""}` +
    (t.institution ? `<span class="place">${esc(t.institution)}</span>` : "") +
    ((t.details || []).length ? `<ul class="details">${t.details.map(d => `<li>${esc(d)}</li>`).join("")}</ul>` : ""),
    t.period)).join(""));

  fill("educationList", (data.education || []).map(e => row(
    `<span class="lead">${esc(e.degree)}</span>` +
    `<span class="place">${esc([e.institution, e.location].filter(Boolean).join(", "))}</span>`, e.period)).join(""));

  const simple = (items, key) => (items || []).map(i => row(esc(i[key]), i.period)).join("");
  fill("serviceList", simple(data.communityService, "title"));
  fill("ipList", simple(data.intellectualProperty, "title"));
  fill("membershipList", simple(data.membership, "name"));
  fill("awardsList", simple(data.awards, "title"));
  fill("trainingList", (data.training || []).map(t => row(
    esc(t.title) + (t.institution ? `<span class="place">${esc(t.institution)}</span>` : ""), t.period)).join(""));

  hideIfEmpty("serviceList", null, data.communityService);
  hideIfEmpty("ipList", "ipHead", data.intellectualProperty);

  /* ---------- keahlian & kontak ---------- */
  const sk = data.skills || {};
  const skillRows = [];
  if ((sk.technical || []).length) skillRows.push(["Technical", sk.technical.map(esc).join("; ")]);
  if ((sk.software || []).length) skillRows.push(["Software", sk.software.map(esc).join(", ")]);
  if ((sk.languages || []).length) skillRows.push(["Languages", sk.languages.map(l => `${esc(l.name)} (${esc(String(l.level).toLowerCase())})`).join(", ")]);
  fill("skills", skillRows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join(""));

  const contact = [];
  if (p.email) contact.push(["Email", `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`]);
  if (p.address) contact.push(["Address", esc(p.address)]);
  if (social.orcid) contact.push(["ORCID", `<a href="${esc(social.orcid)}" target="_blank" rel="noopener">${esc(social.orcid.replace(/^https?:\/\//, ""))}</a>`]);
  fill("contactList", contact.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join(""));

  const meta = data.meta || {};
  fill("foot", `<span>&copy; ${new Date().getFullYear()} ${esc(p.name)}</span>` +
    (meta.cvUpdated ? `<span>Last updated ${esc(meta.cvUpdated)}</span>` : ""));
})();
