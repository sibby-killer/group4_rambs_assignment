# Group M — Digital Group Portfolio (Web Technology 1 · CAT 2)

Pure-HTML5 digital portfolio for **Group M (8 members)**, **Masinde Muliro University of Science and Technology**.  
Built directly from `Web Design Assignment.docx` (*"My Digital Portfolio"* — headings, lists, tables, forms, frame, images and links) with **no CSS, no JavaScript, and no external dependencies**.

## Live Website (Vercel)

The website lives in **`Group_M_Portfolio/`** and is deployed on **Vercel** with **Root Directory = `Group_M_Portfolio`** (Vercel **Project Settings → General → Root Directory**).  
Keep this folder layout unchanged — merging updates into `main` redeploys your existing Vercel site URL automatically.

## Repository Layout

```text
group4_rambs_assignment/
├── Group_M_Portfolio/          # Complete pure-HTML website (Vercel root; submit only this folder)
│   ├── index.html              # Homepage: welcome, auto-updating 8-photo wall, facts (<dl>), directory table, activities
│   ├── about.html              # About Group M: mission, goals (<ol>), nested values, 8 member profiles (<article id="member1..8">)
│   ├── contact.html            # Contacts (<address>), shared interests, <iframe> timetable, POST contact form & GET feedback form
│   ├── timetable.html          # Weekly study timetable displayed inside contact.html via <iframe>
│   └── images/
│       ├── member1.jpg … member5.jpg
│       ├── member6.jpg         # Humphrey Amuko (real photo)
│       ├── member7.jpg
│       └── member8.jpg         # Alfred Nyongesa (real photo)
├── README.md                   # This file
├── PROJECT_PRESENTATION.md     # Single project-only explanation for members & class
├── PROJECT_PRESENTATION.docx   # Word copy of the project presentation doc
├── GROUP_GUIDE.md              # Teammate editing guide + full HTML tag walkthrough + Q&A
├── Group_M_Member_Guide.docx   # Word copy of GROUP_GUIDE.md
└── Web Design Assignment.docx  # Original CAT 2 assignment brief
```

## Viewing Locally

Open `Group_M_Portfolio/` and double-click **`index.html`** (or run `python3 -m http.server 8000` inside `Group_M_Portfolio/` and open `http://localhost:8000`). Keep all four `.html` files together with `images/` inside `Group_M_Portfolio/`.

## One-Edit Member Updates

1. **Photo:** Overwrite **only** `Group_M_Portfolio/images/memberX.jpg` (`X` = your member number `1`–`8`, lowercase `.jpg`). Both the **homepage group photo wall** and your **About profile** load that same file, so your picture updates everywhere automatically — no separate group banner and no `<img src>` edits.
2. **Details:** Open `Group_M_Portfolio/` in VS Code (or set *files to include* to **`Group_M_Portfolio/*.html`**), press **`Ctrl + Shift + H`**, and replace `[Member X Full Name]`, your reg number and email. Personalise your `<!-- MEMBER X START -->` block in `Group_M_Portfolio/about.html` (programme, bio, skills). Keep `id="memberX"` unchanged so homepage tiles and *View Profile* links still jump to you.

Full step-by-step instructions and Git commands: [`GROUP_GUIDE.md`](GROUP_GUIDE.md) / [`Group_M_Member_Guide.docx`](Group_M_Member_Guide.docx).  
Class presentation script & feature explanation: [`PROJECT_PRESENTATION.md`](PROJECT_PRESENTATION.md) / [`PROJECT_PRESENTATION.docx`](PROJECT_PRESENTATION.docx).

## Before Final Submission

- Replace remaining placeholders: Members **1–5 & 7** details, `[Lecturer Name]`, `[Degree Programme]`, group email and phone.
- Confirm **Member 8 (Alfred)**'s registration prefix (`BIT/B/01-60173/2026` on Home vs `SIT/B/01-60173/2026` on About) so both pages match.
- Click through the menu, all 8 photo tiles / *View Profile* links, the embedded timetable `<iframe>`, and test form validation.
- **Live submission:** share your **Vercel** deployment URL.
- **Offline `.zip` upload:** right-click **`Group_M_Portfolio/`** → *Send to → Compressed (zipped) folder*. Keep `README.md` and all root guides/brief outside the zip.
