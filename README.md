# Group M — Digital Portfolio (Web Technology 1 · CAT 2)

A complete **pure HTML** group portfolio website for **8 members** — no CSS, no JavaScript, no installation and no internet needed to view it.

## 🌐 Live Website (GitHub Pages)

**Live link:** **[https://sibby-killer.github.io/group4_rambs_assignment/Group_M_Portfolio/](https://sibby-killer.github.io/group4_rambs_assignment/Group_M_Portfolio/)**

All website files are already on `main` inside `Group_M_Portfolio/`, and every internal link/image uses relative paths, so **no build step or workflow file is needed**.

### Turn on hosting (one-time, ~30 seconds — repo owner)
> GitHub blocks automation tokens without Pages administration access from flipping this switch (`403 Resource not accessible by integration`), so do this once while signed in to GitHub:

1. Open **[Settings → Pages](https://github.com/sibby-killer/group4_rambs_assignment/settings/pages)**.
2. Under **Build and deployment → Source**, select **Deploy from a branch**.
3. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1 minute, then open **https://sibby-killer.github.io/group4_rambs_assignment/Group_M_Portfolio/** (check **[Actions](https://github.com/sibby-killer/group4_rambs_assignment/actions)** for the `pages build and deployment` run).

After that, every push or merged PR to `main` updates the live site automatically.

### Show the live link in the repo's "About" box (one-time)
On the [repository page](https://github.com/sibby-killer/group4_rambs_assignment), click the **⚙️ next to About** (top-right), paste the URL below into **Website**, and click **Save changes**:
```text
https://sibby-killer.github.io/group4_rambs_assignment/Group_M_Portfolio/
```

## Repository Layout

```text
group4_rambs_assignment/
├── Group_M_Portfolio/          # ✅ SUBMIT ONLY THIS FOLDER
│   ├── index.html              # Homepage: welcome, group photo, group facts, member directory table
│   ├── about.html              # About Group M: mission, goals, values & all 8 member profiles
│   ├── contact.html            # Contacts, shared interests, <iframe> timetable & forms
│   ├── timetable.html          # Weekly study timetable (shown inside contact.html)
│   └── images/                 # group.jpg + member1.jpg … Alfred.jpg
├── README.md                   # This file — live link & quick overview (outside the submission folder)
├── GROUP_GUIDE.md              # Teammate guide: editing steps + every HTML tag explained
├── Group_M_Member_Guide.docx   # Word copy of the guide (share on WhatsApp / print)
└── Web Design Assignment.docx  # Original CAT 2 assignment brief
```

## How to Open
Open **`Group_M_Portfolio/`** and double-click **`index.html`** in any browser.

## Before Submitting — Edit Details & Drop Photos

1. **Names:** Replace `[Member 1 Full Name]` … `[Member 8 Full Name]`.
2. **Registration numbers:** Replace `REG/2026/001` … `REG/2026/008`.
3. **Group details:** Replace `Masinde Muliro University of Sciance and Technology`, `[Lecturer Name]`, `[Degree Programme]`, `groupm@example.com`, `+254 700 000 000`, and `member1@example.com` … `member8@example.com`.
4. **Photos:** Drop real photos into **`Group_M_Portfolio/images/`** and overwrite the placeholders using these **exact lowercase `.jpg` names** (no HTML edits needed):
   - Group photo → `group.jpg`
   - Members 1–8 → `member1.jpg`, `member2.jpg`, `member3.jpg`, `member4.jpg`, `member5.jpg`, `member6.jpg`, `member7.jpg`, `Alfred.jpg`

> Full instructions and tag-by-tag explanations are in **[`GROUP_GUIDE.md`](GROUP_GUIDE.md)** (and **`Group_M_Member_Guide.docx`**). Keep those guide files outside — submit **only `Group_M_Portfolio/`**.
