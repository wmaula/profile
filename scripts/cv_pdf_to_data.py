#!/usr/bin/env python3
"""Perbarui assets/js/data.js dari PDF CV terbaru di folder cv/.

Dijalankan otomatis oleh GitHub Action (.github/workflows/update-from-cv.yml)
setiap kali ada PDF baru di cv/. Bisa juga dijalankan manual:

    python3 scripts/cv_pdf_to_data.py                 # PDF terbaru di cv/
    python3 scripts/cv_pdf_to_data.py --pdf file.pdf  # PDF tertentu
    python3 scripts/cv_pdf_to_data.py --dry-run       # tampilkan ringkasan saja

PDF yang dibaca adalah keluaran build_cv.py versi web (cv-web.pdf), yang
tata letaknya tetap: judul bagian 12.5pt tebal, sitasi publikasi 9.5pt,
sub-item 10.5pt, dan kolom tahun rata kanan. Skrip menolak PDF yang masih
memuat nomor telepon, karena repo website bersifat publik.

Yang diperbarui dari PDF: pendidikan, publikasi, riset dan konsultasi,
pengabdian, pengajaran, HKI, pelatihan, keanggotaan, penghargaan, keahlian,
ORCID, dan link unduh CV. Profil, bio, dan fokus riset tidak disentuh.
"""
import argparse, json, os, pathlib, re, subprocess, sys

import pdfplumber

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "assets" / "js" / "data.js"
CV_DIR = ROOT / "cv"

PHONE_RE = re.compile(r"\b(mobile|phone|telp?|hp|wa|whatsapp)\s*:|\+?\(?62\)?[\s.-]*8\d{2}[\s.-]*\d{3}|\b08\d{2}[\s.-]?\d{3,4}[\s.-]?\d{3,4}", re.I)
YEAR_RE = re.compile(r"^(19|20)\d{2}([–-]((19|20)\d{2}|Now|now|present|Present))?$")

H2 = {"education": "education", "publication": "publications", "publications": "publications",
      "professional experience": None, "intellectual property": "intellectualProperty",
      "training": "training", "membership": "membership", "award": "awards", "awards": "awards",
      "skills": "skills"}
H3 = {"research and consultation": "research", "community service": "communityService", "teaching": "teaching"}

HEADER = ("/* File ini dikelola lewat admin.html dan diperbarui otomatis dari PDF CV\n"
          "   (scripts/cv_pdf_to_data.py). Bisa juga diedit manual, asal formatnya tetap\n"
          "   objek JavaScript yang valid (teks pakai tanda kutip dua, seperti JSON). */\n\n")


class CvPdfError(Exception):
    pass


# ---------------------------------------------------------------- pemilihan PDF
def newest_pdf():
    pdfs = [p for p in CV_DIR.glob("*.pdf")] if CV_DIR.exists() else []
    if not pdfs:
        raise CvPdfError("Tidak ada PDF di folder cv/.")

    def commit_time(p):
        try:
            out = subprocess.run(["git", "log", "-1", "--format=%ct", "--", str(p)], cwd=ROOT,
                                 capture_output=True, text=True, check=True).stdout.strip()
            return int(out) if out else 0
        except Exception:
            return 0

    def name_date(p):
        m = re.search(r"(20\d{6})", p.name)
        return m.group(1) if m else ""

    return max(pdfs, key=lambda p: (commit_time(p), name_date(p), p.stat().st_mtime))


# ---------------------------------------------------------------- baca PDF jadi baris
def read_lines(pdf_path):
    lines = []
    with pdfplumber.open(pdf_path) as pdf:
        for pi, page in enumerate(pdf.pages):
            circles = [c["top"] for c in page.curves if c["x1"] - c["x0"] < 6 and c["x0"] < 90]
            words = sorted(page.extract_words(extra_attrs=["fontname", "size"]), key=lambda w: (w["top"], w["x0"]))
            groups = []
            for w in words:
                if groups and abs(w["top"] - groups[-1][0]) <= 3.5:
                    groups[-1][1].append(w)
                else:
                    groups.append([w["top"], [w]])
            for top, ws in groups:
                ws.sort(key=lambda w: w["x0"])
                bullet = any(w["text"] == "●" for w in ws)
                ws = [w for w in ws if w["text"] != "●"]
                if not ws:
                    continue
                main = max(ws, key=lambda w: len(w["text"]))
                lines.append({
                    "page": pi, "top": top, "words": ws, "bullet": bullet,
                    "sub": any(abs(c - top) < 6 for c in circles),
                    "size": round(main["size"], 1),
                    "bold": "Bold" in ws[0]["fontname"],
                    "x0": ws[0]["x0"],
                    "text": " ".join(w["text"] for w in ws),
                })
    return lines


