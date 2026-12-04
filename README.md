# Group M — Digital Group Portfolio (Web Technology 1 · CAT 2)

> **Project:** *"My Digital Portfolio"* — Group Digital Portfolio  
> **Course:** Web Technology 1 (CAT 2)  
> **Group:** Group M — **8 Members**  
> **Core technology:** Semantic **HTML5** (with an external CSS stylesheet for layout and minimal JavaScript for form feedback)

This repository contains a complete, working **4-page group portfolio website** that satisfies every requirement in `Web Design Assignment.docx`, plus a full member guide explaining how the code works, who owns each section, how to personalise it, and how to present it.

---

## 1. Documentation (Read These First)

| Document | Purpose | Who should read it |
| :--- | :--- | :--- |
| **[`GROUP_GUIDE.md`](GROUP_GUIDE.md)** | Complete beginner-friendly guide: how the project works, how to edit names/photos, every HTML tag explained, member-by-member code ownership, viva Q&A, presentation script, and Git workflow. | **All 8 members** |
| **[`Group_M_Member_Guide.docx`](Group_M_Member_Guide.docx)** | Word version of the guide — easy to share on WhatsApp or print for rehearsal. | **All 8 members** |
| [`Web Design Assignment.docx`](Web%20Design%20Assignment.docx) | Original CAT 2 assignment brief from the lecturer. | Group Leader |

---

## 2. How to Run the Website

No installation, database, or internet connection is required for the pages, images, tables, or frame to work.

### Option A — Double-click (simplest)
1. Open the project folder on your computer.
2. Double-click **`index.html`**. It opens in your default browser (Chrome, Edge, Firefox, Safari).
3. Use the top menu (**Home · About Us · Contact & Interests**) to move between pages.

### Option B — VS Code + Live Server (recommended while editing)
1. Open the folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.
4. Every time you save a file, the browser refreshes automatically.

### Option C — Local server from a terminal
```bash
# Using Python 3 (run inside this folder)
python3 -m http.server 8000
# Then open http://localhost:8000 in your browser
```

---

## 3. Before Submitting — Personalise These 5 Things

Everything currently uses clearly marked placeholders so you can fill in your real group details:

1. **Member names:** search for `[Member 1 Full Name]` … `[Member 8 Full Name]` (`Ctrl + Shift + F` in VS Code).
2. **Registration numbers:** replace `REG/2026/001` … `REG/2026/008` with your real registration numbers.
3. **Bios & skills:** on `about.html`, search for `MEMBER 1 START` … `MEMBER 8 START` and edit each bio and 3 skills.
4. **Group details:** replace `[Lecturer Name]`, `[Submission Date]`, `[University / Campus Name]`, `groupm.webtech@example.com`, `+254 700 000 000`, and `member1@groupm.example.com` … `member8@groupm.example.com`.
5. **Photos (optional):** add real square photos to `images/` (e.g. `images/member-1.jpg`) and update `src="images/member-1.svg"` → `src="images/member-1.jpg"` in `index.html` and `about.html`.

> Step-by-step screenshots-style instructions and copy-paste examples are in **Section 3 of [`GROUP_GUIDE.md`](GROUP_GUIDE.md)**.

---

## 4. Folder & File Structure

```text
group4_rambs_assignment/
├── index.html                    # Page 1: Homepage (hero, project overview, 8 member cards, directory table)
├── about.html                    # Page 2: About Group M (mission/vision, nested lists, work plan, 8 full profiles, checklist)
├── contact.html                  # Page 3: Contact & Interests (POST contact form, GET poll, iframe, external links)
├── schedule.html                 # Page 4: Weekly schedule page embedded inside contact.html via <iframe>
├── css/
│   └── styles.css                # External stylesheet: colours, cards, tables, forms, mobile & print layout
├── js/
│   └── main.js                   # Progressive enhancement: mobile menu, footer year, form summary & GET poll note
├── images/
│   ├── logo.svg                  # Group M logo (clickable image link in the header)
│   ├── group-banner.svg          # Hero illustration on the homepage
│   ├── html-structure.svg        # Diagram of HTML document/semantic structure on About page
│   └── member-1.svg … member-8.svg  # 8 distinct placeholder avatars (replace with real photos if desired)
├── .htmlvalidate.json            # HTML validation configuration (0 errors across all 4 pages)
├── README.md                     # This file — project overview and quick start
├── GROUP_GUIDE.md                # Full member guide (how everything works + viva prep)
├── Group_M_Member_Guide.docx     # Printable/shareable Word copy of the member guide
└── Web Design Assignment.docx    # Original assignment brief
```

