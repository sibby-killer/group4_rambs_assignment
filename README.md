# Winners — Digital Portfolio (Web Technology 1 · CAT 2)

A complete **HTML5 group portfolio website for 8 members**, styled with **inline CSS** (`style="…"` attributes plus a small in-page `<style>` block for `@media` rules) and **responsive on phones, tablets and desktops** — no external CSS files, no JavaScript, no installation and no internet needed to view it.

## 🌐 Live Website (Vercel)

The website lives in **`Group_M_Portfolio/`** and is deployed on **Vercel** with **Root Directory = `Group_M_Portfolio`** (Vercel **Project Settings → General → Root Directory**).

All links and images use relative paths, so no build step is needed. Keep this folder layout unchanged — every push or merged PR to `main` redeploys your existing Vercel site URL automatically.

## Repository Layout

```text
group4_rambs_assignment/
├── Group_M_Portfolio/          # ✅ SUBMIT ONLY THIS FOLDER
│   ├── index.html              # Homepage: welcome, group photo, group facts, member directory table
│   ├── about.html              # About Winners: mission, goals, values & all 8 member profiles
│   ├── contact.html            # Contacts, shared interests, <iframe> timetable & forms
│   ├── timetable.html          # Weekly study timetable (shown inside contact.html)
│   ├── README.md               # Brief submission overview + all 8 members' names & reg numbers
│   └── images/                 # group.jpg + member1.jpg … Alfred.jpg
├── README.md                   # This file — hosting & quick overview (outside the submission folder)
├── PROJECT_PRESENTATION.md     # Single project-only explanation for members & class
├── PROJECT_PRESENTATION.docx   # Word copy of the project presentation doc
├── GROUP_GUIDE.md              # Teammate guide: editing steps + every HTML tag explained
├── Group_M_Member_Guide.docx   # Word copy of the guide (share on WhatsApp / print)
└── Web Design Assignment.docx  # Original CAT 2 assignment brief
```

## How to Open
Open **`Group_M_Portfolio/`** and double-click **`index.html`** in any browser.

## Before Submitting — Edit Details & Drop Photos

1. **Names & registration numbers:** All **8** filled — **#1 Joy Akoli**, **#2 Brenda Amondi**, **#3 Rose Nyabuto**, **#4 Samuel Ogachi**, **#5 Albert Wekesa**, **#6 Humphrey Amuko**, **#7 Beldine Akoth**, **#8 Alfred Nyongesa**. All 8 registration numbers are now confirmed — Rose `SIT/B/01-60099/2026`, Beldine `SIT/B/01-60100/2026`, Alfred `SIT/B/01-60173/2026` — and the degree programme is set to **Bachelor in Information Technology (SIT)** for everyone. Still update personal emails (`member1`–`member4`, `member7@example.com`) & bios.
2. **Group details:** Group name is now **Winners**, university (`Masinde Muliro University of Science and Technology`) and location (`Kakamega, Kenya`) are set, and group email is **`winners@gmail.com`** (test email) across the address, form `action` and dropdown. Still update `member1@example.com` … `member4@example.com` / `member7@example.com`; confirm phone **`+254 710 101 010`** (`tel:+254710101010`, normalized from an extra digit in `9082c5a`) and lecturer spacing (`Dr.Rambim` on Home).
3. **Photos:** Drop real photos into **`Group_M_Portfolio/images/`** and overwrite the placeholders using these **exact lowercase `.jpg` names** (no HTML edits needed):
   - Group photo → `group.jpg` *(currently an anime group stand-in — overwrite with your real group photo anytime)*
   - Members 1–8 → `member1.jpg`, `member2.jpg`, `member3.jpg`, `member4.jpg` *(anime stand-ins for Joy, Brenda, Rose & Samuel)*, `albert.jpg` *(Albert's real photo)*, `Spydah.jpg` *(Humphrey's real photo)*, `member7.jpg` *(anime stand-in for Beldine — Ochaco Uraraka)*, `Alfred.jpg` *(Alfred's real photo)*

> Full instructions and tag-by-tag explanations: **[`GROUP_GUIDE.md`](GROUP_GUIDE.md)** / **`Group_M_Member_Guide.docx`**.  
> Project-only explanation for your members and the class: **[`PROJECT_PRESENTATION.md`](PROJECT_PRESENTATION.md)** / **`PROJECT_PRESENTATION.docx`**.  
> Keep all root docs outside — submit **only `Group_M_Portfolio/`** (which now includes its own brief [`Group_M_Portfolio/README.md`](Group_M_Portfolio/README.md) with the 8 names and registration numbers). Folder name stays `Group_M_Portfolio/` so Vercel's configured Root Directory keeps working.
