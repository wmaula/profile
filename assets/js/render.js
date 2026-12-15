/* =====================================================================
   File ini yang "menggambar" semua data dari data.js ke halaman.
   Bapak umumnya TIDAK PERLU mengedit file ini. Cukup edit data.js.

   Catatan teknis: script ini sengaja dijalankan langsung (tanpa menunggu
   event DOMContentLoaded) karena tag <script>-nya diletakkan di akhir
   <body>, dan karena vendor-init.js (typed.js/purecounter) di bawahnya
   butuh atribut yang sudah diisi script ini lebih dulu.
   ===================================================================== */

(function () {
  "use strict";

  const data = CV_DATA;

  /* ---------- helpers ---------- */
  function escapeHTML(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initials(name) {
    return String(name || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(w => w[0].toUpperCase())
      .join("");
  }

  function initialsAvatarDataURI(name) {
    const text = initials(name) || "AW";
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>
      <rect width='200' height='200' fill='#032539'/>
      <text x='100' y='118' font-family='Poppins,Arial,sans-serif' font-size='72'
            font-weight='700' fill='#05778B' text-anchor='middle'>${text}</text>
    </svg>`;
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function firstYear(periodText) {
    const match = String(periodText || "").match(/\d{4}/);
    return match ? parseInt(match[0], 10) : null;
  }

  function set(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  /* ---------- social links (shared by hero + footer) ---------- */
  function socialLinksHTML(profile) {
    const social = profile.social || {};
    const items = [];
    if (profile.email) {
      items.push({ href: "mailto:" + profile.email, icon: "bi bi-envelope", label: "Email" });
    }
    if (social.googleScholar) items.push({ href: social.googleScholar, icon: "ai ai-google-scholar", label: "Google Scholar" });
    if (social.linkedin) items.push({ href: social.linkedin, icon: "bi bi-linkedin", label: "LinkedIn" });
    if (social.orcid) items.push({ href: social.orcid, icon: "ai ai-orcid", label: "ORCID" });
    if (social.scopus) items.push({ href: social.scopus, icon: "ai ai-scopus", label: "Scopus" });
    if (social.researchgate) items.push({ href: social.researchgate, icon: "ai ai-researchgate", label: "ResearchGate" });

    return items.map(it => `
      <a href="${escapeHTML(it.href)}" target="_blank" rel="noopener" title="${escapeHTML(it.label)}">
        <i class="${it.icon}"></i>
      </a>
    `).join("");
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    const p = data.profile;
    const nicknameHTML = p.nickname
      ? ` <span class="hero-nickname">&ldquo;${escapeHTML(p.nickname)}&rdquo;</span>`
      : "";
    set("heroName", escapeHTML(p.name) + nicknameHTML);

    const typedEl = document.querySelector(".typed");
    if (typedEl && p.typedRoles && p.typedRoles.length) {
      typedEl.setAttribute("data-typed-items", p.typedRoles.join(","));
      typedEl.textContent = p.typedRoles[0];
    }

    set("heroSocialLinks", socialLinksHTML(p));

    document.title = p.name + (p.credentials ? ", " + p.credentials : "");
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const p = data.profile;
    const a = data.about;

    const photo = document.getElementById("profilePhoto");
    photo.src = p.photo;
    photo.onerror = function () {
      this.onerror = null;
      this.src = initialsAvatarDataURI(p.name);
    };

    set("aboutTagline", escapeHTML(p.tagline));
    set("aboutHeadline", escapeHTML(p.role));
    set("aboutBio", (a.bio || []).map(par => `<p>${escapeHTML(par)}</p>`).join(""));

    const personal = a.personal || [];
    const mid = Math.ceil(personal.length / 2);
    const rowHTML = row => row.map(item => `
      <li><i class="bi bi-chevron-right"></i> <strong>${escapeHTML(item.label)}:</strong> <span>${escapeHTML(item.value)}</span></li>
    `).join("");
    set("personalInfoLeft", rowHTML(personal.slice(0, mid)));
    set("personalInfoRight", rowHTML(personal.slice(mid)));
  }

  /* ---------- Stats (all numbers derived from real data, nothing invented) ---------- */
  function renderStats() {
    const publicationsCount = (data.publications || []).length;
    const projectsCount = (data.experience || []).length;

    const funders = new Set();
    (data.experience || []).forEach(e => { if (e.funder) funders.add(e.funder); });

    let yearsTeaching = null;
    const teachingStart = firstYear((data.teaching || [])[0] && data.teaching[0].period);
    if (teachingStart) {
      yearsTeaching = Math.max(1, new Date().getFullYear() - teachingStart);
    }

    const stats = [
      { icon: "bi-journal-richtext", end: publicationsCount, label: "Publications" },
      { icon: "bi-clipboard-data", end: projectsCount, label: "Research Projects" },
      { icon: "bi-globe", end: funders.size, label: "Partner Organizations" }
    ];
    if (yearsTeaching) {
      stats.splice(2, 0, { icon: "bi-mortarboard", end: yearsTeaching, label: "Years Teaching" });
    }

    set("statsRow", stats.map(s => `
      <div class="col-lg-3 col-md-6 d-flex flex-column align-items-center">
        <i class="bi ${s.icon}"></i>
        <div class="stats-item">
          <span data-purecounter-start="0" data-purecounter-end="${s.end}" data-purecounter-duration="1" class="purecounter"></span>
          <p>${escapeHTML(s.label)}</p>
        </div>
      </div>
    `).join(""));
  }

  /* ---------- Resume: summary ---------- */
  function renderResumeSummary() {
    const p = data.profile;
    set("resumeSummary", `
      <h4>${escapeHTML(p.name + (p.credentials ? ", " + p.credentials : ""))}</h4>
      <p><em>${escapeHTML(p.tagline)}</em></p>
      <ul>
        <li>${escapeHTML(p.address)}</li>
        <li>${p.email ? `<a href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a>` : ""}</li>
      </ul>
    `);
  }

  /* ---------- Resume: repeating item lists ---------- */
  function resumeItemHTML({ title, period, subtitle, body }) {
    return `
      <div class="resume-item">
        <h4>${escapeHTML(title)}</h4>
        ${period ? `<h5>${escapeHTML(period)}</h5>` : ""}
        ${subtitle ? `<p><em>${escapeHTML(subtitle)}</em></p>` : ""}
        ${body ? `<p>${escapeHTML(body)}</p>` : ""}
      </div>
    `;
  }

  function renderEducation() {
    set("educationList", (data.education || []).map(e => resumeItemHTML({
      title: e.degree,
      period: e.period,
      subtitle: `${e.institution}, ${e.location}`
    })).join(""));
  }

  function renderExperience() {
    set("experienceList", (data.experience || []).map(e => resumeItemHTML({
      title: e.role,
      period: e.period,
      subtitle: e.project,
      body: e.funder
    })).join(""));
  }

  function renderTeaching() {
    set("teachingList", (data.teaching || []).map(t => resumeItemHTML({
      title: t.role,
      period: t.period,
      subtitle: t.description,
      body: t.institution
    })).join(""));
  }

  function renderTraining() {
    set("trainingList", (data.training || []).map(t => resumeItemHTML({
      title: t.title,
      period: t.period,
      subtitle: t.institution
    })).join(""));
  }

  function renderMembership() {
    set("membershipList", (data.membership || []).map(m => resumeItemHTML({
      title: m.name,
      period: m.period
    })).join(""));
  }

  function renderAwards() {
    set("awardsList", (data.awards || []).map(a => resumeItemHTML({
      title: a.title,
      period: a.period
    })).join(""));
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const s = data.skills || {};
    set("skillsTechnical", (s.technical || []).map(t => `<li><i class="bi bi-chevron-right"></i> ${escapeHTML(t)}</li>`).join(""));
    set("skillsSoftware", (s.software || []).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join(""));
    set("skillsLanguages", (s.languages || []).map(l => `<li><i class="bi bi-chevron-right"></i> ${escapeHTML(l.name)} &middot; ${escapeHTML(l.level)}</li>`).join(""));
  }

  /* ---------- Publications ---------- */
  // Nama penulis dalam gaya Vancouver untuk dicetak tebal, mis. "Maula AW",
  // diturunkan otomatis dari profile.name ("Ahmad Watsiq Maula").
  function selfAuthorName() {
    const parts = String(data.profile.name || "").trim().split(/\s+/);
    if (parts.length < 2) return "";
    const last = parts.pop();
    return last + " " + parts.map(w => w[0].toUpperCase()).join("");
  }

  // Sitasi Vancouver, sama dengan format di cv-builder: maksimal 6 penulis
  // lalu "et al", singkatan jurnal, tahun;volume(nomor):halaman, doi.
  function vancouverHTML(pub, self) {
    const names = String(pub.authors || "").split(",").map(s => s.trim()).filter(Boolean);
    if (!names.length) return "";
    const shown = names.slice(0, 6).map(n => (n === self ? `<strong>${escapeHTML(n)}</strong>` : escapeHTML(n)));
    if (names.length > 6) shown.push("et al");

    let src = escapeHTML(pub.journalAbbr || pub.journal || "");
    if (src) src += ".";
    if (pub.year) src += (src ? " " : "") + escapeHTML(pub.year);
    if (pub.volume) {
      src += ";" + escapeHTML(pub.volume);
      if (pub.issue) src += "(" + escapeHTML(pub.issue) + ")";
      if (pub.pages) src += ":" + escapeHTML(pub.pages);
    }
    src += ".";
    if (pub.doi) {
      src += ` <a href="https://doi.org/${escapeHTML(pub.doi)}" target="_blank" rel="noopener">doi:${escapeHTML(pub.doi)}</a>`;
    }
    return shown.join(", ") + ". " + src;
  }

  function renderPublications() {
    const items = data.publications || [];
    const self = selfAuthorName();
    set("publicationsList", items.map(pub => {
      const href = pub.link || (pub.doi ? "https://doi.org/" + pub.doi : "");
      const titleInner = href
        ? `<a href="${escapeHTML(href)}" target="_blank" rel="noopener">${escapeHTML(pub.title)}</a>`
        : escapeHTML(pub.title);
      const citation = vancouverHTML(pub, self);
      return `
        <div class="publication-item" data-aos="fade-up">
          <h4>${titleInner}</h4>
          ${citation ? `<div class="pub-citation">${citation}</div>` : (pub.doi ? `<div class="pub-citation"><a href="https://doi.org/${escapeHTML(pub.doi)}" target="_blank" rel="noopener">doi:${escapeHTML(pub.doi)}</a></div>` : "")}
          <div class="pub-meta">
            ${pub.journal ? `<span class="pub-journal">${escapeHTML(pub.journal)}</span>` : ""}
            ${pub.year ? `<span class="pub-year">${escapeHTML(pub.year)}</span>` : ""}
          </div>
        </div>
      `;
    }).join(""));
  }

  /* ---------- Focus Areas (reuses the template's decorative blob icons) ---------- */
  const BLOB_COLOR_CLASSES = ["item-cyan", "item-orange", "item-teal", "item-red", "item-indigo", "item-pink"];
  const BLOB_PATHS = [
    "M300,521.0016835830174C376.1290562159157,517.8887921683347,466.0731472004068,529.7835943286574,510.70327084640275,468.03025145048787C554.3714126377745,407.6079735673963,508.03601936045806,328.9844924480964,491.2728898941984,256.3432110539036C474.5976632858925,184.082847569629,479.9380746630129,96.60480741107993,416.23090153303,58.64404602377083C348.86323505073057,18.502131276798302,261.93793281208167,40.57373210992963,193.5410806939664,78.93577620505333C130.42746243093433,114.334589627462,98.30271207620316,179.96522072025542,76.75703585869454,249.04625023123273C51.97151888228291,328.5150500222984,13.704378332031375,421.85034740162234,66.52175969318436,486.19268352777647C119.04800174914682,550.1803526380478,217.28368757567262,524.383925680826,300,521.0016835830174",
    "M300,582.0697525312426C382.5290701553225,586.8405444964366,449.9789794690241,525.3245884688669,502.5850820975895,461.55621195738473C556.606425686781,396.0723002908107,615.8543463187945,314.28637112970534,586.6730223649479,234.56875336149918C558.9533121215079,158.8439757836574,454.9685369536778,164.00468322053177,381.49747125262974,130.76875717737553C312.15926192815925,99.40240125094834,248.97055460311594,18.661163978235184,179.8680185752513,50.54337015887873C110.5421016452524,82.52863877960104,119.82277516462835,180.83849132639028,109.12597500060166,256.43424936330496C100.08760227029461,320.3096726198365,92.17705696193138,384.0621239912766,124.79988738764834,439.7174275375508C164.83382741302287,508.01625554203684,220.96474134820875,577.5009287672846,300,582.0697525312426",
    "M300,541.5067337569781C382.14930387511276,545.0595476570109,479.8736841581634,548.3450877840088,526.4010558755058,480.5488172755941C571.5218469581645,414.80211281144784,517.5187510058486,332.0715597781072,496.52539010469104,255.14436215662573C477.37192572678356,184.95920475031193,473.57363656557914,105.61284051026155,413.0603344069578,65.22779650032875C343.27470386102294,18.654635553484475,251.2091493199835,5.337323636656869,175.0934190732945,40.62881213300186C97.87086631185822,76.43348514350839,51.98124368387456,156.15599469081315,36.44837278890362,239.84606092416172C21.716077023791087,319.22268207091537,43.775223500013084,401.1760424656574,96.891909868211,461.97329694683043C147.22146801428983,519.5804099606455,223.5754009179313,538.201503339737,300,541.5067337569781",
    "M300,503.46388370962813C374.79870501325706,506.71871716319447,464.8034551963731,527.1746412648533,510.4981551193396,467.86667711651364C555.9287308511215,408.9015244558933,512.6030010748507,327.5744911775523,490.211057578863,256.5855673507754C471.097692560561,195.9906835881958,447.69079081568157,138.11976852964426,395.19560036434837,102.3242989838813C329.3053358748298,57.3949838291264,248.02791733380457,8.279543830951368,175.87071277845988,42.242879143198664C103.41431057327972,76.34704239035025,93.79494320519305,170.9812938413882,81.28167332365135,250.07896920659033C70.17666984294237,320.27484674793965,64.84698225790005,396.69656628748305,111.28512138212992,450.4950937839243C156.20124167950087,502.5303643271138,231.32542653798444,500.4755392045468,300,503.46388370962813",
    "M300,532.3542879108572C369.38199826031484,532.3153073249985,429.10787420159085,491.63046689027357,474.5244479745417,439.17860296908856C522.8885846962883,383.3225815378663,569.1668002868075,314.3205725914397,550.7432151929288,242.7694973846089C532.6665558377875,172.5657663291529,456.2379748765914,142.6223662098291,390.3689995646985,112.34683881706744C326.66090330228417,83.06452184765237,258.84405631176094,53.51806209861945,193.32584062364296,78.48882559362697C121.61183558270385,105.82097193414197,62.805066853699245,167.19869350419734,48.57481801355237,242.6138429142374C34.843463184063346,315.3850353017275,76.69343916112496,383.4422959591041,125.22947124332185,439.3748458443577C170.7312796277747,491.8107796887764,230.57421082200815,532.3932930995766,300,532.3542879108572",
    "M300,566.797414625762C385.7384707136149,576.1784315230908,478.7894351017131,552.8928747891023,531.9192734346935,484.94944893311C584.6109503024035,417.5663521118492,582.489472248146,322.67544863468447,553.9536738515405,242.03673114598146C529.1557734026468,171.96086150256528,465.24506316201064,127.66468636344209,395.9583748389544,100.7403814666027C334.2173773831606,76.7482773500951,269.4350130405921,84.62216499799875,207.1952322260088,107.2889140133804C132.92018162631612,134.33871894543012,41.79353780512637,160.00259165414826,22.644507872594943,236.69541883565114C3.319112789854554,314.0945973066697,72.72355303640163,379.243833228382,124.04198916343866,440.3218312028393C172.9286146004772,498.5055451809895,224.45579914871206,558.5317968840102,300,566.797414625762"
  ];

  function renderFocusAreas() {
    const items = (data.about && data.about.focusAreas) || [];
    set("focusAreasRow", items.map((item, i) => {
      const colorClass = BLOB_COLOR_CLASSES[i % BLOB_COLOR_CLASSES.length];
      const blobPath = BLOB_PATHS[i % BLOB_PATHS.length];
      return `
        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${100 + (i % 6) * 100}">
          <div class="service-item ${colorClass} position-relative">
            <div class="icon">
              <svg width="100" height="100" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
                <path stroke="none" stroke-width="0" fill="#f5f5f5" d="${blobPath}"></path>
              </svg>
              <i class="bi bi-${escapeHTML(item.icon)}"></i>
            </div>
            <h3>${escapeHTML(item.label)}</h3>
            <p>${escapeHTML(item.description)}</p>
          </div>
        </div>
      `;
    }).join(""));
  }

  /* ---------- Contact ---------- */
  function renderContact() {
    const p = data.profile;
    const items = [
      { icon: "bi-geo-alt", label: "Address", value: p.address },
      { icon: "bi-envelope", label: "Email Us", value: p.email ? `<a href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a>` : "" }
    ];
    set("contactRow", items.map(it => `
      <div class="col-lg-5 col-md-6">
        <div class="info-item d-flex" data-aos="fade-up" data-aos-delay="200">
          <i class="bi ${it.icon} flex-shrink-0"></i>
          <div>
            <h3>${escapeHTML(it.label)}</h3>
            <p>${it.value}</p>
          </div>
        </div>
      </div>
    `).join(""));
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    const p = data.profile;
    set("footerName", escapeHTML(p.name));
    set("footerNameCopy", escapeHTML(p.name));
    set("footerTagline", escapeHTML(p.tagline));
    set("footerSocialLinks", socialLinksHTML(p));
    set("footerYear", "© " + new Date().getFullYear() + ". All Rights Reserved.");
  }

  /* ---------- init ---------- */
  renderHero();
  renderAbout();
  renderStats();
  renderResumeSummary();
  renderEducation();
  renderExperience();
  renderTeaching();
  renderTraining();
  renderMembership();
  renderAwards();
  renderSkills();
  renderPublications();
  renderFocusAreas();
  renderContact();
  renderFooter();

})();
