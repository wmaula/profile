/* =====================================================================
   Pembaca file ekspor Google Scholar untuk halaman admin (admin.html).

   Format yang didukung (semuanya tersedia di menu Export profil Scholar):
   CSV, BibTeX, RefMan (.ris), dan EndNote (.enw).

   Hasil parse berupa daftar entri { title, journal, year, link, authors }.
   Field "authors" hanya dipakai untuk membantu Bapak mengenali entri di
   layar review, tidak disimpan ke data.js.
   ===================================================================== */

(function (global) {
  "use strict";

  const ACCENTS = { "'": "́", "`": "̀", "^": "̂", '"': "̈", "~": "̃" };

  /* ---------- util teks ---------- */
  function collapse(s) {
    return String(s || "").replace(/\s+/g, " ").trim();
  }

  function cleanLatex(s) {
    let t = String(s || "");
    t = t.replace(/\\([`'^"~])\s*\{?\\?([a-zA-Z])\}?/g, function (m, acc, ch) {
      return ch + ACCENTS[acc];
    });
    t = t.replace(/\\(&|%|_|#|\$)/g, "$1");
    t = t.replace(/[{}]/g, "");
    return collapse(t.normalize("NFC"));
  }

  function normalizeTitle(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/^(the|a|an) /, "");
  }

  function sameTitle(a, b) {
    const na = normalizeTitle(a);
    const nb = normalizeTitle(b);
    if (!na || !nb) return false;
    if (na === nb) return true;
    // Judul yang dipotong ("...") tetap dianggap sama kalau cukup panjang.
    const short = na.length <= nb.length ? na : nb;
    const long = na.length <= nb.length ? nb : na;
    return short.length >= 40 && long.indexOf(short) === 0;
  }

  function yearOf(s) {
    const m = String(s || "").match(/(?:19|20)\d{2}/);
    return m ? m[0] : "";
  }

  function doiToLink(doi) {
    const d = collapse(doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
    return d ? "https://doi.org/" + d : "";
  }

  // swap = true untuk format "Nama, Depan" (BibTeX, RIS, EndNote); false untuk
  // "Inisial Nama" yang dipisah koma (CSV Google Scholar).
  function formatAuthors(list, swap) {
    const names = list
      .map(function (a) {
        const parts = collapse(a).split(",");
        return swap && parts.length === 2 ? collapse(parts[1]) + " " + collapse(parts[0]) : collapse(a);
      })
      .filter(Boolean);
    if (names.length <= 3) return names.join(", ");
    return names.slice(0, 3).join(", ") + ", dkk.";
  }

  function makeEntry(fields) {
    return {
      title: collapse(fields.title),
      journal: collapse(fields.journal),
      year: yearOf(fields.year),
      link: collapse(fields.link),
      authors: collapse(fields.authors)
    };
  }

  /* ---------- BibTeX ---------- */
  function matchClose(text, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < text.length; i++) {
      const c = text[i];
      if (c === "\\") { i++; continue; }
      if (c === "{") depth++;
      else if (c === "}") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function parseBibFields(body) {
    const fields = {};
    let i = 0;
    while (i < body.length) {
      while (i < body.length && /[\s,]/.test(body[i])) i++;
      const nm = /^([A-Za-z][A-Za-z0-9_\-:]*)\s*=\s*/.exec(body.slice(i));
      if (!nm) break;
      const name = nm[1].toLowerCase();
      i += nm[0].length;
      let value = "";
      const ch = body[i];
      if (ch === "{") {
        const end = matchClose(body, i);
        if (end === -1) { value = body.slice(i + 1); i = body.length; }
        else { value = body.slice(i + 1, end); i = end + 1; }
      } else if (ch === '"') {
        let j = i + 1;
        let depth = 0;
        for (; j < body.length; j++) {
          const c = body[j];
          if (c === "\\") { j++; continue; }
          if (c === "{") depth++;
          else if (c === "}") depth--;
          else if (c === '"' && depth === 0) break;
        }
        value = body.slice(i + 1, j);
        i = j + 1;
      } else {
        const bare = /^[^,\s}]+/.exec(body.slice(i));
        value = bare ? bare[0] : "";
        i += value.length;
      }
      fields[name] = value;
    }
    return fields;
  }

  function parseBibtex(text) {
    const entries = [];
    let skipped = 0;
    let i = 0;
    while (i < text.length) {
      const at = text.indexOf("@", i);
      if (at === -1) break;
      const head = /^@([A-Za-z]+)\s*\{/.exec(text.slice(at, at + 60));
      if (!head) { i = at + 1; continue; }
      const type = head[1].toLowerCase();
      const openIdx = at + head[0].length - 1;
      const closeIdx = matchClose(text, openIdx);
      const end = closeIdx === -1 ? text.length : closeIdx;
      i = end + 1;
      if (type === "comment" || type === "string" || type === "preamble") continue;

      const inner = text.slice(openIdx + 1, end);
      const comma = inner.indexOf(",");
      const f = parseBibFields(comma === -1 ? "" : inner.slice(comma + 1));
      const title = cleanLatex(f.title);
      if (!title) { skipped++; continue; }

      const authorList = cleanLatex(f.author || "").split(/\s+and\s+/i);
      entries.push(makeEntry({
        title: title,
        journal: cleanLatex(f.journal || f.booktitle || f.school || f.howpublished || f.publisher || f.institution || ""),
        year: f.year || f.date || "",
        link: f.doi ? doiToLink(cleanLatex(f.doi)) : cleanLatex(f.url || ""),
        authors: formatAuthors(authorList, true)
      }));
    }
    return { entries: entries, skipped: skipped };
  }

  /* ---------- CSV ---------- */
  function detectDelimiter(firstLine) {
    const counts = { ",": 0, ";": 0, "\t": 0 };
    let inQuote = false;
    for (let i = 0; i < firstLine.length; i++) {
      const c = firstLine[i];
      if (c === '"') inQuote = !inQuote;
      else if (!inQuote && counts.hasOwnProperty(c)) counts[c]++;
    }
    let best = ",";
    Object.keys(counts).forEach(function (d) {
      if (counts[d] > counts[best]) best = d;
    });
    return best;
  }

  function parseCsvRows(text, delim) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuote = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQuote) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else inQuote = false;
        } else {
          field += c;
        }
      } else if (c === '"') {
        inQuote = true;
      } else if (c === delim) {
        row.push(field);
        field = "";
      } else if (c === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else if (c !== "\r") {
        field += c;
      }
    }
    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter(function (r) {
      return r.some(function (f) { return collapse(f) !== ""; });
    });
  }

  const CSV_ALIASES = {
    title: ["title", "judul", "article title", "document title", "judul artikel"],
    journal: ["publication", "journal", "source", "venue", "source title", "publication title", "journal/book", "publication name", "jurnal"],
    year: ["year", "tahun", "publication year", "pubyear"],
    doi: ["doi"],
    url: ["url", "link", "article url", "article link"],
    authors: ["authors", "author", "author(s)", "penulis"]
  };

  function findColumn(header, names) {
    for (let n = 0; n < names.length; n++) {
      const idx = header.indexOf(names[n]);
      if (idx !== -1) return idx;
    }
    return -1;
  }

  function parseCsv(text) {
    const firstLine = text.split("\n")[0] || "";
    const rows = parseCsvRows(text, detectDelimiter(firstLine));
    if (rows.length < 2) {
      throw new Error("Format file tidak dikenali atau tidak ada datanya. Gunakan hasil ekspor Google Scholar (CSV, BibTeX, RIS, atau EndNote).");
    }
    const header = rows[0].map(function (h) { return collapse(h).toLowerCase(); });
    const col = {};
    Object.keys(CSV_ALIASES).forEach(function (k) { col[k] = findColumn(header, CSV_ALIASES[k]); });
    if (col.title === -1) {
      throw new Error('Kolom judul ("Title") tidak ditemukan di baris pertama CSV. Kolom yang terbaca: ' +
        header.join(", ") + ".");
    }
    const entries = [];
    let skipped = 0;
    rows.slice(1).forEach(function (r) {
      const get = function (k) { return col[k] === -1 ? "" : (r[col[k]] || ""); };
      const title = collapse(get("title"));
      if (!title) { skipped++; return; }
      const rawAuthors = collapse(get("authors"));
      let authors = "";
      if (rawAuthors) {
        authors = rawAuthors.indexOf(";") !== -1
          ? formatAuthors(rawAuthors.split(/\s*;\s*/), true)
          : formatAuthors(rawAuthors.split(/\s*,\s*|\s+and\s+/i), false);
      }
      entries.push(makeEntry({
        title: title,
        journal: get("journal"),
        year: get("year"),
        link: get("doi") ? doiToLink(get("doi")) : get("url"),
        authors: authors
      }));
    });
    return { entries: entries, skipped: skipped };
  }

  /* ---------- RIS (RefMan) ---------- */
  function parseRis(text) {
    const records = [];
    let cur = null;
    let lastTag = null;
    text.split(/\r?\n/).forEach(function (line) {
      const m = /^([A-Z][A-Z0-9])\s{1,2}-\s?(.*)$/.exec(line);
      if (m) {
        const tag = m[1];
        const val = m[2];
        if (tag === "TY") { cur = { authors: [] }; records.push(cur); lastTag = null; return; }
        if (!cur) return;
        if (tag === "ER") { cur = null; lastTag = null; return; }
        lastTag = tag;
        if (tag === "AU" || tag === "A1") cur.authors.push(val);
        else if (!cur[tag]) cur[tag] = val;
      } else if (cur && lastTag && line.trim() && lastTag !== "AU" && lastTag !== "A1") {
        cur[lastTag] += " " + line.trim();
      }
    });
    const entries = [];
    let skipped = 0;
    records.forEach(function (r) {
      const title = collapse(r.TI || r.T1);
      if (!title) { skipped++; return; }
      entries.push(makeEntry({
        title: title,
        journal: r.JO || r.JF || r.JA || r.T2 || r.BT || r.PB || "",
        year: r.PY || r.Y1 || r.DA || "",
        link: r.DO ? doiToLink(r.DO) : (r.UR || ""),
        authors: formatAuthors(r.authors, true)
      }));
    });
    return { entries: entries, skipped: skipped };
  }

  /* ---------- EndNote (.enw) ---------- */
  function parseEndnote(text) {
    const records = [];
    let cur = null;
    text.split(/\r?\n/).forEach(function (line) {
      const m = /^%([0-9A-Z])\s(.*)$/.exec(line);
      if (!m) return;
      const tag = m[1];
      const val = m[2];
      if (tag === "0") { cur = { authors: [] }; records.push(cur); return; }
      if (!cur) return;
      if (tag === "A") cur.authors.push(val);
      else if (!cur[tag]) cur[tag] = val;
    });
    const entries = [];
    let skipped = 0;
    records.forEach(function (r) {
      const title = collapse(r.T);
      if (!title) { skipped++; return; }
      entries.push(makeEntry({
        title: title,
        journal: r.J || r.B || r.I || "",
        year: r.D || "",
        link: r.R ? doiToLink(r.R) : (r.U || ""),
        authors: formatAuthors(r.authors, true)
      }));
    });
    return { entries: entries, skipped: skipped };
  }

  /* ---------- deteksi format & API publik ---------- */
  function detectFormat(text) {
    if (/^\s*@[A-Za-z]+\s*\{/m.test(text)) return "BibTeX";
    if (/^TY\s{1,2}-\s/m.test(text)) return "RIS";
    if (/^%0\s/m.test(text)) return "EndNote";
    return "CSV";
  }

  function parse(raw) {
    const text = String(raw || "").replace(/^﻿/, "");
    if (!text.trim()) {
      throw new Error("File atau teks yang diberikan kosong.");
    }
    if (/^PK\x03\x04/.test(text) || /^%PDF/.test(text)) {
      throw new Error("File ini bukan hasil ekspor teks (tampaknya Excel/ZIP atau PDF). Ekspor ulang dari Google Scholar sebagai CSV atau BibTeX.");
    }
    const format = detectFormat(text);
    let result;
    if (format === "BibTeX") result = parseBibtex(text);
    else if (format === "RIS") result = parseRis(text);
    else if (format === "EndNote") result = parseEndnote(text);
    else result = parseCsv(text);

    if (!result.entries.length) {
      throw new Error("Tidak ada entri publikasi yang bisa dibaca dari " + format + " ini.");
    }
    return { format: format, entries: result.entries, skipped: result.skipped };
  }

  /* Tandai tiap entri: "new", "exists" (sudah ada di daftar), atau "dup-in-file". */
  function annotate(entries, existingPublications) {
    const seen = [];
    return entries.map(function (e) {
      let status = "new";
      if ((existingPublications || []).some(function (p) { return sameTitle(p.title, e.title); })) {
        status = "exists";
      } else if (seen.some(function (t) { return sameTitle(t, e.title); })) {
        status = "dup-in-file";
      }
      seen.push(e.title);
      return Object.assign({}, e, { status: status });
    });
  }

  /* Urutkan di tempat: tahun terbaru di atas, tanpa tahun di paling bawah. */
  function sortByYearDesc(list) {
    return list.sort(function (a, b) {
      const ya = parseInt(a.year, 10);
      const yb = parseInt(b.year, 10);
      const va = isNaN(ya) ? -Infinity : ya;
      const vb = isNaN(yb) ? -Infinity : yb;
      return vb - va;
    });
  }

  global.ScholarImport = {
    parse: parse,
    annotate: annotate,
    sortByYearDesc: sortByYearDesc,
    normalizeTitle: normalizeTitle,
    sameTitle: sameTitle
  };

})(typeof window !== "undefined" ? window : globalThis);