---

## 5. Group M Roster & Code Ownership

| # | Member Name (edit) | Reg. No. (edit) | Role | Main Code Responsibility |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `[Member 1 Full Name]` | `REG/2026/001` | Group Leader & Coordinator | Repo setup, role allocation, integration, `README.md` & final submission |
| 2 | `[Member 2 Full Name]` | `REG/2026/002` | Homepage Developer | `index.html` — hero, overview lists, 8 member cards |
| 3 | `[Member 3 Full Name]` | `REG/2026/003` | About Page Developer | `about.html` — mission/vision, nested lists, 8 member `<article>` profiles |
| 4 | `[Member 4 Full Name]` | `REG/2026/004` | Tables & Data Lead | All `<table>` elements (`index.html`, `about.html`, `schedule.html`) |
| 5 | `[Member 5 Full Name]` | `REG/2026/005` | Forms & Contact Developer | `contact.html` — contact form (`post`) & topic poll (`get`) |
| 6 | `[Member 6 Full Name]` | `REG/2026/006` | Media & Links Specialist | `images/` folder, `alt` text, internal/anchor/`mailto:`/`tel:`/external links |
| 7 | `[Member 7 Full Name]` | `REG/2026/007` | Frames & Embedded Content Lead | `<iframe>` on `contact.html` + embedded `schedule.html` |
| 8 | `[Member 8 Full Name]` | `REG/2026/008` | CSS, QA & Presentation Lead | `css/styles.css`, responsive testing, HTML validation & demo flow |

---

## 6. Assignment Requirements Checklist

| CAT 2 Requirement | Status | Where It Is Demonstrated |
| :--- | :-: | :--- |
| `index.html` (Homepage) | Done | `index.html` |
| `about.html` (About) | Done | `about.html` (adapted from "About Me" to "About Group M" + individual member profiles) |
| `contact.html` (Contact/Interests) | Done | `contact.html` |
| At least 3 HTML pages | Done (4 pages) | `index.html`, `about.html`, `contact.html`, `schedule.html` |
| Headings | Done | `<h1>`–`<h6>` used in logical order across all pages |
| Lists | Done | `<ul>`, `<ol>`, nested `<ul>`, and `<dl>/<dt>/<dd>` |
| Table | Done | 4 tables using `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `scope`, `colspan` |
| Forms | Done | Contact form (`method="post"`, 3 fieldsets, 16 inputs, select/optgroup, textarea) + poll (`method="get"`) |
| Frame | Done | `<iframe src="schedule.html" …>` on `contact.html` (works offline) |
| Images | Done | 21 `<img>` elements, local SVG assets, `alt`, `width`, `height`, `<figure>`, `<figcaption>` |
| Links | Done | Internal pages, same-page & cross-page anchors, image link, `mailto:`, `tel:`, `download`, external `target="_blank"` |

A clickable version of this checklist is built into the website itself at **`about.html#requirements-checklist`**.

---

## 7. Quality Checks Already Run

- **HTML validation:** all 4 pages pass `html-validate` (`html-validate:recommended`) with **0 errors**.
- **Link & asset check:** all **148** internal file paths, `src` attributes, and `#anchor` targets resolve successfully.
- **Runtime tests:** mobile menu toggle, contact form summary + `mailto:` generation + reset, and GET poll query-string message all verified with automated DOM tests.

To re-check HTML after your edits (requires [Node.js](https://nodejs.org/)):
```bash
npx html-validate index.html about.html contact.html schedule.html
```
