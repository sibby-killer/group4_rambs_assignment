# Winners Digital Portfolio — Project Explanation (Members & Class)

**Unit:** Web Technology 1 · CAT 2 (*"My Digital Portfolio"*)  
**Institution:** Masinde Muliro University of Science and Technology  
**Group:** Winners — **8 Members**  
**Website folder & hosting:** `Group_M_Portfolio/` — deployed on **Vercel** (Root Directory: `Group_M_Portfolio`; share your Vercel site link)  
**Technology:** **HTML5 + inline CSS** (4 HTML pages + local `Group_M_Portfolio/images/` folder; `style` attributes + an in-page `<style>` block for `@media` rules; **no external CSS files, no JavaScript, no frameworks**)

> **Use this one document** to understand the project and present it to the class. It explains what the website does, how each page and feature works, where every CAT 2 requirement is demonstrated, and what each of the 8 members says during the presentation.

---

## 1. What Our Project Is (30-Second Overview)

The **Winners Digital Portfolio** is a four-page website that introduces our group with a group photo and member directory, presents all **eight members**, shares our common technology interests and weekly study timetable, and gives visitors a way to contact us.

We built it on **fundamental HTML5 tags and semantic document structure**, directly answering the CAT 2 brief, then added **inline CSS** so the same pages adapt cleanly to phones, tablets and desktops:
- **Pages:** `index.html`, `about.html`, `contact.html`, plus `timetable.html` (embedded inside `contact.html`).
- **Elements demonstrated:** headings `<h1>`–`<h6>`, lists (`<ul>`, `<ol>`, nested lists, `<dl>`), tables, forms, an inline frame (`<iframe>`), images, and hyperlinks.

Everything runs by simply opening `Group_M_Portfolio/index.html` in any browser — offline or through our Vercel deployment — with all styling contained inside the four `.html` files.

---

## 2. Winnersembers Shown in the Portfolio

