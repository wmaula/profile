/* =====================================================================
   Logika halaman admin (admin.html). Tidak digunakan oleh halaman publik.

   Alur singkat:
   1. Simpan username/repo/branch/token GitHub (localStorage, hanya di
      perangkat ini).
   2. Ambil isi assets/js/data.js dari GitHub lewat Contents API.
   3. Tampilkan sebagai form yang mudah diedit.
   4. Saat "Simpan", susun ulang jadi teks JavaScript yang valid lalu
      commit langsung ke GitHub lewat Contents API (PUT).
   ===================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "cvAdminConfig_v1";
  const GITHUB_API = "https://api.github.com";
  const DATA_PATH = "assets/js/data.js";

  let config = { owner: "", repo: "", branch: "main", token: "" };
  let formState = null;
  let currentSha = null;
  let pendingPhotoFile = null;
  let messageTimer = null;

  /* ---------- Deskripsi field setiap daftar (list) di data.js ---------- */
  const LIST_CONFIGS = [
    { key: "bio", path: ["about", "bio"], simpleString: true, itemLabel: "Paragraf" },
    { key: "personal", path: ["about", "personal"], itemLabel: "Info", fields: [
      { key: "label", label: "Label" },
      { key: "value", label: "Isi" }
    ]},
    { key: "focusAreas", path: ["about", "focusAreas"], itemLabel: "Topik", fields: [
      { key: "label", label: "Judul" },
      { key: "icon", label: "Ikon (bootstrap-icons, tanpa bi-)" },
      { key: "description", label: "Deskripsi", type: "textarea" }
    ]},
    { key: "education", path: ["education"], itemLabel: "Pendidikan", fields: [
      { key: "degree", label: "Gelar/Jenjang" },
      { key: "institution", label: "Institusi" },
      { key: "location", label: "Lokasi" },
      { key: "period", label: "Periode" }
    ]},
    { key: "experience", path: ["experience"], itemLabel: "Pengalaman", fields: [
      { key: "role", label: "Peran" },
      { key: "project", label: "Proyek/Kegiatan", type: "textarea" },
      { key: "funder", label: "Pemberi Dana" },
      { key: "period", label: "Periode" }
    ]},
    { key: "teaching", path: ["teaching"], itemLabel: "Pengajaran", fields: [
      { key: "role", label: "Peran" },
      { key: "description", label: "Deskripsi", type: "textarea" },
      { key: "institution", label: "Institusi" },
      { key: "period", label: "Periode" }
    ]},
    { key: "training", path: ["training"], itemLabel: "Pelatihan", fields: [
      { key: "title", label: "Judul" },
      { key: "institution", label: "Penyelenggara" },
      { key: "period", label: "Periode" }
    ]},
    { key: "communityService", path: ["communityService"], itemLabel: "Pengabdian", fields: [
      { key: "title", label: "Kegiatan", type: "textarea" },
      { key: "period", label: "Periode" }
    ]},
    { key: "intellectualProperty", path: ["intellectualProperty"], itemLabel: "HKI", fields: [
      { key: "title", label: "Judul dan jenis HKI" },
      { key: "period", label: "Tahun" }
    ]},
    { key: "membership", path: ["membership"], itemLabel: "Keanggotaan", fields: [
      { key: "name", label: "Nama Organisasi" },
      { key: "period", label: "Periode" }
    ]},
    { key: "awards", path: ["awards"], itemLabel: "Penghargaan", fields: [
      { key: "title", label: "Judul" },
      { key: "period", label: "Periode" }
    ]},
    { key: "technical", path: ["skills", "technical"], simpleString: true, itemLabel: "Keahlian Teknis" },
    { key: "software", path: ["skills", "software"], simpleString: true, itemLabel: "Software" },
    { key: "languages", path: ["skills", "languages"], itemLabel: "Bahasa", fields: [
      { key: "name", label: "Bahasa" },
      { key: "level", label: "Level" }
    ]},
    { key: "publications", path: ["publications"], itemLabel: "Publikasi", fields: [
      { key: "title", label: "Judul", type: "textarea" },
      { key: "authors", label: "Penulis (gaya Vancouver, pisahkan koma)", type: "textarea" },
      { key: "journal", label: "Jurnal (nama lengkap)" },
      { key: "journalAbbr", label: "Singkatan jurnal" },
      { key: "year", label: "Tahun" },
      { key: "volume", label: "Volume" },
      { key: "issue", label: "Nomor (issue)" },
      { key: "pages", label: "Halaman" },
      { key: "doi", label: "DOI" },
      { key: "link", label: "Link (opsional, menimpa DOI)" }
    ]}
  ];

  const PROFILE_FIELDS = [
    ["field-name", ["profile", "name"]],
    ["field-nickname", ["profile", "nickname"]],
    ["field-credentials", ["profile", "credentials"]],
    ["field-role", ["profile", "role"]],
    ["field-department", ["profile", "department"]],
    ["field-institution", ["profile", "institution"]],
    ["field-location", ["profile", "location"]],
    ["field-tagline", ["profile", "tagline"]],
    ["field-email", ["profile", "email"]],
    ["field-cvFile", ["profile", "cvFile"]],
    ["field-address", ["profile", "address"]],
    ["field-photo", ["profile", "photo"]],
    ["field-social-googleScholar", ["profile", "social", "googleScholar"]],
    ["field-social-linkedin", ["profile", "social", "linkedin"]],
    ["field-social-orcid", ["profile", "social", "orcid"]],
    ["field-social-scopus", ["profile", "social", "scopus"]],
    ["field-social-github", ["profile", "social", "github"]],
    ["field-social-researchgate", ["profile", "social", "researchgate"]]
  ];

  /* ---------- helpers ---------- */
  function getPath(obj, path) {
    return path.reduce((o, k) => (o ? o[k] : undefined), obj);
  }
  function setPath(obj, path, value) {
    let o = obj;
    for (let i = 0; i < path.length - 1; i++) o = o[path[i]];
    o[path[path.length - 1]] = value;
  }
  function utf8ToBase64(str) {
    return btoa(unescape(encodeURIComponent(str)));
  }
  function base64ToUtf8(b64) {
    return decodeURIComponent(escape(atob(b64.replace(/\n/g, ""))));
  }
  function el(id) { return document.getElementById(id); }

  function showMessage(type, text) {
    const box = el("adminMessage");
    box.textContent = text;
    box.className = "admin-message show " + type;
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => box.classList.remove("show"), 7000);
  }

  function setStatus(state) {
    const pill = el("connectionStatus");
    pill.classList.remove("status-off", "status-on", "status-error");
    if (state === "connected") {
      pill.textContent = "Terhubung: " + config.owner + "/" + config.repo;
      pill.classList.add("status-on");
    } else if (state === "loading") {
      pill.textContent = "Memuat...";
      pill.classList.add("status-off");
    } else if (state === "error") {
      pill.textContent = "Gagal terhubung";
      pill.classList.add("status-error");
    } else {
      pill.textContent = "Belum terhubung";
      pill.classList.add("status-off");
    }
  }

  function setSaving(isSaving) {
    [el("saveBtn"), el("saveBtnBottom")].forEach(btn => {
      if (!btn) return;
      btn.disabled = isSaving;
      btn.innerHTML = isSaving
        ? '<span class="spinner-border spinner-border-sm"></span> Menyimpan...'
        : '<i class="bi bi-cloud-upload"></i> ' + (btn.id === "saveBtn" ? "Simpan ke Website" : "Simpan Semua Perubahan ke Website");
    });
  }

  /* ---------- penyimpanan config ----------
     Username/repo/branch disimpan di localStorage. Token hanya disimpan
     permanen (localStorage) kalau "Ingat token" dicentang; kalau tidak,
     token disimpan di sessionStorage dan hilang saat tab/browser ditutup. */
  const SESSION_TOKEN_KEY = "cvAdminToken_session";
  let rememberToken = false;

  function loadConfig() {
    let cfg = { owner: "", repo: "", branch: "main", token: "" };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) cfg = Object.assign(cfg, JSON.parse(raw));
    } catch (e) { /* abaikan config rusak */ }
    rememberToken = !!cfg.token;
    if (!cfg.token) {
      try { cfg.token = sessionStorage.getItem(SESSION_TOKEN_KEY) || ""; } catch (e) { /* abaikan */ }
    }
    return cfg;
  }
  function persistConfig() {
    const saved = { owner: config.owner, repo: config.repo, branch: config.branch,
                    token: rememberToken ? config.token : "" };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    try {
      if (rememberToken) sessionStorage.removeItem(SESSION_TOKEN_KEY);
      else sessionStorage.setItem(SESSION_TOKEN_KEY, config.token);
    } catch (e) { /* abaikan */ }
  }

  /* Tebak username & repo dari alamat GitHub Pages,
     mis. https://wmaula.github.io/profile/admin.html -> wmaula / profile */
  function guessRepoFromLocation() {
    const m = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    if (!m) return null;
    const first = location.pathname.split("/").filter(Boolean)[0] || "";
    const repo = first && !/\.html?$/i.test(first) ? first : m[1] + ".github.io";
    return { owner: m[1], repo: repo };
  }

  /* ---------- GitHub API ---------- */
  function githubHeaders() {
    return {
      Authorization: "Bearer " + config.token,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
  }

  function githubGetFile(path) {
    const url = GITHUB_API + "/repos/" + config.owner + "/" + config.repo + "/contents/" + path +
      "?ref=" + encodeURIComponent(config.branch);
    return fetch(url, { headers: githubHeaders() });
  }

  function githubPutFile(path, base64Content, sha, message) {
    const body = { message: message, content: base64Content, branch: config.branch };
    if (sha) body.sha = sha;
    const url = GITHUB_API + "/repos/" + config.owner + "/" + config.repo + "/contents/" + path;
    return fetch(url, {
      method: "PUT",
      headers: Object.assign({ "Content-Type": "application/json" }, githubHeaders()),
      body: JSON.stringify(body)
    });
  }

  async function loadFromGithub() {
    setStatus("loading");
    try {
      const res = await githubGetFile(DATA_PATH);
      if (!res.ok) {
        if (res.status === 401) throw new Error("Token tidak valid, sudah kedaluwarsa, atau tidak punya izin.");
        if (res.status === 404) throw new Error("Repository/file tidak ditemukan. Cek username, nama repo, dan branch.");
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || ("Gagal memuat data (" + res.status + ")."));
      }
      const json = await res.json();
      currentSha = json.sha;
      const jsContent = base64ToUtf8(json.content);
      const extracted = new Function(jsContent + "\nreturn CV_DATA;")();
      formState = JSON.parse(JSON.stringify(extracted));
      LIST_CONFIGS.forEach(c => { if (!Array.isArray(getPath(formState, c.path))) setPath(formState, c.path, []); });
      if (formState.profile) delete formState.profile.phone; // nomor HP tidak ditampilkan/disimpan lagi
      renderAllSections();
      resetImport();
      setImportStatus("", "");
      resetCvImport();
      setCvStatus("", "");
      el("dataForm").classList.remove("d-none");
      el("reloadBtn").disabled = false;
      el("saveBtn").disabled = false;
      setStatus("connected");
      showMessage("success", "Data berhasil dimuat dari GitHub.");
    } catch (err) {
      setStatus("error");
      showMessage("error", err.message);
    }
  }

  function buildDataJsContent() {
    const header = "/* File ini dikelola lewat admin.html. Semua isi CV ada di objek\n" +
      "   di bawah ini. Bisa juga diedit manual, asal formatnya tetap objek\n" +
      "   JavaScript yang valid (teks pakai tanda kutip dua, seperti JSON). */\n\n";
    return header + "const CV_DATA = " + JSON.stringify(formState, null, 2) + ";\n";
  }

  async function uploadPhoto() {
    const path = (formState.profile.photo || "assets/img/profile.png").replace(/^\/+/, "");
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(pendingPhotoFile);
    });
    const base64 = dataUrl.split(",")[1];
    let existingSha = null;
    const getRes = await githubGetFile(path);
    if (getRes.ok) {
      const j = await getRes.json();
      existingSha = j.sha;
    }
    const putRes = await githubPutFile(path, base64, existingSha, "Update foto profil via admin - " + new Date().toISOString());
    if (!putRes.ok) {
      const body = await putRes.json().catch(() => ({}));
      throw new Error("Foto gagal diupload: " + (body.message || putRes.status));
    }
    pendingPhotoFile = null;
    el("photoUploadInput").value = "";
  }

  async function saveToGithub() {
    if (!formState) return;
    setSaving(true);
    try {
      const content = buildDataJsContent();
      const res = await githubPutFile(DATA_PATH, utf8ToBase64(content), currentSha,
        "Update data CV via admin - " + new Date().toISOString());
      if (!res.ok) {
        if (res.status === 409) throw new Error('Data di GitHub berubah sejak terakhir dimuat. Klik "Muat Ulang" lalu edit ulang.');
        if (res.status === 401) throw new Error("Token tidak valid / tidak punya izin menulis ke repo ini.");
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || ("Gagal menyimpan (" + res.status + ")."));
      }
      const resJson = await res.json();
      currentSha = resJson.content.sha;

      if (pendingPhotoFile) {
        await uploadPhoto();
      }

      showMessage("success", "Tersimpan! Perubahan akan tampil di website dalam 30-60 detik.");
    } catch (err) {
      showMessage("error", err.message);
    } finally {
      setSaving(false);
    }
  }

  /* ---------- render: profil (field statis) ---------- */
  function bindProfileFields() {
    PROFILE_FIELDS.forEach(([id, path]) => {
      const input = el(id);
      if (!input) return;
      input.value = getPath(formState, path) || "";
      input.oninput = () => setPath(formState, path, input.value);
    });

    const typedEl = el("field-typedRoles");
    typedEl.value = (formState.profile.typedRoles || []).join(", ");
    typedEl.oninput = () => {
      formState.profile.typedRoles = typedEl.value.split(",").map(s => s.trim()).filter(Boolean);
    };
  }

  el("photoUploadInput").addEventListener("change", (e) => {
    pendingPhotoFile = e.target.files[0] || null;
  });

  /* ---------- render: daftar berulang (education, experience, dst) ---------- */
  function renderList(cfg) {
    const container = el("list-" + cfg.key);
    const arr = getPath(formState, cfg.path);
    container.innerHTML = "";

    if (!arr.length) {
      const empty = document.createElement("div");
      empty.className = "admin-list-empty";
      empty.textContent = "Belum ada data.";
      container.appendChild(empty);
    }

    arr.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "admin-row";

      const fieldsWrap = document.createElement("div");
      fieldsWrap.className = "admin-row-fields";

      if (cfg.simpleString) {
        const field = document.createElement("div");
        field.className = "admin-field";
        field.style.gridColumn = "1 / -1";
        const label = document.createElement("label");
        label.textContent = cfg.itemLabel;
        const input = document.createElement("input");
        input.type = "text";
        input.className = "form-control form-control-sm";
        input.value = item || "";
        input.oninput = () => { arr[idx] = input.value; };
        field.appendChild(label);
        field.appendChild(input);
        fieldsWrap.appendChild(field);
      } else {
        cfg.fields.forEach(fd => {
          const field = document.createElement("div");
          field.className = "admin-field";
          const label = document.createElement("label");
          label.textContent = fd.label;
          const input = fd.type === "textarea" ? document.createElement("textarea") : document.createElement("input");
          if (fd.type !== "textarea") input.type = "text";
          else input.rows = 2;
          input.className = "form-control form-control-sm";
          input.value = item[fd.key] || "";
          input.oninput = () => { item[fd.key] = input.value; };
          field.appendChild(label);
          field.appendChild(input);

          if (fd.key === "icon") {
            const preview = document.createElement("i");
            preview.setAttribute("data-icon-preview", "");
            preview.className = "bi bi-" + (item.icon || "question-circle");
            field.appendChild(preview);
            input.addEventListener("input", () => {
              preview.className = "bi bi-" + (input.value.trim() || "question-circle");
            });
          }

          fieldsWrap.appendChild(field);
        });
      }

      row.appendChild(fieldsWrap);

      const actions = document.createElement("div");
      actions.className = "admin-row-actions";

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.title = "Pindah ke atas";
      upBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
      upBtn.disabled = idx === 0;
      upBtn.onclick = () => {
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        renderList(cfg);
      };

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.title = "Pindah ke bawah";
      downBtn.innerHTML = '<i class="bi bi-arrow-down"></i>';
      downBtn.disabled = idx === arr.length - 1;
      downBtn.onclick = () => {
        [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
        renderList(cfg);
      };

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.title = "Hapus";
      delBtn.className = "remove-btn";
      delBtn.innerHTML = '<i class="bi bi-trash"></i>';
      delBtn.onclick = () => {
        if (confirm("Hapus entri ini?")) {
          arr.splice(idx, 1);
          renderList(cfg);
        }
      };

      actions.appendChild(upBtn);
      actions.appendChild(downBtn);
      actions.appendChild(delBtn);
      row.appendChild(actions);
      container.appendChild(row);
    });
  }

  function addListItem(cfg) {
    const arr = getPath(formState, cfg.path);
    if (cfg.simpleString) {
      arr.push("");
    } else {
      const blank = {};
      cfg.fields.forEach(fd => { blank[fd.key] = ""; });
      arr.push(blank);
    }
    renderList(cfg);
  }

  document.querySelectorAll("[data-add-list]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cfg = LIST_CONFIGS.find(c => c.key === btn.dataset.addList);
      if (cfg) addListItem(cfg);
    });
  });

  function renderAllSections() {
    bindProfileFields();
    LIST_CONFIGS.forEach(renderList);
  }

  /* ---------- impor publikasi dari file ekspor Google Scholar ---------- */
  let importEntries = [];

  function setImportStatus(type, text) {
    const box = el("importStatus");
    if (!text) {
      box.className = "import-status d-none";
      box.textContent = "";
      return;
    }
    box.textContent = text;
    box.className = "import-status " + type;
  }

  function resetImport() {
    importEntries = [];
    el("importReview").classList.add("d-none");
    el("importList").innerHTML = "";
    el("importFile").value = "";
    el("importPaste").value = "";
  }

  function updateImportCount() {
    const n = el("importList").querySelectorAll("input[type=checkbox]:checked").length;
    const btn = el("importApply");
    btn.textContent = "Tambahkan yang dipilih (" + n + ")";
    btn.disabled = n === 0;
  }

  const IMPORT_BADGES = {
    "new": { text: "Baru", cls: "badge-new" },
    "exists": { text: "Sudah ada", cls: "badge-exists" },
    "dup-in-file": { text: "Ganda di file", cls: "badge-exists" }
  };

  function renderImportReview(result) {
    const counts = { "new": 0, "exists": 0, "dup-in-file": 0 };
    importEntries.forEach(e => { counts[e.status]++; });

    let summary = "Format terbaca: " + result.format + ". Ditemukan " + importEntries.length + " entri: " +
      counts["new"] + " baru, " + counts.exists + " sudah ada di daftar";
    if (counts["dup-in-file"]) summary += ", " + counts["dup-in-file"] + " ganda di dalam file";
    summary += ".";
    if (result.skipped) summary += " " + result.skipped + " entri tanpa judul dilewati.";
    el("importSummary").textContent = summary;

    const list = el("importList");
    list.innerHTML = "";
    importEntries.forEach((entry, idx) => {
      const item = document.createElement("label");
      item.className = "import-item" + (entry.status === "new" ? "" : " import-item-dim");

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = entry.status === "new";
      cb.dataset.idx = String(idx);
      cb.addEventListener("change", updateImportCount);

      const body = document.createElement("div");
      body.className = "import-item-body";
      const title = document.createElement("div");
      title.className = "import-title";
      title.textContent = entry.title;
      const meta = document.createElement("div");
      meta.className = "import-meta";
      const bits = [entry.journal || "jurnal tidak tertulis", entry.year || "tahun tidak tertulis"];
      if (entry.authors) bits.push(entry.authors);
      meta.textContent = bits.join(" · ");
      body.appendChild(title);
      body.appendChild(meta);

      const badge = document.createElement("span");
      badge.className = "import-badge " + IMPORT_BADGES[entry.status].cls;
      badge.textContent = IMPORT_BADGES[entry.status].text;

      item.appendChild(cb);
      item.appendChild(body);
      item.appendChild(badge);
      list.appendChild(item);
    });

    el("importReview").classList.remove("d-none");
    updateImportCount();
  }

  function handleImportText(text) {
    setImportStatus("", "");
    if (!formState) {
      setImportStatus("error", "Muat data dari GitHub dulu sebelum mengimpor.");
      return;
    }
    let result;
    try {
      result = ScholarImport.parse(text);
    } catch (err) {
      el("importReview").classList.add("d-none");
      setImportStatus("error", err.message);
      return;
    }
    importEntries = ScholarImport.annotate(result.entries, formState.publications || []);
    renderImportReview(result);
  }

  function applyImport() {
    const picked = Array.from(el("importList").querySelectorAll("input[type=checkbox]:checked"))
      .map(cb => importEntries[Number(cb.dataset.idx)]);
    if (!picked.length) return;

    const pubs = formState.publications;
    const added = picked.map(e => ({ title: e.title, journal: e.journal, year: e.year, link: e.link }));
    added.forEach(a => pubs.push(a));
    if (el("importSort").checked) ScholarImport.sortByYearDesc(pubs);

    renderList(LIST_CONFIGS.find(c => c.key === "publications"));
    const rows = el("list-publications").children;
    added.forEach(a => {
      const row = rows[pubs.indexOf(a)];
      if (row) row.classList.add("admin-row-new");
    });

    resetImport();
    setImportStatus("success", added.length + " publikasi ditambahkan ke daftar di bawah (ditandai hijau). " +
      'Periksa dulu, lalu klik "Simpan ke Website" supaya tayang.');
  }

  el("importFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => handleImportText(String(reader.result));
    reader.onerror = () => setImportStatus("error", "File tidak bisa dibaca. Coba ekspor ulang atau pakai kotak tempel teks.");
    reader.readAsText(file, "UTF-8");
  });

  el("importPasteBtn").addEventListener("click", () => handleImportText(el("importPaste").value));

  el("importSelectNew").addEventListener("click", () => {
    el("importList").querySelectorAll("input[type=checkbox]").forEach(cb => {
      cb.checked = importEntries[Number(cb.dataset.idx)].status === "new";
    });
    updateImportCount();
  });

  el("importSelectNone").addEventListener("click", () => {
    el("importList").querySelectorAll("input[type=checkbox]").forEach(cb => { cb.checked = false; });
    updateImportCount();
  });

  el("importApply").addEventListener("click", applyImport);
  el("importCancel").addEventListener("click", () => {
    resetImport();
    setImportStatus("", "");
  });

  /* ---------- impor publikasi dari cv_data.json (proyek CV) ---------- */
  let cvParsed = null;
  let cvPlan = null;

  function setCvStatus(type, text) {
    const box = el("cvImportStatus");
    if (!text) {
      box.className = "import-status d-none";
      box.textContent = "";
      return;
    }
    box.textContent = text;
    box.className = "import-status " + type;
  }

  function resetCvImport() {
    cvParsed = null;
    cvPlan = null;
    el("cvImportReview").classList.add("d-none");
    el("cvImportPlan").innerHTML = "";
    el("cvImportFile").value = "";
  }

  function cvMode() {
    const checked = document.querySelector('input[name="cvImportMode"]:checked');
    return checked ? checked.value : "replace";
  }

  function planGroup(title, items, cls, openByDefault) {
    if (!items.length) return null;
    const box = document.createElement("details");
    box.className = "plan-group " + cls;
    if (openByDefault) box.open = true;
    const sum = document.createElement("summary");
    sum.textContent = title + " (" + items.length + ")";
    const ul = document.createElement("ul");
    items.forEach(t => {
      const li = document.createElement("li");
      li.textContent = t;
      ul.appendChild(li);
    });
    box.appendChild(sum);
    box.appendChild(ul);
    return box;
  }

  function renderCvPlan() {
    const mode = cvMode();
    cvPlan = CvImport.plan(cvParsed.entries, formState.publications || [], mode);
    const host = el("cvImportPlan");
    host.innerHTML = "";

    const total = cvPlan.result.length;
    const head = document.createElement("div");
    head.className = "plan-total";
    head.textContent = "Daftar publikasi website sekarang " + (formState.publications || []).length +
      " entri, setelah diterapkan menjadi " + total + " entri.";
    host.appendChild(head);

    [
      planGroup("Ditambahkan", cvPlan.added, "plan-added", true),
      planGroup("Diperbarui (detail dilengkapi atau berubah)", cvPlan.updated, "plan-updated", true),
      planGroup("Tidak berubah", cvPlan.unchanged, "plan-same", false),
      planGroup("Akan dihapus dari website (tidak ada di CV)", cvPlan.removed, "plan-removed", true),
      planGroup("Dipertahankan (tidak ada di CV)", cvPlan.kept, "plan-same", false)
    ].forEach(g => { if (g) host.appendChild(g); });

    const changes = cvPlan.added.length + cvPlan.updated.length + cvPlan.removed.length;
    el("cvImportApply").disabled = changes === 0;
    if (changes === 0) {
      const none = document.createElement("div");
      none.className = "plan-total";
      none.textContent = "Tidak ada perubahan: daftar website sudah sama dengan CV.";
      host.appendChild(none);
    }
  }

  function handleCvImportText(text) {
    setCvStatus("", "");
    if (!formState) {
      setCvStatus("error", "Muat data dari GitHub dulu sebelum mengimpor.");
      return;
    }
    try {
      cvParsed = CvImport.parse(text);
    } catch (err) {
      cvParsed = null;
      el("cvImportReview").classList.add("d-none");
      setCvStatus("error", err.message);
      return;
    }
    let summary = "Terbaca " + cvParsed.entries.length + " publikasi dari CV";
    if (cvParsed.lastUpdated) summary += " (data CV diperbarui " + cvParsed.lastUpdated + ")";
    summary += ".";
    if (cvParsed.withoutDoi) summary += " Perhatian: " + cvParsed.withoutDoi + " entri tidak punya DOI.";
    if (cvParsed.skipped) summary += " " + cvParsed.skipped + " entri tanpa judul dilewati.";
    el("cvImportSummary").textContent = summary;
    renderCvPlan();
    el("cvImportReview").classList.remove("d-none");
  }

  function applyCvImport() {
    if (!cvPlan) return;
    const pubs = formState.publications;
    const removedCount = cvPlan.removed.length;
    const flags = cvPlan.flags;
    pubs.splice(0, pubs.length, ...cvPlan.result);

    renderList(LIST_CONFIGS.find(c => c.key === "publications"));
    const rows = el("list-publications").children;
    pubs.forEach((p, i) => {
      if (flags.has(p) && rows[i]) rows[i].classList.add("admin-row-new");
    });

    const msg = cvPlan.added.length + " publikasi ditambahkan, " + cvPlan.updated.length + " diperbarui" +
      (removedCount ? ", " + removedCount + " dihapus" : "") + ". Baris yang berubah ditandai hijau. " +
      'Periksa dulu, lalu klik "Simpan ke Website" supaya tayang (atau "Muat Ulang" untuk membatalkan).';
    resetCvImport();
    setCvStatus("success", msg);
  }

  el("cvImportFile").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => handleCvImportText(String(reader.result));
    reader.onerror = () => setCvStatus("error", "File tidak bisa dibaca. Coba unggah ulang.");
    reader.readAsText(file, "UTF-8");
  });

  document.querySelectorAll('input[name="cvImportMode"]').forEach(r => {
    r.addEventListener("change", () => { if (cvParsed && formState) renderCvPlan(); });
  });

  el("cvImportApply").addEventListener("click", applyCvImport);
  el("cvImportCancel").addEventListener("click", () => {
    resetCvImport();
    setCvStatus("", "");
  });

  /* ---------- wiring tombol ---------- */
  el("connectBtn").addEventListener("click", () => {
    config = {
      owner: el("cfgOwner").value.trim(),
      repo: el("cfgRepo").value.trim(),
      branch: el("cfgBranch").value.trim() || "main",
      token: el("cfgToken").value.trim()
    };
    rememberToken = el("cfgRemember").checked;
    if (!config.owner || !config.repo || !config.token) {
      showMessage("error", "Username, nama repository, dan token wajib diisi.");
      return;
    }
    persistConfig();
    loadFromGithub();
  });

  el("reloadBtn").addEventListener("click", () => {
    if (formState && !confirm("Muat ulang akan menimpa perubahan yang belum disimpan. Lanjutkan?")) return;
    loadFromGithub();
  });

  el("saveBtn").addEventListener("click", saveToGithub);
  el("saveBtnBottom").addEventListener("click", saveToGithub);

  el("forgetBtn").addEventListener("click", () => {
    if (!confirm("Hapus token tersimpan di perangkat ini?")) return;
    localStorage.removeItem(STORAGE_KEY);
    try { sessionStorage.removeItem(SESSION_TOKEN_KEY); } catch (e) { /* abaikan */ }
    const guess = guessRepoFromLocation() || { owner: "", repo: "" };
    config = { owner: guess.owner, repo: guess.repo, branch: "main", token: "" };
    rememberToken = false;
    el("cfgRemember").checked = false;
    el("cfgOwner").value = config.owner;
    el("cfgRepo").value = config.repo;
    el("cfgBranch").value = "main";
    el("cfgToken").value = "";
    formState = null;
    currentSha = null;
    resetImport();
    setImportStatus("", "");
    resetCvImport();
    setCvStatus("", "");
    el("dataForm").classList.add("d-none");
    el("reloadBtn").disabled = true;
    el("saveBtn").disabled = true;
    setStatus("off");
    showMessage("info", "Token dihapus dari perangkat ini.");
  });

  /* ---------- init ---------- */
  config = loadConfig();
  const guess = guessRepoFromLocation();
  if (guess) {
    if (!config.owner) config.owner = guess.owner;
    if (!config.repo) config.repo = guess.repo;
  }
  el("cfgRemember").checked = rememberToken;
  if (config.owner && config.repo) {
    el("readmeLink").href = "https://github.com/" + encodeURIComponent(config.owner) + "/" +
      encodeURIComponent(config.repo) + "#5-halaman-admin";
  }
  el("cfgOwner").value = config.owner || "";
  el("cfgRepo").value = config.repo || "";
  el("cfgBranch").value = config.branch || "main";
  el("cfgToken").value = config.token || "";
  setStatus("off");
  if (config.token && config.owner && config.repo) {
    loadFromGithub();
  }

})();