def join(parts):
    """Gabungkan baris; baris yang putus di tanda hubung disambung tanpa spasi."""
    out = ""
    for p in parts:
        p = p.strip()
        if not p:
            continue
        if out.endswith("-") and p[:1].isalnum() and (p[:1].islower() or p[:1].isdigit()):
            out += p
        else:
            out = (out + " " + p) if out else p
    return re.sub(r"\s+,", ",", out).strip()


def split_trailing_year(line):
    """Pisahkan kata tahun (tebal, rata kanan) di ujung baris item."""
    ws = list(line["words"])
    yrs = []
    while ws and "Bold" in ws[-1]["fontname"] and ws[-1]["x0"] > 380 and YEAR_RE.match(ws[-1]["text"]):
        yrs.insert(0, ws.pop()["text"])
    return " ".join(w["text"] for w in ws), " ".join(yrs)


# ---------------------------------------------------------------- parse bagian CV
def parse(pdf_path):
    lines = read_lines(pdf_path)
    full_text = "\n".join(l["text"] for l in lines)
    if PHONE_RE.search(full_text):
        raise CvPdfError("PDF ini masih memuat nomor telepon. Unggah versi web (out/cv-web.pdf dari "
                         "build_cv.py) dan hapus PDF ini dari repo.")

    out = {k: [] for k in ["education", "publications", "research", "communityService", "teaching",
                           "intellectualProperty", "training", "membership", "awards", "skills"]}
    orcid = re.search(r"ORCID:\s*(\d{4}-\d{4}-\d{4}-\d{3}[\dX])", full_text)
    stamp = re.search(r"Last updated\s+(.+)", full_text)

    section = None
    cols = None          # posisi kolom Journal dan Year di tabel publikasi
    pub_mode = None      # "title" atau "cite"
    for l in lines:
        t = l["text"].strip()
        low = t.lower()
        if re.fullmatch(r"\d{1,2}", t) and l["size"] < 9.5:
            continue  # nomor halaman
        if t.startswith("Last updated"):
            continue
        if l["bold"] and t == "Title Journal Year":
            ws = {w["text"]: w for w in l["words"]}
            cols = (ws["Journal"]["x0"] - 3, ws["Year"]["x1"] - 4)  # awal kolom Journal, tepi kanan kolom Year
            continue
        if l["bold"] and l["size"] >= 12 and l["size"] < 15 and low in H2:
            section = H2[low]
            pub_mode = None
            continue
        if l["bold"] and low in H3:
            section = H3[low]
            continue
        if section is None:
            continue

        if section == "education":
            if l["bold"]:
                ws = l["words"]
                gaps = [(ws[i + 1]["x0"] - ws[i]["x1"], i) for i in range(len(ws) - 1)]
                cut = max(gaps)[1] + 1 if gaps else len(ws)
                out["education"].append({"degree": " ".join(w["text"] for w in ws[:cut]),
                                         "date": " ".join(w["text"] for w in ws[cut:]), "place": []})
            elif out["education"]:
                out["education"][-1]["place"].append(t)

        elif section == "publications":
            if cols is None:
                raise CvPdfError("Kepala tabel publikasi (Title Journal Year) tidak ditemukan.")
            if l["size"] >= 10.5:
                if pub_mode != "title":
                    out["publications"].append({"title": [], "journal": [], "year": [], "cite": []})
                pub_mode = "title"
                cur = out["publications"][-1]
                is_year = lambda w: w["x1"] >= cols[1] and re.fullmatch(r"(19|20)\d{2}", w["text"])
                cur["title"].append(" ".join(w["text"] for w in l["words"] if w["x0"] < cols[0]))
                cur["journal"].append(" ".join(w["text"] for w in l["words"] if w["x0"] >= cols[0] and not is_year(w)))
                cur["year"].append(" ".join(w["text"] for w in l["words"] if w["x0"] >= cols[0] and is_year(w)))
            elif out["publications"]:
                pub_mode = "cite"
                out["publications"][-1]["cite"].append(t)

        else:
            items = out[section]
            if l["bullet"]:
                text, year = split_trailing_year(l)
                items.append({"text": [text], "years": year, "sub": []})
            elif not items:
                continue
            elif l["size"] < 11 and (l["sub"] or items[-1]["sub"]):
                if l["sub"] or not items[-1]["sub"]:
                    items[-1]["sub"].append([t])
                else:
                    items[-1]["sub"][-1].append(t)
            else:
                text, year = split_trailing_year(l)
                items[-1]["text"].append(text)
                if year and not items[-1]["years"]:
                    items[-1]["years"] = year

    return out, (orcid.group(1) if orcid else ""), (stamp.group(1).strip() if stamp else "")


