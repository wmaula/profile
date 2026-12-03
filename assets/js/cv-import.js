/* =====================================================================
   Pembaca cv_data.json (dari proyek "CV Ahmad Watsiq Maula", folder
   cv-builder) untuk halaman admin (admin.html).

   cv_data.json adalah hasil pembaruan berkala CV (ORCID, Crossref, PDDIKTI)
   dengan aturan: hanya jurnal internasional bereputasi dengan DOI.
   Modul ini hanya MEMBACA daftar "publications" dan menyusun rencana
   perubahan untuk daftar publikasi website. Tidak ada yang tersimpan
   sebelum Bapak menekan "Simpan ke Website".

   Membutuhkan scholar-import.js (untuk pencocokan judul).
   ===================================================================== */

(function (global) {
  "use strict";

  // Field yang dibandingkan untuk menentukan entri "diperbarui".
  const TRACKED = ["title", "journal", "journalAbbr", "year", "volume", "issue", "pages", "authors", "doi"];

  function str(v) {
    return v === undefined || v === null ? "" : String(v).replace(/\s+/g, " ").trim();
  }

  function cleanDoi(v) {
    return str(v).replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").replace(/^doi:\s*/i, "");
  }

  function parse(raw) {
    let data;
    try {
      data = JSON.parse(String(raw || "").replace(/^﻿/, ""));
    } catch (e) {
      throw new Error("File ini bukan JSON yang valid. Unggah cv_data.json dari folder cv-builder di proyek CV.");
    }
    if (!data || !Array.isArray(data.publications)) {
      throw new Error('File tidak memuat daftar "publications". Pastikan ini cv_data.json dari proyek CV.');
    }

    const entries = [];
    let skipped = 0;
    data.publications.forEach(function (p) {
      if (!p || !str(p.title)) { skipped++; return; }
      entries.push({
        title: str(p.title),
        journal: str(p.journal),
        journalAbbr: str(p.journal_abbr || p.journalAbbr),
        year: str(p.year),
        volume: str(p.volume),
        issue: str(p.issue),
        pages: str(p.pages),
        authors: Array.isArray(p.authors) ? p.authors.map(str).filter(Boolean).join(", ") : str(p.authors),
        doi: cleanDoi(p.doi),
        link: ""
      });
    });
    if (!entries.length) {
      throw new Error("Daftar publikasi di file ini kosong.");
    }
    return {
      entries: entries,
      skipped: skipped,
      withoutDoi: entries.filter(function (e) { return !e.doi; }).length,
      lastUpdated: data.meta && data.meta.last_updated ? str(data.meta.last_updated) : ""
    };
  }

  function isSame(existing, incoming) {
    const a = cleanDoi(existing.doi).toLowerCase();
    const b = incoming.doi.toLowerCase();
    if (a && b) return a === b;
    return global.ScholarImport.sameTitle(existing.title, incoming.title);
  }

  function differs(existing, incoming) {
    return TRACKED.some(function (k) { return str(existing[k]) !== str(incoming[k]); });
  }

  /* Susun rencana perubahan daftar publikasi website.
     mode "replace": daftar website diganti persis dengan daftar CV.
     mode "merge"  : tambah entri baru, lengkapi detail entri yang cocok,
                     pertahankan entri lain, lalu urutkan dari tahun terbaru.
     Mengembalikan { result, added, updated, unchanged, removed, kept, flags }
     (daftar berisi judul; "flags" menandai objek hasil yang baru/diperbarui). */
  function plan(cvEntries, existing, mode) {
    const used = {};
    const matchIdx = cvEntries.map(function (cv) {
      for (let i = 0; i < existing.length; i++) {
        if (!used[i] && isSame(existing[i], cv)) { used[i] = true; return i; }
      }
      return -1;
    });

    const out = { result: [], added: [], updated: [], unchanged: [], removed: [], kept: [], flags: new Map() };

    cvEntries.forEach(function (cv, k) {
      const idx = matchIdx[k];
      const prev = idx === -1 ? null : existing[idx];
      const merged = Object.assign({}, cv, { link: prev && prev.link ? prev.link : "" });
      if (!prev) {
        out.added.push(cv.title);
        out.flags.set(merged, "added");
      } else if (differs(prev, cv)) {
        out.updated.push(cv.title);
        out.flags.set(merged, "updated");
      } else {
        out.unchanged.push(cv.title);
      }
      if (mode === "replace") out.result.push(merged);
      else if (!prev) out.result.push(merged);
      else if (out.flags.has(merged)) {
        // merge: perbarui entri yang ada di tempatnya
        out.flags.delete(merged);
        const updatedItem = Object.assign({}, prev, merged);
        out.flags.set(updatedItem, "updated");
        out.result.push(updatedItem);
      } else {
        out.result.push(prev);
      }
    });

    existing.forEach(function (ex, i) {
      if (used[i]) return;
      if (mode === "replace") out.removed.push(ex.title);
      else { out.kept.push(ex.title); out.result.push(ex); }
    });

    if (mode !== "replace") global.ScholarImport.sortByYearDesc(out.result);
    return out;
  }

  global.CvImport = { parse: parse, plan: plan };

})(typeof window !== "undefined" ? window : globalThis);
