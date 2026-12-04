# Group M — Complete Member Guide & Code Walkthrough

**Course:** Web Technology 1 · CAT 2 (*"My Digital Portfolio"*)  
**Project:** Group M Digital Group Portfolio (8 Members)  
**Purpose of this document:** Help every member understand how the project works, find **exactly where they appear in the code**, edit their own details safely, explain every HTML requirement to the lecturer, and present confidently as a team.

> **Tip:** A Word copy of this guide (`Group_M_Member_Guide.docx`) is also in this repository so you can forward it to your WhatsApp group or print it.

---

## Table of Contents

1. [Part 1 — The Big Picture: How This Project Works](#part-1--the-big-picture-how-this-project-works)
2. [Part 2 — Where All 8 Members Are Placed in the Code](#part-2--where-all-8-members-are-placed-in-the-code)
3. [Part 3 — How to Edit Names, Registration Numbers, Bios & Photos](#part-3--how-to-edit-names-registration-numbers-bios--photos)
4. [Part 4 — Every HTML Requirement Explained Using Our Code](#part-4--every-html-requirement-explained-using-our-code)
5. [Part 5 — Lecturer Viva / Q&A Bank (28 Questions & Model Answers)](#part-5--lecturer-viva--qa-bank-28-questions--model-answers)
6. [Part 6 — 8-Person Presentation Script (10–12 Minutes)](#part-6--8-person-presentation-script-1012-minutes)
7. [Part 7 — Working Together with Git & GitHub (+ Free Hosting)](#part-7--working-together-with-git--github--free-hosting)
8. [Part 8 — Troubleshooting Common Problems](#part-8--troubleshooting-common-problems)
9. [Part 9 — One-Page HTML Cheat Sheet](#part-9--one-page-html-cheat-sheet)

---

## Part 1 — The Big Picture: How This Project Works

### 1.1 HTML, CSS and JavaScript — Who Does What?

Think of a website like a **house**:

| Layer | Files in our repo | House analogy | Role in this project |
| :--- | :--- | :--- | :--- |
| **HTML** (HyperText Markup Language) | `index.html`, `about.html`, `contact.html`, `schedule.html` | Walls, rooms, doors | **The main CAT 2 requirement.** Defines the content and meaning: headings, paragraphs, lists, tables, forms, images, links and the frame. |
| **CSS** (Cascading Style Sheets) | `css/styles.css` | Paint, tiles, furniture | Controls appearance: colours, fonts, spacing, card grids, table striping, mobile layout. |
| **JavaScript** | `js/main.js` | Light switches & doorbell | Adds small conveniences: mobile menu button, automatic footer year, and showing a confirmation message when a form is submitted. |

**Important for the lecturer:** Even if you delete `styles.css` and `main.js`, **all four HTML pages still open, all links still work, all tables/lists/images still show, and the `<iframe>` still loads**. That proves our site is built on proper HTML structure first.

### 1.2 How the Pages Connect

```text
                        ┌──────────────────────────┐
                        │      index.html          │
                        │       (Homepage)         │
                        └─────┬──────────────┬─────┘
             top navigation   │              │ "View Full Profile" cards
        ┌─────────────────────┘              └───────────────────┐
        ▼                                                        ▼
┌──────────────────────────┐   top navigation   ┌──────────────────────────┐
│       about.html         │◄──────────────────►│       contact.html       │
│ (About Us & 8 Profiles)  │                    │  (Contact & Interests)   │
│  #member-1 … #member-8   │                    └────────────┬─────────────┘
└──────────────────────────┘                                 │ <iframe src="schedule.html">
                                                             ▼
                                                  ┌──────────────────────────┐
                                                  │      schedule.html       │
                                                  │ (Weekly timetable shown  │
                                                  │   INSIDE contact.html)   │
                                                  └──────────────────────────┘
```

Every main page shares the **same `<header>` (logo + navigation)** and **same `<footer>`**, so a visitor can always reach any page in one click.

### 1.3 File-by-File Map

| File / Folder | What it contains | Primary owner |
| :--- | :--- | :--- |
| `index.html` | Hero welcome section, project overview (`<ol>` + `<dl>`), 8 member cards, member directory table (Table 1), explore cards | Member 2 (table co-owned by Member 4) |
| `about.html` | Jump-to-member menu, mission & vision, nested core-values list, HTML structure diagram, work-plan table (Table 2), **8 full member profiles**, CAT 2 checklist table (Table 3) | Member 3 (tables co-owned by Member 4) |
| `contact.html` | Main contact form (`method="post"`), embedded `<iframe>`, external learning links, sidebar with group contact info, `<details>` member emails, shared interests, GET poll | Member 5 (frame by Member 7, links by Member 6) |
| `schedule.html` | Compact weekly timetable table + pre-submission ordered checklist; loaded inside the `<iframe>` on `contact.html` | Member 7 |
| `css/styles.css` | All visual styling, organised into 15 commented sections (variables, header, hero, cards, tables, forms, responsive `@media`, print) | Member 8 |
| `js/main.js` | 4 small commented blocks: `.js` class, mobile menu toggle, footer year, contact form summary + `mailto:`, GET poll reader | Member 5 / Member 8 |
| `images/` | Local SVG images: `logo.svg`, `group-banner.svg`, `html-structure.svg`, `member-1.svg` … `member-8.svg` | Member 6 |
| `README.md` | Short project overview, quick-start instructions, roster and checklist | Member 1 |
| `GROUP_GUIDE.md` / `.docx` | This full guide for learning, editing, viva prep and presenting | Member 1 & Member 8 |
| `.htmlvalidate.json` | Configuration for checking HTML validity (`npx html-validate …`) | Member 8 |
| `Web Design Assignment.docx` | Original lecturer's CAT 2 brief | Lecturer |

### 1.4 How to Open and Test the Site

1. **Easiest:** Double-click `index.html` in your file explorer.
2. **While coding (recommended):** Open the folder in **VS Code**, install **Live Server**, right-click `index.html` → **Open with Live Server**.
3. **From a terminal:** Run `python3 -m http.server 8000` inside the folder, then visit `http://localhost:8000`.

---

## Part 2 — Where All 8 Members Are Placed in the Code

### 2.1 Every Member Appears in FIVE Places

Nobody is left out. Member **X** (where X = 1 to 8) appears in all of these locations:

| # | File | Search marker (`Ctrl + F`) | What is there |
| :-: | :--- | :--- | :--- |
| 1 | `index.html` | `MEMBER X CARD` | Photo/avatar card in the **"Meet the 8 Members"** grid, with badge, name, reg. number, role summary and **View Full Profile** button linking to `about.html#member-X`. |
| 2 | `index.html` | `MEMBER X ROW` | Row in **Table 1 (Member Directory)** with `#`, name, reg. number, group role and code responsibility. |
| 3 | `about.html` | `MEMBER X START` | Full `<article id="member-X">` profile: portrait, role badge, `<h3>` name, reg. number, `<h4>About Me</h4>`, `<h4>Skills & Interests</h4>` (`<ul>`), `<h4>My Contribution</h4>`, and `mailto:` link. Also linked in the top **Jump Directly to a Member Profile** menu. |
| 4 | `contact.html` | `Member X —` and `[Member X Full Name]` | Option in the contact form's `<optgroup label="Individual Group Members">` drop-down, plus email entry inside the **"View all 8 member emails"** `<details>` widget. |
| 5 | `README.md` | `Member X Full Name` | Row in the **Group M Roster & Code Ownership** table. |

### 2.2 Member-by-Member Breakdown & Talking Points

#### Member 1 — Group Leader & Project Coordinator
- **Search markers:** `MEMBER 1 CARD`, `MEMBER 1 ROW`, `MEMBER 1 START` (`about.html`, around line 245).
- **Owns:** Repository setup, role allocation, `README.md`, final integration, checking that all placeholders are replaced before submission.
- **Key code to understand:** Overall file structure and how the 4 pages link together; `<dl>` project details on `index.html` (around line 126).
- **Say during the demo:**
  > *"Good [morning/afternoon]. We are Group M, a team of eight members. For CAT 2 we built a four-page digital group portfolio using semantic HTML5. My role as group leader was to break the brief into tasks, coordinate our GitHub repository, and verify that every requirement — headings, lists, tables, forms, frame, images and links — is implemented and linked on our About page checklist."*

#### Member 2 — Homepage Developer
- **Search markers:** `MEMBER 2 CARD`, `MEMBER 2 ROW`, `MEMBER 2 START` (`about.html`, around line 282).
- **Owns:** `index.html` (lines ~1–260 and ~360–424): `<head>` metadata, hero `<section>`, `<ol>` build steps, `<dl>` project facts, 8 member cards, explore cards, shared header/footer.
- **Key code to understand:** Document boilerplate (`<!DOCTYPE html>` … `<head>`), `<h1>`, `<figure>`/`<figcaption>`, `<ol>`, `<dl>/<dt>/<dd>`, cross-page anchor links (`href="about.html#member-1"`).
- **Say during the demo:**
  > *"I developed `index.html`. Each page has one `<h1>` and semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>`. The homepage introduces Group M, shows our build steps in an ordered list and project facts in a description list, and displays eight member cards. Clicking 'View Full Profile' uses a cross-page anchor link such as `about.html#member-2` to jump straight to that member's article."*

#### Member 3 — About Page Developer
- **Search markers:** `MEMBER 3 CARD`, `MEMBER 3 ROW`, `MEMBER 3 START` (`about.html`, around line 319).
- **Owns:** `about.html`: jump-menu, mission/vision with `<blockquote>`, nested core-values `<ul>`, HTML structure section, and all 8 `<article>` member profiles (`about.html` lines ~228–542).
- **Key code to understand:** Heading hierarchy (`<h1>` → `<h2>` → `<h3>` → `<h4>`), nested lists, `<article>` vs `<section>`, same-page anchors (`href="#member-3"`).
- **Say during the demo:**
  > *"I developed `about.html`. It presents our mission, vision and core values using a nested unordered list, then gives each of the eight members an independent `<article>` with a unique `id`, photo, biography, skills list and email link. The jump menu at the top uses same-page fragment links like `#member-3`."*

#### Member 4 — Tables & Data Lead
- **Search markers:** `MEMBER 4 CARD`, `MEMBER 4 ROW`, `MEMBER 4 START` (`about.html`, around line 356).
- **Owns:** All 4 tables:
  - Table 1: Member directory — `index.html` around line 273 (`<tfoot>` uses `colspan="4"`).
  - Table 2: CAT 2 work plan — `about.html` around line 163 (`<tfoot>` uses `colspan="4"`).
  - Table 3: Requirements checklist — `about.html` around line 555.
  - Table 4: Weekly schedule — `schedule.html` around line 32.
- **Key code to understand:** `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th scope="col">` vs `<th scope="row">`, `<td>`, `colspan`.
- **Say during the demo:**
  > *"I was responsible for tabular data across the site. Every table has a `<caption>` and is divided into `<thead>`, `<tbody>` and, where summaries are needed, `<tfoot>`. Header cells use `<th>` with `scope="col"` or `scope="row"` so screen readers associate each cell with its heading, and our footer rows use `colspan="4"` to merge four columns into one summary cell."*

#### Member 5 — Forms & Contact Developer
- **Search markers:** `MEMBER 5 CARD`, `MEMBER 5 ROW`, `MEMBER 5 START` (`about.html`, around line 393).
- **Owns:** `contact.html` form section (lines ~69–238) and GET poll (lines ~340–375).
- **Key code to understand:** `<form>`, `action`, `method="post"` vs `method="get"`, `<fieldset>`/`<legend>`, `<label for>` ↔ `id`, `text`/`email`/`tel`/`date`/`radio`/`checkbox`, `<select>`/`<optgroup>`, `<textarea>`, `required`, `minlength`, `pattern`, `submit`/`reset`.
- **Say during the demo:**
  > *"I built the two forms on `contact.html`. The main contact form groups related inputs with `<fieldset>` and `<legend>`, connects labels to controls using `for` and `id`, and validates input with HTML5 attributes like `required`, `type="email"`, `minlength` and `pattern`. Because a static site has no server database, JavaScript confirms the captured data on screen and prepares a `mailto:` draft. Our second form — the topic poll — uses `method="get"`, so when you vote, the answers appear in the URL after the question mark."*

#### Member 6 — Media & Links Specialist
- **Search markers:** `MEMBER 6 CARD`, `MEMBER 6 ROW`, `MEMBER 6 START` (`about.html`, around line 430).
- **Owns:** `images/` folder (11 local SVG files), all `alt` attributes, external links section on `contact.html` (lines ~264–295), and link audit across all pages.
- **Key code to understand:** `<img src alt width height>`, relative paths (`images/logo.svg`, `css/styles.css`), absolute URLs, `target="_blank"` + `rel="noopener noreferrer"`, `mailto:`, `tel:`, `download`.
- **Say during the demo:**
  > *"I managed media and hyperlinks. All 21 images are stored locally in `images/` so nothing breaks offline, and every `<img>` has descriptive `alt` text plus `width` and `height` to prevent layout shift. We demonstrate internal links, same-page and cross-page anchors, an image link on the logo, `mailto:` and `tel:` links, a `download` link for the CAT 2 brief, and external links secured with `rel='noopener noreferrer'`."*

#### Member 7 — Frames & Embedded Content Lead
- **Search markers:** `MEMBER 7 CARD`, `MEMBER 7 ROW`, `MEMBER 7 START` (`about.html`, around line 467).
- **Owns:** `schedule.html` (entire file) and the `<iframe>` on `contact.html` (around line 250).
- **Key code to understand:** `<iframe src="schedule.html" title="…" width="900" height="440" loading="lazy">`, why `<iframe>` replaced obsolete `<frameset>`, why many external sites block framing via `X-Frame-Options`.
- **Say during the demo:**
  > *"I handled the frame requirement using HTML5's `<iframe>` element. Instead of embedding an external website — many of which block framing for security — I created our fourth page, `schedule.html`, and embedded it locally on `contact.html`. The frame has an accessible `title`, explicit `width` and `height`, and `loading='lazy'` so it only loads when scrolled into view."*

#### Member 8 — CSS, QA & Presentation Lead
- **Search markers:** `MEMBER 8 CARD`, `MEMBER 8 ROW`, `MEMBER 8 START` (`about.html`, around line 504).
- **Owns:** `css/styles.css` (all 15 sections), `.htmlvalidate.json`, responsive/mobile testing, print styles, presentation timing.
- **Key code to understand:** `<link rel="stylesheet" href="css/styles.css">`, CSS variables (`:root`), class selectors (`.card`), Grid (`display: grid`), media queries (`@media (max-width: 860px)`), separation of concerns.
- **Say during the demo:**
  > *"I handled presentation styling and quality assurance. All pages link to one external stylesheet, `css/styles.css`, keeping our HTML clean. CSS custom properties hold our colour theme, Grid layouts align cards and profiles, and media queries collapse the layout and navigation on phones. Finally, I validated all four pages with zero HTML errors and checked all 148 internal references."*

---

## Part 3 — How to Edit Names, Registration Numbers, Bios & Photos

> **Rule #1 of teamwork:** Run `git pull` **before** you start editing, and only edit your assigned member block unless your role owns the whole file (see Part 7).

### 3.1 Fastest Method: VS Code Global Search & Replace

1. Open the project folder in **VS Code**.
2. Press **`Ctrl + Shift + H`** (`Cmd + Shift + H` on Mac) to open **Replace in Files**.
3. To rename **Member 1**, do these replacements one at a time:
   - Find: `[Member 1 Full Name]` → Replace with: `Jane Wanjiku Kamau`
   - Find: `REG/2026/001` → Replace with: `SCT221-0001/2024` *(use your real reg. number format)*
   - Find: `member1@groupm.example.com` → Replace with: `jane.kamau@student.example.ac.ke`
4. Click **Replace All**, save (`Ctrl + S`), and refresh the browser.
5. Repeat for Members 2 through 8.

> Notice how replacing `[Member 1 Full Name]` also updates `alt="Profile photo of [Member 1 Full Name]"` automatically — that keeps image alt text accurate!

### 3.2 Editing Each Member's Full Profile (`about.html`)

Open `about.html`, press `Ctrl + F` and search for **`MEMBER 1 START`** (or `MEMBER 2 START`, etc.). You will see:

**BEFORE (template):**
```html
<!-- ==================== MEMBER 1 START ==================== -->
<article class="profile-card" id="member-1" aria-labelledby="member-1-name">
  <div>
    <img src="images/member-1.svg" width="160" height="160" alt="Portrait of [Member 1 Full Name]">
  </div>
  <div>
    <span class="badge">Member 1 · Group Leader &amp; Project Coordinator</span>
    <h3 id="member-1-name">[Member 1 Full Name]</h3>
    <p class="reg-number">Registration No: REG/2026/001</p>

    <h4>About Me</h4>
    <p>EDIT BIO: I am a Web Technology 1 student who enjoys organising teams...</p>

    <h4>Skills &amp; Interests</h4>
    <ul class="skill-list">
      <li>Team leadership and task coordination</li>
      <li>Git &amp; GitHub repository management</li>
      <li>HTML document planning and code review</li>
    </ul>
```

**AFTER (example):**
```html
<!-- ==================== MEMBER 1 START ==================== -->
<article class="profile-card" id="member-1" aria-labelledby="member-1-name">
  <div>
    <img src="images/member-1.jpg" width="160" height="160" alt="Portrait of Jane Wanjiku Kamau">
  </div>
  <div>
    <span class="badge">Member 1 · Group Leader &amp; Project Coordinator</span>
    <h3 id="member-1-name">Jane Wanjiku Kamau</h3>
    <p class="reg-number">Registration No: SCT221-0001/2024</p>

    <h4>About Me</h4>
    <p>I am a second-year Computer Science student passionate about web accessibility and leading student tech projects.</p>

    <h4>Skills &amp; Interests</h4>
    <ul class="skill-list">
      <li>HTML5 &amp; project coordination</li>
      <li>Git &amp; GitHub collaboration</li>
      <li>Public speaking &amp; peer tutoring</li>
    </ul>
```

**Do NOT change:**
- `id="member-1"` on `<article>` — the homepage's `about.html#member-1` button depends on it!
- `id="member-1-name"` and `aria-labelledby="member-1-name"` — keep them paired.
- If a member swaps roles with someone else, update **both** the `<span class="badge">` text and their row in Table 1 on `index.html`.

### 3.3 Replacing Placeholder Avatars with Real Photos

1. Choose a clear headshot for each member.
2. Crop it to a **square** (e.g. `600 × 600` pixels) so it fits both the homepage cards and About profiles. Keep each file under ~300 KB so pages load fast.
3. Name the files exactly:
   `member-1.jpg`, `member-2.jpg`, … `member-8.jpg` (all lowercase!).
4. Copy them into the **`images/`** folder.
5. In VS Code, press `Ctrl + Shift + H`:
   - Find: `images/member-1.svg` → Replace: `images/member-1.jpg` (Replace All — updates both `index.html` and `about.html`).
   - Repeat for members 2–8.
6. Keep the `width` and `height` attributes in the HTML as they are; CSS automatically scales real photos neatly with `object-fit: cover`.

### 3.4 Group Leader's Final Edits

| Placeholder / Setting | File | Change to |
| :--- | :--- | :--- |
| `[Lecturer Name]` | `index.html` (`<dl>` project facts) | Lecturer's actual name/title |
| `[Submission Date]` + `datetime="2026-12-15"` | `index.html` | Actual deadline (keep `datetime` in `YYYY-MM-DD` format) |
| `[University / Campus Name]` | `contact.html` (sidebar) | Your university and campus |
| `groupm.webtech@example.com` | `contact.html` (+ `js/main.js` fallback) | Real group email (leader's email is fine) |
| `+254 700 000 000` / `tel:+254700000000` | `contact.html` | Leader's phone (`tel:` must have **no spaces**, e.g. `tel:+254712345678`) |
| `<span class="status status-review">Personalising</span>` | `about.html` (Table 2, Phase 5) | Change to `<span class="status status-done">Completed</span>` once everyone has added their details |
| `Group M` | All files | Only change if your official group letter/number is different (e.g. `Group 4`) |

### 3.5 Pre-Submission Checklist

- [ ] All 8 `[Member X Full Name]` placeholders replaced (search for `[Member` — should return **0 results**).
- [ ] All 8 `REG/2026/00X` placeholders replaced.
- [ ] All `EDIT BIO:` prompts rewritten in each member's own words.
- [ ] All `@groupm.example.com` emails and `[University / Campus Name]` / `[Lecturer Name]` updated.
- [ ] Real photos added (optional) and no broken-image icons anywhere.
- [ ] Phase 5 status in `about.html` changed from `Personalising` to `Completed`.
- [ ] All pages tested on a laptop browser **and** a narrow/mobile window.
- [ ] Contact form tested live (submit once, then click **Clear Form**).
- [ ] `npx html-validate index.html about.html contact.html schedule.html` reports 0 errors.
- [ ] Final changes committed and pushed to GitHub.

---

## Part 4 — Every HTML Requirement Explained Using Our Code

### 4.1 HTML Document Structure (Boilerplate)

Every one of our 4 pages starts with this structure (shown from `index.html`):

```html
<!DOCTYPE html>                          <!-- 1. Tells browser: this is HTML5 -->
<html lang="en">                         <!-- 2. Root element; lang helps screen readers & search engines -->
<head>                                   <!-- 3. Invisible metadata about the page -->
  <meta charset="UTF-8">                 <!--    Supports all characters ( accents, symbols, KSh, etc. ) -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Mobile scaling -->
  <meta name="description" content="..."><!--    Summary shown in search results -->
  <meta name="author" content="Group M — Web Technology 1">
  <title>Group M | Digital Portfolio — Home</title> <!-- Browser tab title -->
  <link rel="icon" href="images/logo.svg" type="image/svg+xml"> <!-- Tab icon (favicon) -->
  <link rel="stylesheet" href="css/styles.css">     <!-- Connects external CSS -->
  <script src="js/main.js" defer></script>          <!-- Loads JS after HTML is parsed -->
</head>
<body id="top">                          <!-- 4. Everything visible on the page goes here -->
  ...
</body>
</html>
```

**Key points to explain:**
- `<head>` is **not** `<header>`: `<head>` holds invisible metadata; `<header>` is a visible banner inside `<body>`.
- `defer` tells the browser to download `main.js` in parallel and run it **after** the HTML document has been parsed.
- `<meta>`, `<link>` and `<img>` are **void (self-contained) elements** — they have no closing tag.

### 4.2 Semantic Layout Elements

Inside `<body>`, we use HTML5 semantic landmarks (visualised in `images/html-structure.svg`):

| Tag | Meaning in our project |
| :--- | :--- |
| `<header class="site-header">` | Top banner containing the logo and site navigation. |
| `<nav aria-label="Main navigation">` | Holds the primary menu list (`Home`, `About Us`, `Contact & Interests`). |
| `<main id="main-content">` | The unique main content of that page (**only one `<main>` per page**). |
| `<section id="…">` | A thematic group of content, usually introduced by a heading (e.g. `#members`, `#work-plan`). |
| `<article id="member-1">` | Self-contained content that makes sense on its own — each member card and full member profile. |
| `<aside>` | Secondary/related content, such as project facts or the contact sidebar and poll. |
| `<footer class="site-footer">` | Bottom area with quick links, course metadata and copyright. |
| `<div>` | Generic container with **no semantic meaning**, used only for layout/styling hooks (e.g. `.container`, `.grid`). |

### 4.3 Headings (`<h1>` to `<h6>`)

HTML provides six heading levels. They describe **document outline/importance**, not font size (CSS controls size).

| Tag | Count in our site | Where we use it |
| :--- | :-: | :--- |
| `<h1>` | 4 (exactly **1 per page**) | Main page title (e.g. *"Welcome to the Group M Digital Portfolio"*) |
| `<h2>` | 19 | Major section titles (*"Meet the 8 Members"*, *"Send Us a Message"*) |
| `<h3>` | 24 | Subsections & card/member names (`[Member 1 Full Name]`, *"Mission"*) |
| `<h4>` | 27 | Labels inside member profiles (*"About Me"*, *"Skills & Interests"*) and structure notes |
| `<h5>` | 6 | Footer column titles (*"Group M Portfolio"*, *"Quick Links"*) |
| `<h6>` | 3 | Lowest-level heading (*"Document Information"* in the footer) |

**Rule we follow:** Never skip from `<h2>` straight to `<h4>` just to get smaller text — keep a logical hierarchy.

### 4.4 Text & Inline Formatting Elements

| Tag / Syntax | Example in our code | Purpose |
| :--- | :--- | :--- |
| `<p>` | `<p class="lead">We are Group M…</p>` | Paragraph of text. |
| `<strong>` | `<strong>8 students</strong>` | Strong importance (bold by default — semantic, not just visual). |
| `<em>` | `<em>meaning</em>` | Emphasis / stress (italic by default). |
| `<mark>` | `<mark>CAT 2 — Web Technology 1</mark>` | Highlighted/relevant text (yellow marker on homepage). |
| `<abbr title="…">` | `<abbr title="HyperText Markup Language">HTML</abbr>` | Abbreviation with full expansion on hover. |
| `<blockquote>` | Group mission quote on `about.html` | Long quotation set off from surrounding text. |
| `<code>` | ``<code>&lt;iframe&gt;</code>`` | Inline code/monospace text. |
| `<time datetime="…">` | `<time datetime="2026-12-15">[Submission Date]</time>` | Machine-readable date/time. |
| `<br>` | Address lines in the footer | Single line break (use sparingly, not for spacing paragraphs). |
| `<hr>` | Divider above member profiles on `about.html` | Thematic horizontal rule between topics. |
| Entities | `&amp;` (&), `&lt;` (<), `&gt;` (>), `&copy;` (©), `&#8593;` (↑), `&nbsp;` (non-breaking space) | Safely write reserved characters or symbols in HTML. |

> **`<b>`/`<i>` vs `<strong>`/`<em>`:** `<b>` and `<i>` are purely visual; `<strong>` and `<em>` convey meaning/importance to assistive technologies. We use `<strong>` and `<em>`.

### 4.5 Lists (Unordered, Ordered, Nested & Description)

We demonstrate **all four** list patterns:

1. **Ordered list `<ol>`** — sequence matters (`index.html`, *"How We Built the Website"*):
   ```html
   <ol>
     <li>Read the CAT 2 brief and listed every required HTML element.</li>
     <li>Divided the work fairly among all <strong>8 group members</strong>.</li>
     <li>Created three main pages…</li>
   </ol>
   ```
2. **Unordered list `<ul>`** — order does not matter (skills lists, shared interests, footer links).
3. **Nested list** — a list inside an `<li>` (`about.html`, *"Our Core Values"*):
   ```html
   <ul>
     <li>
       <strong>Teamwork &amp; Accountability</strong>
       <ul>
         <li>Every member owns a specific file or feature.</li>
         <li>We review each other's code before submission.</li>
       </ul>
     </li>
   </ul>
   ```
   *Validity rule:* the inner `<ul>` must go **inside** an `<li>`, never directly between two `<li>` elements.
4. **Description list `<dl>`** — term/definition pairs (`index.html` project facts and `contact.html` group details):
   ```html
   <dl class="info-list">
     <dt>Course:</dt>
     <dd>Web Technology 1</dd>
     <dt>Group:</dt>
     <dd>Group M</dd>
   </dl>
   ```

### 4.6 Tables

Example condensed from **Table 1** on `index.html`:

```html
<table>
  <caption>Table 1: Official Group M Roster and Code Ownership</caption>
  <thead>                       <!-- Header row group -->
    <tr>
      <th scope="col">#</th>
      <th scope="col">Member Name</th>
      <th scope="col">Registration Number</th>
      <th scope="col">Group Role</th>
      <th scope="col">Primary Code Responsibility</th>
    </tr>
  </thead>
  <tbody>                       <!-- Main data rows -->
    <tr>
      <th scope="row">1</th>    <!-- Row header -->
      <td><a href="about.html#member-1">[Member 1 Full Name]</a></td>
      <td>REG/2026/001</td>
      <td>Group Leader &amp; Coordinator</td>
      <td>Task allocation, repository management…</td>
    </tr>
    <!-- rows 2–8 … -->
  </tbody>
  <tfoot>                       <!-- Summary row group -->
    <tr>
      <td colspan="4">Total Active Members Contributing to CAT 2</td>
      <td>8 Members</td>
    </tr>
  </tfoot>
</table>
```

- `<tr>` = table row; `<th>` = header cell (bold); `<td>` = data cell.
- `scope="col"` / `scope="row"` tells assistive tech whether a `<th>` heads a column or a row.
- `colspan="4"` makes one cell stretch horizontally across **4 columns** (so `4 + 1 = 5` columns total, matching `<thead>`).
- `rowspan="N"` (not needed in our roster, but know it for viva) stretches a cell vertically across **N rows**.
- Tables are for **tabular data**, not for laying out whole web pages (we use semantic HTML + CSS Grid for layout).
- Each table sits inside `<div class="table-wrapper">` so narrow phone screens can scroll wide tables horizontally instead of breaking the page.

### 4.7 Forms

We built **two forms** on `contact.html` so the group can demonstrate every common control and contrast `POST` with `GET`.

#### A. `<form>` attributes
```html
<form id="contact-form" action="mailto:groupm.webtech@example.com" method="post" enctype="text/plain">
```
- `action`: where form data goes when submitted (fallback opens an email draft if JS is off).
- `method`: HTTP method — `"post"` or `"get"`.

| Feature | `method="get"` (our Topic Poll) | `method="post"` (our Contact Form) |
| :--- | :--- | :--- |
| Where data is sent | Appended to the URL as a **query string** (`contact.html?voter_name=Brian&next_topic=…`) | Sent inside the HTTP request body (not in the URL) |
| Visible in address bar? | **Yes** — great for searches, filters, polls | **No** — better for personal details & long messages |
| Bookmarkable / shareable? | Yes | No |
| Data length / privacy | Limited by URL length; not for passwords | Supports large messages; appropriate for contact forms |

#### B. Grouping & labels
```html
<fieldset>
  <legend>1. Your Contact Details</legend>
  <label for="email">Email Address *</label>
  <input type="email" id="email" name="email" required placeholder="you@example.com" autocomplete="email">
</fieldset>
```
- `<fieldset>` draws a group box; `<legend>` captions that group.
- **Explicit label association:** `<label for="email">` must match `<input id="email">`. Clicking the label focuses the input, and screen readers announce the label.
- **Implicit label association (also used in our radio/checkbox rows):** wrapping the `<input>` inside `<label class="choice-item"> … </label>` also links them without needing `for`.
- `name="email"` is the **key** sent with the submitted data (`email=you@example.com`). `id` connects label/CSS/JS; `name` submits data. Both are needed!

#### C. Every form control in our project

| Control | Code in `contact.html` | Behaviour |
| :--- | :--- | :--- |
| Text | `<input type="text" id="full_name" name="full_name" required minlength="2">` | Single-line text, at least 2 characters |
| Email | `<input type="email" … required>` | Browser checks for valid email shape (`@`) |
| Telephone | `<input type="tel" … pattern="\+?[0-9\s\-]{9,15}">` | Shows phone keypad on mobile; regex checks format |
| Date | `<input type="date" id="preferred_date" name="preferred_date">` | Native calendar date picker |
| Radio buttons | `name="sender_type"` on Student / Lecturer / Collaborator / Recruiter | **Only one** choice allowed because they share the same `name` |
| Checkboxes | `name="interests"` on HTML & CSS, JavaScript, UI/UX, etc. | **Multiple** choices allowed |
| Drop-down | `<select name="recipient">` with `<optgroup label="General">` and `<optgroup label="Individual Group Members">` | Grouped option list for all 8 members + whole group |
| Multi-line text | `<textarea name="message" rows="5" required minlength="10">` | Longer message box (uses closing `</textarea>`, not self-closing) |
| Consent | `<input type="checkbox" name="consent" required>` | Must be ticked before submission |
| Buttons | `<button type="submit">` and `<button type="reset">` | Submit validates/sends; reset restores default values |

#### D. HTML5 built-in validation attributes used
- `required` — field cannot be empty.
- `type="email"` — must look like an email address.
- `minlength="10"` — minimum character count on the message.
- `pattern="\+?[0-9\s\-]{9,15}"` — regular expression check on phone numbers.
- No `novalidate` attribute is set, so the browser blocks invalid submissions and shows friendly tooltips automatically.

#### E. Why JavaScript steps in on submit
HTML alone cannot store messages in a database — that requires a backend (PHP, Node.js, Python, etc.), which is beyond Web Technology 1 HTML scope. So `js/main.js` listens for `submit`, runs `checkValidity()`, displays a live summary of everything captured, and builds a real `mailto:` link so the visitor can send the message from their email app.

### 4.8 Frames (`<iframe>`)

Found on `contact.html` (section `#schedule-frame-section`):

```html
<iframe src="schedule.html"
        title="Group M weekly study schedule and CAT 2 pre-submission checklist"
        width="900"
        height="440"
        loading="lazy"
        class="schedule-frame"></iframe>
```

- **What it does:** Creates a nested browsing context — a window inside `contact.html` that displays the complete, separate HTML document `schedule.html` (including its own scrollbar if needed).
- `src`: relative path to the framed page.
- `title`: **required for accessibility** so screen-reader users know what the frame contains.
- `width` / `height`: HTML attributes give the default pixel size; CSS (`.schedule-frame { width: 100%; }`) makes it shrink cleanly on phones.
- `loading="lazy"`: defers loading the frame until the visitor scrolls near it, improving initial page speed.
- **Why is `<iframe>` empty inside?** In modern HTML5, `<iframe>` has an empty content model (legacy HTML4 fallback text between the tags is obsolete). We provide an **"Open frame page in a new tab"** link directly below it instead.
- **`<frameset>` / `<frame>` vs `<iframe>`:** `<frameset>` and `<frame>` were **removed in HTML5** (they broke bookmarking and accessibility). `<iframe>` is the modern HTML5 way.
- **Why embed a local page?** Sites like Google and many others send `X-Frame-Options: DENY` / CSP `frame-ancestors` headers that block framing. Embedding our own `schedule.html` guarantees the frame works **100% offline** during our demo.

### 4.9 Images

```html
<figure class="hero-figure">
  <img src="images/group-banner.svg" width="900" height="380"
       alt="Illustration of a browser window with HTML tags surrounded by eight Group M member avatars">
  <figcaption>Figure 1: Eight members, one shared goal — building a structured HTML portfolio.</figcaption>
</figure>
```

- `src`: relative path from the current `.html` file into `images/`.
- `alt`: alternative text read by screen readers and shown if the image fails to load. (For purely decorative images you would use `alt=""`, but all our images convey information, so they have descriptive text.)
- `width` & `height`: reserve space before the image loads, preventing **Cumulative Layout Shift** (page jumping).
- `<figure>` + `<figcaption>`: semantically binds a caption to an illustration/diagram/photo.
- **SVG vs JPG/PNG:** Our placeholder graphics are **SVG** (Scalable Vector Graphics) — tiny text-based vector files that stay razor-sharp at any size. Real camera photos should use **JPG** (or WebP/PNG).

### 4.10 Links (`<a>`) — All 8 Patterns in Our Site

| Type | Actual example from our code | How it works |
| :--- | :--- | :--- |
| 1. Internal page link | `<a href="about.html">About Us</a>` | Relative path to another page in the same folder |
| 2. Same-page anchor | `<a href="#top">Back to top ↑</a>` | Jumps to `id="top"` on `<body>` of the current page |
| 3. Cross-page anchor | `<a href="about.html#member-1">View Full Profile</a>` | Opens `about.html` **and** scrolls to `id="member-1"` |
| 4. Image link | `<a href="index.html"><img src="images/logo.svg" alt="Group M logo" …></a>` | Clicking the logo image navigates Home |
| 5. Email link | `<a href="mailto:groupm.webtech@example.com">…</a>` | Opens default mail client addressed to the group |
| 6. Telephone link | `<a href="tel:+254700000000">+254 700 000 000</a>` | On phones, prompts to call that number (no spaces in `href`) |
| 7. Download link | `<a href="Web%20Design%20Assignment.docx" download>Download CAT 2 Brief</a>` | Downloads the file instead of navigating (`%20` encodes the spaces in the filename) |
| 8. External link (new tab) | `<a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer">MDN Web Docs</a>` | Absolute URL opens in a new tab; `noopener noreferrer` prevents the new page from controlling our tab (`window.opener`) and hides referrer info |

**Relative vs Absolute paths:**
- **Relative:** `images/logo.svg` (from current folder), `css/styles.css`, `../` (go up one folder — not needed here because all HTML files sit in the root).
- **Absolute URL:** `https://developer.mozilla.org/…` — full web address including protocol and domain.

### 4.11 Comments & Native Interactive Extras

- **HTML comments:** `<!-- ==================== MEMBER 1 START ==================== -->` are ignored by the browser but visible in source code. We use them as signposts for editing.
- **`<details>` & `<summary>`:** On `contact.html` (*"View all 8 member emails"*), clicking the summary expands/collapses the list **with pure HTML — zero JavaScript**.
- **`aria-*` attributes & `.skip-link`:** Improve accessibility (screen-reader announcements, keyboard "Skip to main content" link, `aria-current="page"` marks the active menu item).

### 4.12 How Our CSS & JavaScript Fit In (Brief)

**CSS (`css/styles.css`):**
- Linked once per page: `<link rel="stylesheet" href="css/styles.css">`.
- `:root { --color-primary: #312e81; }` defines reusable variables.
- Class selectors like `.card` and `.member-card` style elements carrying `class="card"`. One element can have multiple space-separated classes (`class="section section-alt"`).
- **CSS Grid** (`display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));`) creates the 8-member card grid without any HTML table layout.
- **Media queries** (`@media (max-width: 860px)`) switch two-column layouts to one column and reveal the **Menu ☰** button on phones.
- **Print rules** (`@media print`) hide navigation/buttons when printing.

**JavaScript (`js/main.js`):**
1. Adds `.js` to `<html>` so mobile CSS hides the menu only when JS can toggle it (progressive enhancement).
2. Toggles `.is-open` and `aria-expanded` when **Menu ☰** is clicked.
3. Writes the current year into `<span data-current-year>`.
4. Handles `#contact-form` submit/reset and reads `?next_topic=…` from the URL using `URLSearchParams` to show the GET poll thank-you note.

---

## Part 5 — Lecturer Viva / Q&A Bank (28 Questions & Model Answers)

Practise these aloud. Each answer refers to **real code in our repository** so anyone can answer confidently.

### A. HTML Basics & Document Structure

**Q1. What is HTML, and is it a programming language?**  
HTML stands for **HyperText Markup Language**. It is a **markup language**, not a programming language: it structures and gives meaning to content using tags, rather than performing logic, loops, or calculations. Programming logic in the browser comes from JavaScript.

**Q2. Explain the basic structure of an HTML5 document using `index.html`.**  
`<!DOCTYPE html>` declares HTML5. `<html lang="en">` is the root element. Inside it, `<head>` holds metadata (`charset="UTF-8"`, responsive `viewport`, `description`, `<title>`, the CSS `<link>` and deferred `<script>`), and `<body>` holds all visible content inside semantic landmarks (`header`, `main`, `footer`).

**Q3. What is the difference between `<head>` and `<header>`?**  
`<head>` sits before `<body>` and contains **invisible metadata** about the document (title, character set, CSS links). `<header>` is a **visible semantic container inside `<body>`** for introductory content — in our site, the sticky top bar with the logo and navigation.

**Q4. What are semantic HTML elements and why did you use them?**  
Semantic elements describe the **meaning** of content: `<nav>` = navigation, `<main>` = primary content, `<article>` = self-contained piece (each member profile), `<aside>` = tangential info, `<footer>` = closing info. They improve accessibility for screen readers, SEO, and code readability compared with generic `<div>` elements everywhere.

**Q5. What is the difference between `<div>` and `<span>`?**  
`<div>` is a **block-level** generic container used for layout groups (like `<div class="container">`); `<span>` is an **inline** generic container used inside text flow (like `<span class="badge">` or `<span data-current-year>`). Neither has semantic meaning on its own.

**Q6. What are void (empty) elements? Give three examples from your project.**  
Void elements cannot contain child content and have **no closing tag**. Examples in our code: `<meta charset="UTF-8">`, `<link rel="stylesheet" …>`, `<img …>`, `<input …>`, `<br>`, `<hr>`.

### B. Headings, Text & Lists

**Q7. How many `<h1>` elements should a page have, and what heading levels did you use?**  
Best practice is **one `<h1>` per page** representing the main topic — each of our 4 pages has exactly one. Across the site we use all six levels `<h1>`–`<h6>` in logical order: `<h2>` for sections, `<h3>` for member names/subsections, `<h4>` inside member profiles, and `<h5>`/`<h6>` in the footer.

**Q8. Difference between `<strong>` and `<b>`, and between `<em>` and `<i>`?**  
`<strong>` and `<em>` convey **semantic importance and stress emphasis** (screen readers can change intonation). `<b>` and `<i>` are purely stylistic bold/italic without added importance. We use `<strong>` and `<em>`.

**Q9. What are HTML character entities? Show where you used them.**  
Entities display reserved or special characters safely. Because `<` starts a tag, writing literal `<iframe>` as text would break parsing, so we write `&lt;iframe&gt;`. We also use `&amp;` for `&`, `&copy;` for ©, `&#8593;` for ↑, and `&nbsp;` to keep our phone number on one line.

**Q10. Compare `<ul>`, `<ol>` and `<dl>`, and give one example of each from your site.**  
`<ul>` is an unordered (bulleted) list — e.g. member skills. `<ol>` is an ordered (numbered) list for sequences — e.g. *"How We Built the Website"* on `index.html`. `<dl>` is a description list of `<dt>` terms and `<dd>` descriptions — e.g. *"Project Details at a Glance"* (`Course`, `Group`, `Team Size`).

**Q11. How do you correctly nest a list in HTML?**  
Place the inner `<ul>` or `<ol>` **inside an `<li>`** of the outer list, after that item's text. Our *Core Values* list on `about.html` nests a `<ul>` inside each top-level `<li>`.

### C. Tables

**Q12. Explain `<thead>`, `<tbody>`, `<tfoot>` and `<caption>`.**  
`<caption>` gives the table an accessible title (e.g. *"Table 1: Official Group M Roster"*). `<thead>` groups column header rows; `<tbody>` groups the main data rows; `<tfoot>` groups summary rows — in Tables 1 and 2, our totals/milestone row. Browsers can keep headers visible/repeated across printed pages because of this grouping.

**Q13. What is the difference between `<th>` and `<td>`, and what does `scope` do?**  
`<th>` is a header cell; `<td>` is a standard data cell. `scope="col"` tells assistive technology that a `<th>` labels its column; `scope="row"` (used on member numbers `1`–`8` and phases) labels that row.

**Q14. Explain `colspan` and `rowspan`.**  
`colspan` merges cells **horizontally** across columns — our `<tfoot>` uses `<td colspan="4">` so one cell spans the first four columns, followed by one final cell (`4 + 1 = 5` columns). `rowspan` merges cells **vertically** across multiple rows.

**Q15. Why didn't you use a `<table>` to lay out the whole website?**  
Tables should represent **tabular data only**, not page layout. Layout tables harm responsiveness and accessibility. We use semantic HTML with **CSS Grid and media queries** for layout, and tables strictly for rosters, schedules, timelines and checklists.

### D. Forms

**Q16. Explain `method="get"` vs `method="post"` — where are both in your project?**  
`GET` appends `name=value` pairs to the URL after `?` — visible, bookmarkable, size-limited; our **Quick Topic Poll** uses `method="get"` so you can see `?voter_name=…&next_topic=…` in the address bar. `POST` sends data in the request body — not shown in the URL and suitable for longer/private input; our **Contact Form** uses `method="post"`.

**Q17. What is the difference between `id` and `name` on a form input?**  
`id` uniquely identifies the element in the document — used by `<label for="…">`, CSS `#id`, and JavaScript. `name` is the **key submitted with the form data** (and groups radio buttons/checkboxes). An input without a `name` is not submitted at all.

**Q18. How do `<label>`, `<fieldset>` and `<legend>` improve a form?**  
`<label>` gives a control an accessible name and enlarges its click target (via `for`/`id` or by wrapping the input). `<fieldset>` groups related controls visually and semantically, and `<legend>` captions that group — e.g. *"1. Your Contact Details"*.

**Q19. Why do radio buttons in a group share the same `name`, and how do checkboxes differ?**  
Sharing `name="sender_type"` makes radio buttons **mutually exclusive** — selecting *Lecturer* deselects *Student*. Checkboxes (`name="interests"`) are independent on/off toggles, so a user can select **multiple** interests.

**Q20. Show three HTML5 validation features in your contact form.**  
(1) `required` on name, email, message and consent; (2) `type="email"` checks email format; (3) `minlength="10"` on `<textarea>`; plus `pattern="\+?[0-9\s\-]{9,15}"` restricts the phone field to valid phone characters/length.

**Q21. Why doesn't your contact form save messages to a database? How did you make it work anyway?**  
A static HTML site runs entirely in the browser and has **no backend server or database**. HTML5 validates the inputs; then `js/main.js` intercepts submission with `checkValidity()`, displays a safe on-page summary using `textContent`, and constructs a pre-filled `mailto:` link so the message can be sent via the visitor's email app. Without JS, the form's `action="mailto:…"` still works as a fallback.

### E. Frames, Images & Links

**Q22. What is an `<iframe>`, and why not `<frameset>`?**  
`<iframe>` embeds another HTML document inline within a normal `<body>` page — ours loads `schedule.html` inside `contact.html`. `<frameset>` and `<frame>` are **obsolete in HTML5** because they replaced `<body>`, broke URLs/bookmarking and harmed accessibility.

**Q23. Why did you give `<iframe>` a `title`, and why embed a local page?**  
`title` is essential so screen-reader users know what the embedded frame contains. We embedded our own `schedule.html` because many external sites send `X-Frame-Options` / CSP headers that block embedding, whereas a local page works reliably **even offline**.

**Q24. Why are `alt`, `width` and `height` important on `<img>`?**  
`alt` provides text alternatives for screen readers and when images fail to load. Explicit `width` and `height` let the browser reserve the correct aspect-ratio box before the image loads, preventing layout shifts (CLS).

**Q25. Explain relative vs absolute paths with examples from your code.**  
A **relative path** resolves from the current file's location: `images/logo.svg` or `about.html`. An **absolute URL** includes the full protocol and domain: `https://developer.mozilla.org/en-US/docs/Web/HTML`.

**Q26. Why do you add `rel="noopener noreferrer"` with `target="_blank"`?**  
Without `noopener`, a newly opened external page could access `window.opener` and redirect our original tab (a *reverse tabnabbing* security risk). `noreferrer` also omits referrer information. We apply both to every external new-tab link.

### F. Styling & Teamwork

**Q27. Why did you use an external CSS file instead of inline `style=""` attributes?**  
**Separation of concerns:** one `css/styles.css` file styles all 4 pages consistently, avoids duplicating rules, makes colour/theme changes one-line edits via `:root` variables, and keeps the HTML focused on structure and easy to mark.

**Q28. How did 8 members collaborate without overwriting each other's work?**  
We assigned clear file/section ownership, marked member blocks with HTML comments (`MEMBER 1 START` … `MEMBER 8 START`), used Git version control on GitHub (`git pull` before editing, focused commits, `git push`), and had the leader and QA lead review integration and run link/HTML validation.

---

## Part 6 — 8-Person Presentation Script (10–12 Minutes)

Everyone speaks for roughly **60–90 seconds**. Rehearse the hand-offs so nobody talks over anyone else.

### Before You Start (2 minutes setup)
1. Open the project in **VS Code** on one half of the screen (or a second tab) and `index.html` in Chrome/Edge via Live Server (or double-click).
2. Press `Ctrl + 0` so browser zoom is 100% (or 110% for a projector).
3. Have `contact.html` open in a second tab ready for the forms & frame demo.
4. **Optional flex:** Turn off Wi-Fi before presenting. Because all images and the iframe are local, everything still works — proving you didn't hotlink random internet assets.

### Run of Show

| Order | Speaker | Time | What to show on screen | What to say (summary) |
| :-: | :--- | :-: | :--- | :--- |
| 1 | **Member 1** (Leader) | 1:00 | `index.html` top + `about.html#requirements-checklist` | Introduce Group M (8 members), objective from the CAT 2 brief, 4 HTML pages, and how the checklist maps every requirement to a clickable section. Hand over to Member 2. |
| 2 | **Member 2** (Homepage) | 1:15 | `index.html` — view page source (`Ctrl+U`) briefly, then scroll hero → overview → cards | Explain `<!DOCTYPE html>`, `<head>` vs `<body>`, one `<h1>`, semantic `<header>`/`<nav>`/`<main>`. Point out `<ol>` build steps, `<dl>` project facts, and 8 cards. Click **View Full Profile** on any card. |
| 3 | **Member 3** (About) | 1:15 | `about.html` — jump menu, mission/values, member articles | Show how `about.html#member-X` landed exactly on that profile. Explain same-page anchors in the jump menu, `<blockquote>`, nested `<ul>` core values, and each member's `<article>` with `<h3>`, `<h4>`, skills `<ul>` and `mailto:`. |
| 4 | **Member 4** (Tables) | 1:15 | `about.html#work-plan` and `index.html#directory` | Walk through Table 2 and Table 1: `<caption>`, `<thead>`/`<tbody>`/`<tfoot>`, `<th scope="col">` & `scope="row"`, and `colspan="4"` in the footer summary row. Mention the clickable checklist table too. |
| 5 | **Member 6** (Media & Links) | 1:15 | `images/html-structure.svg` on `about.html`, logo link, then `contact.html#external-resources` | Explain local `images/` folder, `alt` + `width`/`height`, `<figure>`/`<figcaption>`. List link types: internal, anchors, image link (logo), `mailto:`, `tel:`, `download` brief, and external `target="_blank" rel="noopener noreferrer"`. Click one external link to show new tab. |
| 6 | **Member 5** (Forms) | 2:00 | `contact.html` — **live demo both forms!** | 1) Click **Send Message** on the empty form → browser blocks it (`required`). 2) Type a bad email → email validation tooltip. 3) Fill name, valid email, choose a member in `<select>` (show `<optgroup>`), pick a radio + 2 checkboxes, type a message, tick consent → **Send Message** → green summary appears + `mailto:` button. 4) Vote in the **GET poll** → point at `?voter_name=…&next_topic=…` in the address bar to contrast GET vs POST. |
| 7 | **Member 7** (Frames) | 1:00 | Scroll to `contact.html#schedule-frame-section` | Explain `<iframe src="schedule.html" title="…" width height loading="lazy">`: one complete HTML document inside another. Scroll inside the frame, then click **Open frame page in a new tab** to prove `schedule.html` is a real standalone 4th page. Mention `<frameset>` is obsolete. |
| 8 | **Member 8** (CSS & QA) | 1:15 | Resize browser window narrow (or DevTools `F12` → device toolbar), then full width | Show responsive CSS Grid collapsing and the **Menu ☰** toggle working. Explain one external stylesheet, CSS variables, media queries, and QA results: 4 pages valid with 0 HTML errors, 148 internal references verified. Hand back to Member 1 for *"Thank you — we welcome your questions."* |

### Demo Tips
- **Prepare sample form text beforehand** (e.g. paste `We enjoyed reviewing Group M's semantic HTML portfolio.`) so you don't waste time typing long sentences in front of the class.
- After testing the contact form, click **Clear Form** so it looks clean if the lecturer tries it.
- If anyone forgets a line, they can point to **`about.html#requirements-checklist`** — the table literally lists the tags and where they live.

---

## Part 7 — Working Together with Git & GitHub (+ Free Hosting)

### 7.1 One-Time Setup (Each Member)
```bash
# 1. Clone the repository to your computer
git clone https://github.com/<OWNER>/<REPO-NAME>.git
cd <REPO-NAME>

# 2. Set your identity (once per computer)
git config --global user.name "Your Full Name"
git config --global user.email "your-github-email@example.com"

# 3. Open the folder in VS Code
code .
```
*(Or use **GitHub Desktop** if you prefer buttons over the terminal: File → Clone Repository → open in VS Code → Commit & Push.)*

### 7.2 Safe Daily Workflow (Follow Every Time)
```bash
# ALWAYS pull teammates' latest work BEFORE editing
git pull origin main

# ... edit ONLY your assigned files/member block in VS Code, save & test in browser ...

# Check which files you changed
git status

# Stage and commit with a clear message saying WHO and WHAT
git add about.html images/member-3.jpg
git commit -m "Member 3: add real name, reg number, bio and photo"

# Push to GitHub (if push is rejected, run 'git pull origin main' first, then push again)
git push origin main
```
> If your team works on a shared feature branch instead of `main`, replace `main` with your team's agreed branch name — everyone should agree on one approach in the WhatsApp group.

### 7.3 How to Avoid Merge Conflicts with 8 People
1. **Don't all edit `index.html` and `contact.html` at the exact same minute.** Since all 8 names appear there, have **one person at a time** (or Member 1 / Member 2) do global Find & Replace for names and reg numbers while others send their bios in WhatsApp, **or** announce *"Editing index.html now, pushing in 5 minutes"* before starting.
2. **Never delete or rename IDs** like `id="member-4"` or file names like `about.html`.
3. **Commit small and often** — one member's update per commit is easy to review or undo.

### 7.4 If Git Shows a Merge Conflict
Open the conflicted file in VS Code. You will see:
```text
<<<<<<< HEAD
<h3>Jane Kamau</h3>
=======
<h3>[Member 1 Full Name]</h3>
>>>>>>> abc1234
```
Choose **Accept Current Change** / **Accept Incoming Change** (or manually keep the correct combined text), delete the `<<<<<<<`, `=======` and `>>>>>>>` marker lines, save, then run:
```bash
git add <filename>
git commit -m "Resolve merge conflict in member profile"
git push origin main
```

### 7.5 Publish the Portfolio Free on GitHub Pages
1. Push the final code to GitHub.
2. On GitHub, open the repo → **Settings** → **Pages** (left sidebar).
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** (or your submission branch) and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes. Your live site will be available at:
   `https://<OWNER>.github.io/<REPO-NAME>/`
6. Submit **both** the GitHub repo link and the live GitHub Pages link if allowed!

> **Case-sensitivity warning:** GitHub Pages runs on Linux, where `Images/Logo.svg` ≠ `images/logo.svg`. Keep all filenames **lowercase** and match them exactly in `src`/`href` (our template already follows this rule).

---

## Part 8 — Troubleshooting Common Problems

| Problem / Symptom | Likely cause | How to fix it |
| :--- | :--- | :--- |
| **Broken image icon** appears | Wrong file name, wrong extension (`.jpg` vs `.jpeg`/`.png`), capital-letter mismatch, or photo saved outside `images/` | Check the exact filename in `images/` and match `src="images/member-1.jpg"` character-for-character (lowercase). |
| Page looks plain/unstyled (no colours or cards) | `css/styles.css` was moved/renamed, or `<link>` tag was edited | Keep folder structure intact; `<head>` must contain `<link rel="stylesheet" href="css/styles.css">`. |
| Link works on my laptop but gives **404 on GitHub Pages** | Case mismatch (`About.html` vs `about.html`) or leading slash `/about.html` | Use exact lowercase filenames and relative links (`about.html`, never `/about.html` or `C:\Users\…`). |
| Anchor link doesn't scroll to a member | `id` was changed or misspelled | `href="about.html#member-4"` requires `<article … id="member-4">` in `about.html` — IDs are case-sensitive and cannot have spaces. |
| `<iframe>` area is blank or refused to connect | `schedule.html` renamed, or you changed `src` to a site like Google that blocks framing | Keep `src="schedule.html"` in the same folder; click *"Open frame page in a new tab"* to test that file directly. |
| Form opens my email app instead of showing the green summary | `js/main.js` missing, edited with a syntax error, or JS disabled in browser | Ensure `<script src="js/main.js" defer></script>` is in `<head>` and `js/main.js` is unmodified. Press `F12` → Console to see any error. |
| Form won't submit when I click Send | HTML5 validation is working correctly! | Fill all `*` fields: name (2+ chars), valid email, message (10+ chars), and tick the consent checkbox. Check phone format if entered. |
| My edits don't show in the browser | File not saved, browser cache, or opened a different copy of the folder | Press `Ctrl + S` in VS Code, then **`Ctrl + F5`** (hard refresh) in the browser; confirm you opened the same folder you edited. |
| HTML tags show up as literal text (e.g. you see `<strong>` on screen) | You wrote `&lt;strong&gt;` when you meant a real tag, or forgot a closing quote `">` | Use `<strong>text</strong>` for real formatting; only use `&lt;`/`&gt;` when *displaying* code as text. |

---

## Part 9 — One-Page HTML Cheat Sheet

```html
<!-- DOCUMENT SKELETON -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tab Title</title>
    <link rel="stylesheet" href="css/styles.css">
    <script src="js/main.js" defer></script>
  </head>
  <body id="top">
    <header>
      <nav aria-label="Main navigation">
        <ul>
          <li><a href="index.html">Home</a></li>
        </ul>
      </nav>
    </header>

    <main>
      <!-- HEADINGS & TEXT -->
      <h1>Main Page Title (one per page)</h1>
      <h2>Section</h2> <h3>Subsection</h3> <h4>Detail</h4> <h5>Minor</h5> <h6>Smallest</h6>
      <p>Paragraph with <strong>important</strong>, <em>emphasised</em> and <mark>highlighted</mark> text.</p>
      <blockquote>Quoted statement</blockquote>
      <p>Write &lt;tags&gt; &amp; &copy; safely with entities.</p>
      <hr>

      <!-- LISTS -->
      <ul><li>Bullet item</li></ul>
      <ol><li>Step one</li><li>Step two</li></ol>
      <dl><dt>Term</dt><dd>Definition</dd></dl>

      <!-- TABLE -->
      <table>
        <caption>Table title</caption>
        <thead><tr><th scope="col">Column A</th><th scope="col">Column B</th></tr></thead>
        <tbody><tr><th scope="row">Row 1</th><td>Data</td></tr></tbody>
        <tfoot><tr><td colspan="2">Footer spanning 2 columns</td></tr></tfoot>
      </table>

      <!-- IMAGE & LINKS -->
      <figure>
        <img src="images/photo.jpg" alt="Description of photo" width="600" height="600">
        <figcaption>Caption</figcaption>
      </figure>
      <a href="about.html">Internal page</a>
      <a href="#top">Same-page anchor</a>
      <a href="about.html#member-1">Cross-page anchor</a>
      <a href="mailto:group@example.com">Email</a>
      <a href="tel:+254700000000">Call</a>
      <a href="file.pdf" download>Download</a>
      <a href="https://example.com" target="_blank" rel="noopener noreferrer">External</a>

      <!-- FRAME -->
      <iframe src="schedule.html" title="Schedule" width="900" height="440" loading="lazy"></iframe>

      <!-- FORM -->
      <form action="mailto:group@example.com" method="post">
        <fieldset>
          <legend>Group title</legend>
          <label for="n">Name *</label>
          <input type="text" id="n" name="full_name" required minlength="2">
          <label for="e">Email *</label>
          <input type="email" id="e" name="email" required>
          <label><input type="radio" name="role" value="student" checked> Student</label>
          <label><input type="checkbox" name="interests" value="html"> HTML</label>
          <label for="s">Topic</label>
          <select id="s" name="topic"><option value="html">HTML</option></select>
          <label for="m">Message</label>
          <textarea id="m" name="message" rows="4" required></textarea>
          <button type="submit">Send</button>
          <button type="reset">Clear</button>
        </fieldset>
      </form>

      <!-- NATIVE COLLAPSIBLE -->
      <details><summary>Click to expand</summary><p>Hidden content</p></details>
    </main>

    <aside>Related side notes</aside>
    <footer>&copy; 2026 Group M</footer>
  </body>
</html>
```

---

**Good luck, Group M!** Edit your details early, rehearse once together using Part 6, and let `about.html#requirements-checklist` guide your demo.