# ---------------------------------------------------------------- petakan ke skema website
def cap(s):
    return s[:1].upper() + s[1:] if s else s


def trailing_paren(text):
    m = re.search(r"\s*\(([^()]*)\)\s*$", text)
    return (text[:m.start()].rstrip(), m.group(1).strip()) if m else (text, "")


def parse_citation(cite):
    m = re.match(r"^(?P<authors>.*?)\.\s(?P<rest>.*)$", cite)
    if not m:
        return {}
    authors, rest = m.group("authors"), m.group("rest")
    doi = ""
    dm = re.search(r"\s*doi:\s*(\S+?)\.?$", rest)
    if dm:
        doi, rest = dm.group(1), rest[:dm.start()]
    rest = rest.rstrip(" .")
    sm = re.match(r"^(?P<abbr>.+?)\.\s(?P<year>\d{4})(?:;(?P<vol>[^(:]+)(?:\((?P<iss>[^)]*)\))?(?::(?P<pages>.+))?)?$", rest)
    res = {"authors": authors.strip(), "doi": doi}
    if sm:
        res.update(journalAbbr=sm.group("abbr"), year=sm.group("year"), volume=(sm.group("vol") or "").strip(),
                   issue=sm.group("iss") or "", pages=(sm.group("pages") or "").strip())
    return res


def to_site(raw):
    site = {}

    site["education"] = []
    for e in raw["education"]:
        place = join(e["place"])
        parts = [p.strip() for p in place.split(",")]
        inst, loc = (", ".join(parts[:-2]), ", ".join(parts[-2:])) if len(parts) > 2 else (place, "")
        site["education"].append({"degree": e["degree"], "institution": inst, "location": loc, "period": e["date"]})

    site["publications"] = []
    for p in raw["publications"]:
        c = parse_citation(join(p["cite"]))
        site["publications"].append({
            "title": join(p["title"]), "authors": c.get("authors", ""), "journal": join(p["journal"]),
            "journalAbbr": c.get("journalAbbr", ""), "year": join(p["year"]) or c.get("year", ""),
            "volume": c.get("volume", ""), "issue": c.get("issue", ""), "pages": c.get("pages", ""),
            "doi": c.get("doi", ""), "link": ""})

    site["experience"] = []
    for it in raw["research"]:
        text = join(it["text"])
        body, funder = text, ""
        m = re.search(r"\s*\(Funded by\s+([^()]*)\)\s*$", text)
        if m:
            body, funder = text[:m.start()].rstrip(), m.group(1).strip()
        sm = re.search(r"\s(at|for|of|on)\s", body)
        role, project = (body[:sm.start()], body[sm.end():]) if sm else (body, "")
        site["experience"].append({"role": role, "project": project, "funder": funder,
                                   "period": it["years"], "text": text})

    site["communityService"] = [{"title": join(i["text"]), "period": i["years"]} for i in raw["communityService"]]
    site["intellectualProperty"] = [{"title": join(i["text"]), "period": i["years"]} for i in raw["intellectualProperty"]]

    site["teaching"] = []
    for it in raw["teaching"]:
        text = join(it["text"])
        body, inst = trailing_paren(text)
        sm = re.search(r"\s(on|for|of|at)\s", body)
        role, desc = (body[:sm.start()], body[sm.end():]) if sm else (body, "")
        site["teaching"].append({"role": role, "description": cap(desc), "institution": inst,
                                 "period": it["years"], "text": text,
                                 "details": [join(s) for s in it["sub"]]})

    site["training"] = []
    for it in raw["training"]:
        title, inst = trailing_paren(join(it["text"]))
        site["training"].append({"title": title, "institution": inst, "period": it["years"]})

    site["membership"] = [{"name": join(i["text"]), "period": i["years"]} for i in raw["membership"]]
    site["awards"] = [{"title": join(i["text"]), "period": i["years"]} for i in raw["awards"]]

    skills = {}
    for it in raw["skills"]:
        text = join(it["text"])
        if ":" not in text:
            continue
        label, val = text.split(":", 1)
        skills[label.strip().lower()] = val.strip().rstrip(".")
    site["skills"] = {
        "technical": [cap(re.sub(r"^and\s+", "", s.strip())) for s in re.split(r",\s*", skills.get("technical", "")) if s.strip()],
        "software": [s.strip() for s in re.split(r",\s*(?![^()]*\))", skills.get("software", "")) if s.strip()],
        "languages": [{"name": m.group(1).strip(), "level": cap(m.group(2).strip())}
                      for m in re.finditer(r"([^,(]+)\(([^)]+)\)", skills.get("languages", ""))],
    }
    return site