| # | Member | Registration Number | Group Role |
| :-: | :--- | :--- | :--- |
| 1 | **Joy Akoli** | `SIT/B/01-04413/2025` | Group Leader |
| 2 | **Brenda Amondi** | `SIT/B/01-04458/2025` | Assistant Group Leader |
| 3 | **Rose Nyabuto** | `SIT/B/01-60099/2026` *(an earlier `main` edit had `01-60100` — confirm)* | Secretary |
| 4 | **Samuel Ogachi** | `SIT/B/01-60213/2026` | Treasurer |
| 5 | **Albert Wekesa** | `SIT/B/01-60123/2026` | Technical Lead |
| 6 | **Humphrey Amuko** | `SIT/B/01-60122/2026` | Communications & Media Lead |
| 7 | **Beldine Akoth** | `[Confirm Reg No.]` *(awaiting her number — removed copy of #6's)* | Research Coordinator |
| 8 | **Alfred Nyongesa** | `BIT/B/01-60173/2026` *(About page: `SIT/B/01-60173/2026` — confirm prefix)* | Social & Welfare Coordinator |

---

## 3. The Four Pages & How They Connect

```text
       top menu on all 3 main pages: Home | About Us & Members | Contact & Interests
  ┌───────────────────────────┐         ┌───────────────────────────┐
  │        index.html         │ ──────► │        about.html         │
  │         (Home)            │ View    │ (About Us & 8 Profiles)   │
  │  group.jpg + directory    │ Profile └───────────────────────────┘
  └─────────────┬─────────────┘ links      ▲          ▲
                │    (about.html#member1…8)│          │ same-page #member1…8
                ▼                          │          │ jump menu & "Back"
  ┌───────────────────────────┐            │          │
  │       contact.html        │ ───────────┴──────────┘
  │   (Contact & Interests)   │  mailto: links to each member
  └─────────────┬─────────────┘
                │ <iframe src="timetable.html">
                ▼
  ┌───────────────────────────────────────┐
  │           timetable.html              │
  │ (Study timetable shown INSIDE contact)│
  └───────────────────────────────────────┘
```

### 3.1 `index.html` — Homepage
- **Header & navigation (`<header>`, `<nav>`):** Page `<h1>`, unit and university name, and links to Home, About Us & Members, and Contact & Interests.
- **Welcome (`<section id="welcome">`):** Short introduction to who Winners is and what brings us together.
- **Group photo (`<figure>` + `<figcaption>`):** One group picture of all eight members — `<img src="images/group.jpg" alt="Winners members together" width="700">` with the caption *"Winners — Learning and building together."*
- **Group at a Glance (`<dl>`, `<dt>`, `<dd>`):** Key facts — course, group name, 8 members, lecturer, institution and location.
- **Membership Directory (`<table>` with `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`):** Six columns — `Photo`, `#`, `Full Name`, `Registration Number`, `Group Role`, `Profile`:
  - Each of the 8 body rows shows a small member portrait (`width="70"`), `<th scope="row">` member number, name, reg number, role and a *View Profile* link (`about.html#memberX`).
  - The footer row merges five columns with `<td colspan="5"><strong>Total Members</strong></td>` and puts **8** in the sixth cell.
- **What We Do Together / Group Activities (`<ul>`):** Peer learning, assignments, sharing opportunities and mentoring.

### 3.2 `about.html` — About Winners & Member Profiles
- **Who We Are:** Group introduction paragraph.
- **Our Mission (`<blockquote>`):** Quoted mission statement.
- **Our Goals (`<ol>`):** Four numbered academic and career goals in priority order.
- **Our Core Values (nested `<ul>`):** Teamwork, Integrity and Continuous Learning, each with two sub-points (`<ul>` inside `<li>`).
- **Member jump menu:** Same-page anchor links `1`–`8` (`href="#member1"` … `#member8`).
- **Eight individual profiles (`<article id="member1">` … `id="member8"`):** Each profile has:
  - `<h3>` member name and `<img>` portrait (`width="180"`, `alt` text)
  - Registration number, group role, programme and `mailto:` email link separated with `<br>`
  - `<h4>About Me</h4>` biography paragraph
  - `<h4>Skills & Interests</h4>` bulleted `<ul>`
  - *Back to member list* anchor link, separated from the next member by `<hr>`

### 3.3 `contact.html` — Contact & Shared Interests
- **Reach Us (`<address>`):** University/location, group `mailto:` email, `tel:` phone/WhatsApp link, and available hours.
- **Contact a Member Directly (`<ol>`):** Numbered list of all 8 members with individual `mailto:` links.
- **Shared Interests (`<ul>`):** Web design, hackathons, AI & data science, cybersecurity, and hobbies.
- **Websites We Learn From:** External links to W3Schools, MDN Web Docs and freeCodeCamp using `target="_blank"` with `rel="noopener noreferrer"`.
- **Weekly Study Timetable (`<iframe>`):** Embeds our fourth page, `timetable.html`, directly inside `contact.html`, with an *Open timetable in a new tab* link.
- **Send Us a Message (`<form method="post">`):** Two `<fieldset>` groups (*Your Details* and *Your Message*) with labels, text/email/tel inputs, grouped `<select>` recipient list (`<optgroup>`) showing each member's real name and email, radio buttons, uniquely named checkboxes, subject, `<textarea>`, and **Send** / **Clear** buttons, plus `<small>` notes explaining email delivery.
- **Quick Feedback (`<aside>` + `<form method="get">`):** Small *How did you hear about Winners?* form that shows its answer in the URL query string.

### 3.4 `timetable.html` — Weekly Study Timetable (Embedded Page)
- A complete standalone HTML5 document with its own `<h1>` and a bordered `<table>` of our Monday, Wednesday, Friday and Saturday study sessions (day, time, activity, venue/platform).
- Displayed **inside `contact.html`** through `<iframe src="timetable.html">`, and also viewable on its own in a new tab.

---

## 4. How the Key Features Work

### 4.1 Group Photo & Member Photos (Simple File Replacement)
All pictures are local files inside `Group_M_Portfolio/images/`:
- **Group photo:** `images/group.jpg` is shown once on the homepage inside `<figure>` at `width="700"` (landscape works best). Replacing that one file changes the group picture — no HTML edit needed.
- **Member portraits:** Each member's file is reused in **two** places — the homepage directory's `Photo` column (`width="70"`) and their About profile (`width="180"`):
  - Members 1–4 & 7: `member1.jpg`, `member2.jpg`, `member3.jpg`, `member4.jpg`, `member7.jpg`
  - Member 5 (Albert): `albert.jpg` · Member 6 (Humphrey): `Spydah.jpg` · Member 8 (Alfred): `Alfred.jpg`
  - Members 1–4, Member 7 (`member7.jpg`) and `group.jpg` currently use **anime stand-in images** (Tohru Honda, Mio Akiyama, Sailor Mercury, Kiyotaka Ayanokoji, Ochaco Uraraka, and a multi-character anime group illustration); overwriting any file with a real photo of the same name swaps it in without touching HTML.
- Only `width` is set on `<img>` (never both fixed `width` and `height`), so the browser keeps every photo's natural aspect ratio without stretching it.

### 4.2 Navigation & Anchor Links
- **Internal page links:** `href="about.html"` moves between pages in the same folder.
- **Same-page anchors:** `href="#top"` jumps to `<body id="top">`; `href="#member1"` jumps within `about.html`.
- **Cross-page anchors:** `href="about.html#member1"` on the homepage's *View Profile* links opens `about.html` **and** scrolls directly to `<article id="member1">`.

### 4.3 Contact Form Without a Backend (Pure HTML)
- **Built-in HTML5 validation:** `required` blocks empty mandatory fields, `type="email"` checks for `@` format, and `minlength` checks minimum text length (`2` for full name, `10` for the message) — all handled by the browser without JavaScript.
- **Sending:** Once valid, `action="mailto:winners@gmail.com"` with `method="post"` and `enctype="text/plain"` opens the visitor's email application with their answers formatted as plain text ready to send.
- **Radio vs checkbox:** The four *I am a* radios share `name="Sender_Type"`, so **only one** can be picked; the interest checkboxes allow **multiple** selections and each has its own `name` (`Interest_Web_Design`, `Interest_Group_Study`, `Interest_Project_Collaboration`, `Interest_Tech_Events`) so every ticked topic submits as a clear readable line without duplicate-name warnings.
- **GET comparison:** The *Quick Feedback* form uses `method="get"` on `contact.html`, so submitting appends `?heard_from=Classmate` to the address bar — a live visual contrast with `post`.

### 4.4 Embedded Frame (`<iframe>`)
`<iframe src="timetable.html" title="Winners Weekly Study Timetable" width="700" height="380"></iframe>` creates a window inside `contact.html` that displays another complete HTML page. We frame our own local page so it works reliably even offline; `title` names the frame for screen readers.

### 4.5 Responsive Inline CSS (Phone, Tablet & Desktop)
- **Inline `style` attributes** set the visual theme (navy `#16294d` / blue `#0b57a4`, white cards, soft `#eef2f7` page background), fluid widths (`width:100%`, `max-width`) and scalable spacing/headings via `clamp()`.
- **In-page `<style>` blocks** add what inline attributes cannot: `@media (max-width:700px)` / `640px` / `520px` breakpoints, `:focus-visible` outlines, `box-sizing:border-box`, zebra table rows, flex-wrapping `.site-nav` & `.choice-list`, `.facts-grid` stacking under `520px`, and desktop-only portrait floating inside `display:flow-root` member cards.
- **Tables stay semantic:** both tables keep `border`, `cellpadding`, `cellspacing`, `scope` and `colspan="5"`; `.table-wrap` (`overflow-x:auto`) adds smooth sideways scrolling with a small swipe hint on narrow screens.
- **Forms & frame never overflow:** `fieldset` uses `min-width:0`, inputs/selects/textarea use `width:100%` with `box-sizing:border-box`, buttons keep `≥44px` tap height, and `.timetable-frame` scales to `width:100%` (`timetable.html` responds to the frame's own width).

---

## 5. Where Every CAT 2 Requirement Is Demonstrated

| CAT 2 Requirement | Tags / Attributes Used | Where to Show It |
| :--- | :--- | :--- |
| **At least 3 HTML pages** (`index`, `about`, `contact`) | `<!DOCTYPE html>`, `<html lang="en">`, `<head>`, `<meta>`, `<title>`, `<body>` | 4 pages: `index.html`, `about.html`, `contact.html`, `timetable.html` |
| **Headings** | `<h1>` (4 — one per page), `<h2>` (10), `<h3>` (16), `<h4>` (16), `<h5>` (3), `<h6>` (3) | Page titles → section titles → subsections/member names → *About Me* / *Skills* → footer *Quick Links* & unit note |
| **Lists** | `<ul>` (18), `<ol>` (2), `<li>` (66), nested `<ul>`, `<dl>` / `<dt>` / `<dd>` (1) | Home: `<dl>` facts & `<ul>` activities; About: `<ol>` goals, nested values, skills lists; Contact: `<ol>` member emails & `<ul>` interests |
| **Tables** | `<table border cellpadding cellspacing>` (2), `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th scope>`, `<td>`, `colspan="5"` | Home: 6-column Membership Directory (photos + details + `colspan="5"` total row); `timetable.html`: study schedule |
| **Forms** | `<form action method enctype>` (2), `<fieldset>`, `<legend>`, `<label for>`, `<input>` (12: text/email/tel/radio/checkbox), `<select>` (2), `<optgroup>`, `<option>`, `<textarea>`, `<button>` (3), `required`, `minlength` | Contact: main message form (`post` to `winners@gmail.com`) + Quick Feedback form (`get`) |
| **Frame** | `<iframe src title width height>` (1) | Contact → *Our Weekly Study Timetable* loads `timetable.html` |
| **Images** | `<img src alt width>` (**17 total**), `<figure>`, `<figcaption>` | Home: 1 group photo (`group.jpg`, `700`px) + 8 member thumbnails (`70`px); About: 8 member portraits (`180`px) |
| **Links** | `<a href>`: internal, same-page `#id`, cross-page `about.html#memberX`, `mailto:`, `tel:`, external `target="_blank" rel="noopener noreferrer"`, new-tab frame link | Top menu, *View Profile* links, jump menu & *Back to top*, member emails, phone link, learning resources, timetable in new tab |
| **Responsive inline CSS** | `style="…"` on **176** elements + in-page `<style>` (`@media (max-width:700px)`, `clamp()`, flex/grid, `.table-wrap`, `max-width:100%`) | All 4 pages: fluid photos & `<iframe>`, wrapping pill menu & option chips, full-width form controls, sideways-scrolling tables on phones |

---

## 6. Plain-English Tag Glossary (If Asked During the Demo)

| Group | Tags | Simple explanation in our project |
| :--- | :--- | :--- |
| **Document setup** | `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<body>` | Declares HTML5; `<head>` stores invisible settings (UTF-8 characters, mobile viewport, description, tab title); `<body>` holds everything visible. |
| **Page landmarks** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>` | Give meaning to page regions: top banner, menu, main content, topic sections, standalone member profiles, side feedback box, footer, and contact info. |
| **Text** | `<h1>`–`<h6>`, `<p>`, `<strong>`, `<blockquote>`, `<small>`, `<br>`, `<hr>` | Six heading levels (one `<h1>` per page), paragraphs, important bold text, mission quote, fine print under the form, line breaks and horizontal dividers. |
| **Lists** | `<ul>`, `<ol>`, `<li>`, `<dl>`, `<dt>`, `<dd>` | Bullets, numbered lists, list items, and term–description pairs (*Group at a Glance*). |
| **Tables** | `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>` | Rows and columns of data; `border="1"` shows grid lines, `cellpadding` adds inner spacing, `cellspacing="0"` joins borders, `scope` links headers to rows/columns, `colspan="5"` merges five of the six columns in the totals row. |
| **Media & links** | `<img>`, `<figure>`, `<figcaption>`, `<a>` | Local images with `alt` text and proportional `width` (`700` group, `70` thumbnails, `180` portraits); figure with caption for `group.jpg`; anchors for pages, `#id` jumps, `mailto:`, `tel:` and safe new-tab external links. |
| **Forms** | `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>`, `<select>`, `<optgroup>`, `<option>`, `<textarea>`, `<button>` | Collects and validates visitor input (`required`, `type="email"`, `minlength`) and groups controls clearly; `id` pairs with `<label for>` while `name` submits the value. |
| **Frame** | `<iframe>` | Displays `timetable.html` inside `contact.html` with an accessible `title`; fluid `width:100%` with `380px` / `420px` responsive height. |
| **Presentation** | `style` attribute, `<style>` in `<head>` | Inline colours, cards and fluid sizes, plus `@media` breakpoints, `:focus-visible` outlines, `.table-wrap` overflow scrolling and `prefers-reduced-motion` support — no external `.css` file or JS. |
| **Entities & comments** | `&amp;`, `&middot;`, `&nbsp;`, `&copy;`, `&mdash;`, `<!-- … -->` | Safely write `&`, `·`, non-breaking spaces, `©`, `—`; developer comments explain what each block does (e.g. `<!-- Profile 1: Joy Akoli — Group Leader (#member1) -->`) without showing on the page. |

---

## 7. Class Presentation Flow — All 8 Members (~8–10 Minutes)

Open **`Group_M_Portfolio/index.html`** in a browser before starting. Each member speaks for about **one minute** and hands over to the next.

| Order | Speaker | Show on screen | What to say |
| :-: | :--- | :--- | :--- |
| **1** | **Member 1 — Joy Akoli** (Group Leader) | `index.html` top + page-source view (`Ctrl+U`) | *"We are Winners, eight Web Technology 1 students. Our CAT 2 project is a four-page digital group portfolio built on semantic HTML5, with inline CSS inside each page for a responsive layout and no JavaScript or external stylesheets. Every page starts with `<!DOCTYPE html>`, separates metadata and the in-page `<style>` block in `<head>` from visible content in `<body>`, and uses exactly one `<h1>`."* |
| **2** | **Member 2 — Brenda Amondi** (Assistant Leader) | Top menu → click **About** → **Contact** → **Home** | *"We organised each page with semantic HTML5 landmarks: `<header>` for our banner, `<nav>` for the shared menu, `<main>` for unique content, `<section>` for topics, `<article>` for each member profile, `<aside>` for quick feedback, `<footer>` for closing links, and `<address>` for contact details."* |
| **3** | **Member 3 — Rose Nyabuto** (Secretary) | `about.html` — Mission, jump menu, one profile, footer | *"Our headings run in order from `<h1>` down to `<h6>`: `<h2>` for sections, `<h3>` for subsections and member names, `<h4>` for About Me and Skills, and `<h5>`–`<h6>` in the footer. Our mission uses `<blockquote>`, details use `<br>`, profiles are separated by `<hr>`, and entities like `&amp;` display reserved characters safely."* |
| **4** | **Member 4 — Samuel Ogachi** (Treasurer) | Home *Group at a Glance* → About *Goals* & *Core Values* | *"We demonstrate all main list types: a description list `<dl>` of `<dt>` terms and `<dd>` descriptions for group facts, an ordered list `<ol>` for our four goals, unordered lists `<ul>` for activities and skills, and nested `<ul>` lists inside `<li>` items for our core values."* |
| **5** | **Member 5 — Albert Wekesa** (Technical Lead) | Home Membership Directory + `timetable.html` | *"For tabular data we use `<table>` with `border="1"`, `cellpadding="8"` and `cellspacing="0"`, enhanced with collapsed borders, styled headers and a `.table-wrap` container so all six columns swipe sideways on a phone instead of overflowing the page. Our Membership Directory has a `<caption>` and `<thead>`, `<tbody>` and `<tfoot>` groups; `<th scope="col">` labels its six columns and `scope="row"` labels each member number. In the footer, `colspan="5"` merges five columns for Total Members and the sixth cell holds 8. Our study timetable is a second table."* |
| **6** | **Member 6 (Humphrey Amuko)** (Media Lead) | Home group photo + thumbnails → *View Profile* → `mailto:` & W3Schools links | *"Our homepage shows one group photo inside `<figure>` and `<figcaption>` from `images/group.jpg`, plus member portraits that are reused in the directory at width 70 and on About at width 180; inline `max-width:100%` and `height:auto` keep them proportional on any screen size. All 17 images have `alt` text. For links we use internal pages, same-page `#top` and `#member` anchors, cross-page `about.html#memberX` View Profile links, `mailto:`, `tel:`, and external learning links opened safely with `target="_blank"` and `rel='noopener noreferrer'`."* |
| **7** | **Member 7 — Beldine Akoth** (Research Coordinator) | Contact form structure + **Quick Feedback** GET demo | *"Our contact form groups fields with `<fieldset>` and `<legend>` and connects labels to inputs using `for` and `id`, while `name` submits each value. It uses `method="post"` so message details are not placed in the URL. By contrast, our Quick Feedback form uses `method="get"` — when I submit it, notice `?heard_from=…` appear in the address bar."* |
| **8** | **Member 8 (Alfred Nyongesa)** (Welfare Lead) | Live form validation + `<iframe>` timetable → close | *"The browser validates our form natively: clicking Send with empty fields triggers `required`, `type="email"` checks email format, and `minlength` checks text length; valid entries open an email draft via `mailto:`. Radios share one `name` for a single choice while checkboxes allow several. Finally, `<iframe src="timetable.html">` embeds our fourth page right inside Contact. Thank you — we welcome your questions."* |

---

## 8. Quick Class Q&A (Short Answers)

**Q1. How is CSS included, and why no JavaScript or external stylesheet?**  
All structure, meaning, links, tables, native validation and framing are still pure HTML5. Styling is written directly in each page — `style="…"` attributes for colours, spacing and fluid widths, plus one small `<style>` block in `<head>` for `@media` breakpoints and focus/hover states — so the site is responsive on phones and desktops with zero external files or build steps. JavaScript is unnecessary because HTML5 validation, `mailto:` forms and `<iframe>` already work natively.

**Q2. Difference between `<head>` and `<header>`?**  
`<head>` holds invisible page metadata (charset, viewport, description, `<title>`). `<header>` is visible content inside `<body>` containing our title and menu.

**Q3. What are void elements? Give examples from our site.**  
Void elements have no closing tag: `<meta>`, `<img>`, `<input>`, `<br>` and `<hr>`.

**Q4. Difference between `id` and `name` in the form?**  
`id` uniquely identifies a control for `<label for="…">` and anchors; `name` is the key sent when the form is submitted (and groups radio buttons).

**Q5. Radio buttons vs checkboxes?**  
Radios sharing `name="Sender_Type"` allow **one** choice; checkboxes allow **multiple** choices (each of ours has a distinct `name` such as `Interest_Web_Design` so submissions and validators stay unambiguous).

**Q6. `GET` vs `POST` in our two forms?**  
`GET` appends answers to the URL (`contact.html?heard_from=Classmate`) — visible and bookmarkable. `POST` sends data in the request body instead of the URL — used for our contact message.

**Q7. How does the contact form send without a server?**  
HTML5 attributes (`required`, `type="email"`, `minlength`) validate first; then `action="mailto:…"` with `enctype="text/plain"` opens the user's email app with the form answers ready to send.

**Q8. What do `<th scope>` and `colspan` do in our directory table?**  
`scope="col"` / `scope="row"` associates header cells with their column or row for accessibility; `colspan="5"` merges five of the six columns into one *Total Members* footer cell, with the sixth cell holding **8**.

**Q9. How are the group photo and member photos managed?**  
`images/group.jpg` holds the single homepage group picture; each member has their own `.jpg` file in `images/` that is referenced by both the homepage directory thumbnail and their About portrait. Overwriting a file with the same name updates its picture without editing HTML.

**Q10. Why `<iframe>` instead of `<frameset>`?**  
`<frameset>` and `<frame>` are obsolete in HTML5. `<iframe>` is the modern inline frame, and embedding our own local `timetable.html` with a `title` works accessibly and offline.

---

## 9. 30-Second Closing Summary

> "In summary, Winners's portfolio meets every CAT 2 requirement using clean, semantic HTML5: four linked pages, logical `<h1>`–`<h6>` headings, four kinds of lists, two well-structured tables including our six-column member directory, two working forms with native validation, an embedded study-timetable `<iframe>`, and a group photo plus member portraits with internal, anchor, email, phone and external links — styled responsively with inline CSS so images, tables, forms and the timetable adapt from phone to desktop, all running directly in the browser with no external dependencies."
