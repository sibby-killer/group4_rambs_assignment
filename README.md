# Group M — Digital Group Portfolio (Web Technology 1 · CAT 2)

Pure-HTML5 digital portfolio for **Group M (8 members)**, **Masinde Muliro University of Science and Technology**.  
Built directly from `docs/Web Design Assignment.docx` (*"My Digital Portfolio"* — headings, lists, tables, forms, frame, images and links) with **no CSS, no JavaScript, and no external dependencies**.

## Live Website

**[https://sibby-killer.github.io/group4_rambs_assignment/](https://sibby-killer.github.io/group4_rambs_assignment/)**

`index.html` sits at the **repository root**, so once changes are merged into `main`, GitHub Pages (`Deploy from a branch` → `main` / `/ (root)`) opens the portfolio directly at the link above.  
To show the link on the GitHub repo front page as well: click **About ⚙️** (top-right of the repo) → paste the live URL into **Website** → **Save changes**.

## Repository Layout

```text
group4_rambs_assignment/
├── index.html                  # Homepage: welcome, auto-updating 8-photo wall, facts (<dl>), directory table, activities
├── about.html                  # About Group M: mission, goals (<ol>), nested values, 8 member profiles (<article id="member1..8">)
├── contact.html                # Contacts (<address>), shared interests, <iframe> timetable, POST contact form & GET feedback form
├── timetable.html              # Weekly study timetable displayed inside contact.html via <iframe>
├── images/
│   ├── member1.jpg … member5.jpg
│   ├── member6.jpg             # Humphrey Amuko (real photo)
│   ├── member7.jpg
│   └── member8.jpg             # Alfred Nyongesa (real photo)
├── .nojekyll                   # Serve static files as-is on GitHub Pages
├── README.md                   # This file
└── docs/                       # All guides, Word copies & the assignment brief
    ├── PROJECT_PRESENTATION.md         # Single project-only explanation for members & class
    ├── PROJECT_PRESENTATION.docx       # Word copy of the presentation doc
    ├── GROUP_GUIDE.md                  # Teammate editing guide + full HTML tag walkthrough + Q&A
    ├── Group_M_Member_Guide.docx       # Word copy of GROUP_GUIDE.md
    └── Web Design Assignment.docx      # Original CAT 2 assignment brief
```

## Viewing Locally

Double-click **`index.html`** at the repo root (or run `python3 -m http.server 8000` in the root and open `http://localhost:8000`). Keep all four `.html` files together with `images/`.

## One-Edit Member Updates

1. **Photo:** Overwrite **only** `images/memberX.jpg` (`X` = your member number `1`–`8`, lowercase `.jpg`). Both the **homepage group photo wall** and your **About profile** load that same file, so your picture updates everywhere automatically — no separate group banner and no `<img src>` edits.
2. **Details:** In VS Code, press **`Ctrl + Shift + H`** with *files to include* = **`*.html`** to replace `[Member X Full Name]`, your reg number and email. Personalise your `<!-- MEMBER X START -->` block in `about.html` (programme, bio, skills). Keep `id="memberX"` unchanged so homepage tiles and *View Profile* links still jump to you.

Full step-by-step instructions and Git commands: [`docs/GROUP_GUIDE.md`](docs/GROUP_GUIDE.md).  
Class presentation script & feature explanation: [`docs/PROJECT_PRESENTATION.md`](docs/PROJECT_PRESENTATION.md).

## Before Final Submission

- Replace remaining placeholders: Members **1–5 & 7** details, `[Lecturer Name]`, `[Degree Programme]`, group email and phone.
- Confirm **Member 8 (Alfred)**'s registration prefix (`BIT/B/01-60173/2026` on Home vs `SIT/B/01-60173/2026` on About) so both pages match.
- Click through the menu, all 8 photo tiles / *View Profile* links, the embedded timetable `<iframe>`, and test form validation.
- **Live submission:** share `https://sibby-killer.github.io/group4_rambs_assignment/`.
- **Offline `.zip` upload:** select **only** `index.html`, `about.html`, `contact.html`, `timetable.html` **and `images/`** → *Send to → Compressed (zipped) folder*. Do **not** include `README.md`, `.nojekyll` or `docs/`.