# ---------------------------------------------------------------- baca / tulis data.js
def js_object_to_json(src):
    """Ubah literal objek JavaScript (kunci tanpa kutip, komentar, koma akhir) jadi JSON."""
    out, i, n = [], 0, len(src)
    while i < n:
        ch = src[i]
        if ch == '"':
            j = i + 1
            while j < n and src[j] != '"':
                j += 2 if src[j] == "\\" else 1
            out.append(src[i:j + 1]); i = j + 1
        elif src.startswith("//", i):
            i = src.find("\n", i); i = n if i == -1 else i
        elif src.startswith("/*", i):
            i = src.find("*/", i) + 2
        else:
            m = re.match(r"[A-Za-z_$][\w$]*(?=\s*:)", src[i:])
            if m and (not out or out[-1].rstrip()[-1:] in "{,"):
                out.append('"' + m.group(0) + '"'); i += m.end()
            else:
                out.append(ch); i += 1
    return re.sub(r",(\s*[}\]])", r"\1", "".join(out))


def load_data_js():
    s = DATA_JS.read_text(encoding="utf-8")
    start = s.index("{", s.index("CV_DATA"))
    end = s.rindex("}") + 1
    body = s[start:end]
    try:
        return json.loads(body)
    except json.JSONDecodeError:
        return json.loads(js_object_to_json(body))


def write_data_js(data):
    DATA_JS.write_text(HEADER + "const CV_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
                       encoding="utf-8")


# ---------------------------------------------------------------- utama
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    pdf = pathlib.Path(a.pdf).resolve() if a.pdf else newest_pdf()
    raw, orcid, stamp = parse(pdf)
    site = to_site(raw)

    if not site["publications"] or not site["experience"] or not site["education"]:
        raise CvPdfError("Ekstraksi tidak lengkap (publikasi, riset, atau pendidikan kosong). data.js tidak diubah.")
    missing_doi = [p["title"][:60] for p in site["publications"] if not p["doi"]]

    data = load_data_js()
    for k, v in site.items():
        if k == "skills":
            data.setdefault("skills", {}).update(v)
        else:
            data[k] = v
    prof = data.setdefault("profile", {})
    prof.pop("phone", None)
    if orcid:
        prof.setdefault("social", {})["orcid"] = "https://orcid.org/" + orcid
    try:
        prof["cvFile"] = pdf.relative_to(ROOT).as_posix()
    except ValueError:
        pass
    data["meta"] = {"cvSource": pdf.name, "cvUpdated": stamp}

    summary = [f"PDF: {pdf.name} (CV diperbarui {stamp or 'tanggal tidak terbaca'})"] + \
              [f"- {k}: {len(v) if isinstance(v, list) else sum(len(x) for x in v.values())} entri" for k, v in site.items()]
    if missing_doi:
        summary.append("PERINGATAN publikasi tanpa DOI: " + "; ".join(missing_doi))
    print("\n".join(summary))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
            f.write("### Pembaruan data dari CV\n\n" + "\n".join(summary) + "\n")

    if a.dry_run:
        print(json.dumps(site, ensure_ascii=False, indent=1)[:4000])
        return
    write_data_js(data)
    print("data.js diperbarui.")


if __name__ == "__main__":
    try:
        main()
    except CvPdfError as err:
        msg = f"GAGAL: {err}"
        print(msg, file=sys.stderr)
        if os.environ.get("GITHUB_STEP_SUMMARY"):
            with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as f:
                f.write(f"### Pembaruan data dari CV gagal\n\n{msg}\n")
        sys.exit(1)
