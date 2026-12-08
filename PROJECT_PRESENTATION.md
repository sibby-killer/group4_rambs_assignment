# Group M Digital Portfolio — Project Explanation (Members & Class)

**Unit:** Web Technology 1 · CAT 2 (*"My Digital Portfolio"*)  
**Institution:** Masinde Muliro University of Science and Technology  
**Group:** Group M — **8 Members**  
**Website folder & hosting:** `Group_M_Portfolio/` — deployed on **Vercel** (Root Directory: `Group_M_Portfolio`; share your Vercel site link)  
**Technology:** **Pure HTML5 only** (4 HTML pages + local `Group_M_Portfolio/images/` folder; no CSS, no JavaScript, no frameworks)

> **Use this one document** to understand the project and present it to the class. It explains what the website does, how each page and feature works, where every CAT 2 requirement is demonstrated, and what each of the 8 members says during the presentation.

---

## 1. What Our Project Is (30-Second Overview)

The **Group M Digital Portfolio** is a four-page website that introduces our group, presents all **eight members**, shares our common technology interests and weekly study timetable, and gives visitors a way to contact us.

We built it entirely with **fundamental HTML5 tags and semantic document structure**, directly answering the CAT 2 brief:
- **Pages:** `index.html`, `about.html`, `contact.html`, plus `timetable.html` (embedded inside `contact.html`).
- **Elements demonstrated:** headings `<h1>`–`<h6>`, lists (`<ul>`, `<ol>`, nested lists, `<dl>`), tables, forms, an inline frame (`<iframe>`), images, and hyperlinks.

Everything runs by simply opening `index.html` in any browser — offline or through our GitHub Pages link above.

---

## 2. Group Members Shown in the Portfolio

| # | Member | Registration Number | Group Role |
| :-: | :--- | :--- | :--- |
| 1 | `[Member 1 Full Name]` | `REG/2026/001` | Group Leader |
| 2 | `[Member 2 Full Name]` | `REG/2026/002` | Assistant Group Leader |
| 3 | `[Member 3 Full Name]` | `REG/2026/003` | Secretary |
| 4 | `[Member 4 Full Name]` | `REG/2026/004` | Treasurer |
| 5 | `[Member 5 Full Name]` | `REG/2026/005` | Technical Lead |
| 6 | **Humphrey Amuko** | `SIT/B/01-60122/2026` | Communications & Media Lead |
| 7 | `[Member 7 Full Name]` | `REG/2026/007` | Research Coordinator |
| 8 | **Alfred Nyongesa** | `BIT/B/01-60173/2026` *(About page: `SIT/B/01-60173/2026` — confirm prefix)* | Social & Welfare Coordinator |

---

## 3. The Four Pages & How They Connect

```text
                 ┌───────────────────────────┐
                 │        index.html         │
                 │         (Home)            │
                 └──────┬─────────────┬──────┘
       top menu on      │             │ 8 photo tiles + "View Profile"
       all main pages   │             │ (about.html#member1 … #member8)
        ┌───────────────┘             ▼
        ▼                  ┌───────────────────────────┐
┌──────────────────────┐   │        about.html         │
│    contact.html      │◄─►│ (About Us & 8 Profiles)   │
│ (Contact/Interests)  │   └───────────────────────────┘
└──────────┬───────────┘
           │ <iframe src="timetable.html">
           ▼
┌───────────────────────────────────────┐
│           timetable.html              │
│ (Study timetable shown INSIDE contact)│
└───────────────────────────────────────┘
```

### 3.1 `index.html` — Homepage
- **Header & navigation (`<header>`, `<nav>`):** Page `<h1>`, unit and university name, and links to Home, About Us & Members, and Contact & Interests.
- **Welcome (`<section id="welcome">`):** Short introduction to who Group M is and what brings us together.
- **Auto-updating group photo wall (`<figure>` + `<table>`):** A 4 × 2 grid showing all **8 member photos** (`images/member1.jpg` … `images/member8.jpg`). Each photo is an **image link** (`<a href="about.html#memberX"><img …></a>`) that jumps straight to that member's profile on the About page.
- **Group at a Glance (`<dl>`, `<dt>`, `<dd>`):** Key facts — unit, group name, 8 members, lecturer, institution and location.
- **Membership Directory (`<table>` with `<thead>`, `<tbody>`, `<tfoot>`, `scope`, `colspan="4"`):** Lists every member's number, name, registration number, role and *View Profile* link, ending with a *Total Members: 8* summary row.
- **Group Activities (`<ul>`):** What we do together — peer learning, assignments, sharing opportunities and mentoring.

### 3.2 `about.html` — About Group M & Member Profiles
- **Who We Are:** Group introduction paragraph.
- **Our Mission (`<blockquote>`):** Quoted mission statement.
- **Our Goals (`<ol>`):** Four numbered academic and career goals in priority order.
- **Our Core Values (nested `<ul>`):** Teamwork, Integrity and Continuous Learning, each with two sub-points (`<ul>` inside `<li>`).
- **Member jump menu:** Same-page anchor links `1`–`8` (`href="#member1"` … `#member8`).
- **Eight individual profiles (`<article id="member1">` … `id="member8"`):** Each profile has:
  - `<h3>` member name and `<img>` portrait (`width="180"`, descriptive `alt` text)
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
- **Send Us a Message (`<form method="post">`):** Two `<fieldset>` groups (*Your Details* and *Your Message*) with labels, text/email/tel inputs, grouped `<select>` recipient list (`<optgroup>`), radio buttons, checkboxes, subject, `<textarea>`, and **Send** / **Clear** buttons.
- **Quick Feedback (`<aside>` + `<form method="get">`):** Small *How did you hear about Group M?* form that shows its answer in the URL query string.

### 3.4 `timetable.html` — Weekly Study Timetable (Embedded Page)
- A complete standalone HTML5 document with its own `<h1>` and a bordered `<table>` of our Monday, Wednesday, Friday and Saturday study sessions (day, time, activity, venue/platform).
- Displayed **inside `contact.html`** through `<iframe src="timetable.html">`, and also viewable on its own in a new tab.

---

## 4. How the Key Features Work

### 4.1 One Photo Per Member Updates Everywhere Automatically
Each member has **one fixed image slot**: `images/member1.jpg` through `images/member8.jpg`.
- The **homepage group photo wall** (`index.html`) and the **About profile** (`about.html`) both point to that same file.
- When a member replaces their file (for example `images/member6.jpg`), the browser immediately shows the new picture in **both** places — there is **no separate group banner image to redraw or re-edit**.
- Only `width` is set on `<img>`, so the browser keeps each photo's natural height and never stretches it.

### 4.2 Navigation & Anchor Links
- **Internal page links:** `href="about.html"` moves between pages in the same folder.
- **Same-page anchors:** `href="#top"` jumps to `<body id="top">`; `href="#member1"` jumps within `about.html`.
- **Cross-page anchors:** `href="about.html#member1"` opens `about.html` **and** scrolls directly to `<article id="member1">` — used by every homepage photo tile and *View Profile* link.

### 4.3 Contact Form Without a Backend (Pure HTML)
- **Built-in HTML5 validation:** `required` blocks empty mandatory fields, `type="email"` checks for `@` format, and `minlength="10"` requires a meaningful message — all handled by the browser without JavaScript.
- **Sending:** Once valid, `action="mailto:groupm@example.com"` with `method="post"` and `enctype="text/plain"` opens the visitor's email application with their answers formatted as plain text ready to send.
- **Radio vs checkbox:** The four *I am a* radios share `name="Sender_Type"`, so **only one** can be picked; the interest checkboxes (`name="Interest"`) allow **multiple** selections.
- **GET comparison:** The *Quick Feedback* form uses `method="get"` on `contact.html`, so submitting appends `?heard_from=Classmate` to the address bar — a live visual contrast with `post`.

### 4.4 Embedded Frame (`<iframe>`)
`<iframe src="timetable.html" title="Group M Weekly Study Timetable" width="700" height="380"></iframe>` creates a window inside `contact.html` that displays another complete HTML page. We frame our own local page so it works reliably even offline; `title` names the frame for screen readers.

---

## 5. Where Every CAT 2 Requirement Is Demonstrated

| CAT 2 Requirement | Tags / Attributes Used | Where to Show It |
| :--- | :--- | :--- |
| **At least 3 HTML pages** (`index`, `about`, `contact`) | `<!DOCTYPE html>`, `<html lang="en">`, `<head>`, `<meta>`, `<title>`, `<body>` | 4 pages: `index.html`, `about.html`, `contact.html`, `timetable.html` |
| **Headings** | `<h1>` (4 — one per page), `<h2>` (10), `<h3>` (17), `<h4>` (16), `<h5>` (3), `<h6>` (3) | Page titles → section titles → member names → *About Me* / *Skills* → footer *Quick Links* & unit note |
| **Lists** | `<ul>` (18), `<ol>` (2), `<li>`, nested `<ul>`, `<dl>` / `<dt>` / `<dd>` (1) | Home: `<dl>` facts & `<ul>` activities; About: `<ol>` goals, nested values, skills lists; Contact: `<ol>` member emails & `<ul>` interests |
| **Tables** | `<table border cellpadding cellspacing>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th scope>`, `<td>`, `colspan` | Home: 8-photo wall table + Membership Directory (`colspan="4"` total row); `timetable.html`: study schedule |
| **Forms** | `<form action method enctype>`, `<fieldset>`, `<legend>`, `<label for>`, `<input>` (text/email/tel/radio/checkbox), `<select>`, `<optgroup>`, `<option>`, `<textarea>`, `<button>`, `required`, `minlength` | Contact: main message form (`post`) + Quick Feedback form (`get`) |
| **Frame** | `<iframe src title width height>` | Contact → *Our Weekly Study Timetable* loads `timetable.html` |
| **Images** | `<img src alt width>` (16 total), `<figure>`, `<figcaption>` | Home: 8 member photos in the wall; About: 8 member portraits |
| **Links** | `<a href>`: internal, same-page `#id`, cross-page `about.html#memberX`, image links, `mailto:`, `tel:`, external `target="_blank" rel="noopener noreferrer"`, new-tab frame link | Top menu, photo wall tiles, *View Profile*, member emails, phone link, learning resources, *Back to top* |

---

## 6. Plain-English Tag Glossary (If Asked During the Demo)

| Group | Tags | Simple explanation in our project |
| :--- | :--- | :--- |
| **Document setup** | `<!DOCTYPE html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<body>` | Declares HTML5; `<head>` stores invisible settings (UTF-8 characters, mobile viewport, description, tab title); `<body>` holds everything visible. |
| **Page landmarks** | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>` | Give meaning to page regions: top banner, menu, main content, topic sections, standalone member profiles, side feedback box, footer, and contact info. |
| **Text** | `<h1>`–`<h6>`, `<p>`, `<strong>`, `<blockquote>`, `<small>`, `<br>`, `<hr>` | Six heading levels (one `<h1>` per page), paragraphs, important bold text, mission quote, fine print, line breaks and horizontal dividers. |
| **Lists** | `<ul>`, `<ol>`, `<li>`, `<dl>`, `<dt>`, `<dd>` | Bullets, numbered steps, list items, and term–description pairs (*Group at a Glance*). |
| **Tables** | `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>` | Rows and columns of data; `border="1"` shows grid lines, `cellpadding` adds inner spacing, `scope` links headers to rows/columns, `colspan` merges columns in the totals row. |
| **Media & links** | `<img>`, `<figure>`, `<figcaption>`, `<a>` | Local images with `alt` text and proportional `width`; figure with caption; anchors for pages, `#id` jumps, image links, `mailto:`, `tel:` and safe new-tab external links. |
| **Forms** | `<form>`, `<fieldset>`, `<legend>`, `<label>`, `<input>`, `<select>`, `<optgroup>`, `<option>`, `<textarea>`, `<button>` | Collects and validates visitor input (`required`, `type="email"`, `minlength`) and groups controls clearly; `id` pairs with `<label for>` while `name` submits the value. |
| **Frame** | `<iframe>` | Displays `timetable.html` inside `contact.html` with an accessible `title`. |
| **Entities & comments** | `&amp;`, `&middot;`, `&nbsp;`, `&copy;`, `&mdash;`, `<!-- … -->` | Safely write `&`, `·`, non-breaking spaces, `©`, `—`; comments explain code without showing on the page. |

---

## 7. Class Presentation Flow — All 8 Members (~8–10 Minutes)

Open **`index.html`** in a browser before starting. Each member speaks for about **one minute** and hands over to the next.

| Order | Speaker | Show on screen | What to say |
| :-: | :--- | :--- | :--- |
| **1** | **Member 1** (Group Leader) | `index.html` top + brief page-source view (`Ctrl+U`) | *"We are Group M, eight Web Technology 1 students. Our CAT 2 project is a four-page digital group portfolio built purely with HTML5 — no CSS or JavaScript. Every page starts with `<!DOCTYPE html>`, separates invisible metadata in `<head>` from visible content in `<body>`, and uses exactly one `<h1>`."* |
| **2** | **Member 2** (Assistant Leader) | Top menu → click **About** → **Contact** → **Home** | *"We organised each page with semantic HTML5 landmarks: `<header>` for our banner, `<nav>` for the shared menu, `<main>` for unique content, `<section>` for topics, `<article>` for each member profile, `<aside>` for quick feedback, `<footer>` for closing links, and `<address>` for contact details."* |
| **3** | **Member 3** (Secretary) | `about.html` — Mission, jump menu, one profile, footer | *"Our headings run in order from `<h1>` down to `<h6>`: `<h2>` for sections, `<h3>` for member names, `<h4>` for About Me and Skills, and `<h5>`–`<h6>` in the footer. Our mission uses `<blockquote>`, details use `<br>`, profiles are separated by `<hr>`, and entities like `&amp;` display reserved characters safely."* |
| **4** | **Member 4** (Treasurer) | Home *Group at a Glance* → About *Goals* & *Core Values* | *"We demonstrate all main list types: a description list `<dl>` of `<dt>` terms and `<dd>` descriptions for group facts, an ordered list `<ol>` for our four goals, unordered lists `<ul>` for activities and skills, and nested `<ul>` lists inside `<li>` items for our core values."* |
| **5** | **Member 5** (Technical Lead) | Home Membership Directory + `timetable.html` | *"For tabular data we use `<table>` with `border`, `cellpadding` and `cellspacing="0"` so it displays cleanly in pure HTML. Tables have a `<caption>` and `<thead>`, `<tbody>` and `<tfoot>` groups; `<th scope="col">` and `scope="row"` identify headers, and our *Total Members* cell uses `colspan="4"` to span four columns."* |
| **6** | **Member 6 (Humphrey Amuko)** (Media Lead) | Home 8-photo wall → click a photo tile | *"Each member has one local image file, `images/member1.jpg` through `member8.jpg`, with descriptive `alt` text and proportional `width`. Both this homepage wall and the About page load that same file, so updating one photo updates it everywhere automatically. Each tile is an image link to `about.html#memberX`, alongside internal, `mailto:`, `tel:`, and external links secured with `rel='noopener noreferrer'`."* |
| **7** | **Member 7** (Research Coordinator) | Contact form structure + **Quick Feedback** GET demo | *"Our contact form groups fields with `<fieldset>` and `<legend>` and connects labels to inputs using `for` and `id`, while `name` submits each value. It uses `method="post"` so message details are not placed in the URL. By contrast, our Quick Feedback form uses `method="get"` — when I submit it, notice `?heard_from=…` appear in the address bar."* |
| **8** | **Member 8 (Alfred Nyongesa)** (Welfare Lead) | Live form validation + `<iframe>` timetable → close | *"The browser validates our form natively: clicking Send with empty fields triggers `required`, `type="email"` checks email format, and `minlength="10"` checks the message; valid entries open an email draft via `mailto:`. Radios share one `name` for a single choice while checkboxes allow several. Finally, `<iframe src="timetable.html">` embeds our fourth page right inside Contact. Thank you — we welcome your questions."* |

---

## 8. Quick Class Q&A (Short Answers)

**Q1. Why no CSS or JavaScript?**  
The CAT 2 objective is to demonstrate fundamental HTML tags and document structure. Keeping it pure HTML proves that structure, links, tables, images, validation and framing all work natively.

**Q2. Difference between `<head>` and `<header>`?**  
`<head>` holds invisible page metadata (charset, viewport, description, `<title>`). `<header>` is visible content inside `<body>` containing our title and menu.

**Q3. What are void elements? Give examples from our site.**  
Void elements have no closing tag: `<meta>`, `<img>`, `<input>`, `<br>` and `<hr>`.

**Q4. Difference between `id` and `name` in the form?**  
`id` uniquely identifies a control for `<label for="…">` and anchors; `name` is the key sent when the form is submitted (and groups radio buttons).

**Q5. Radio buttons vs checkboxes?**  
Radios sharing `name="Sender_Type"` allow **one** choice; checkboxes (`name="Interest"`) allow **multiple** choices.

**Q6. `GET` vs `POST` in our two forms?**  
`GET` appends answers to the URL (`contact.html?heard_from=Classmate`) — visible and bookmarkable. `POST` sends data in the request body instead of the URL — used for our contact message.

**Q7. How does the contact form send without a server?**  
HTML5 attributes (`required`, `type="email"`, `minlength`) validate first; then `action="mailto:…"` with `enctype="text/plain"` opens the user's email app with the form answers ready to send.

**Q8. What do `<th scope>` and `colspan` do in our tables?**  
`scope="col"` / `scope="row"` associates header cells with their column or row for accessibility; `colspan="4"` merges four columns into one *Total Members* footer cell.

**Q9. How does the group photo stay in sync with member photos?**  
There is no separate composite image: the homepage wall table and each About profile both load the same `images/memberX.jpg` file, so replacing that one file updates both places automatically.

**Q10. Why `<iframe>` instead of `<frameset>`?**  
`<frameset>` and `<frame>` are obsolete in HTML5. `<iframe>` is the modern inline frame, and embedding our own local `timetable.html` with a `title` works accessibly and offline.

---

## 9. 30-Second Closing Summary

> "In summary, Group M's portfolio meets every CAT 2 requirement using clean, semantic HTML5: four linked pages, logical `<h1>`–`<h6>` headings, four kinds of lists, well-structured tables, two working forms with native validation, an embedded study-timetable `<iframe>`, and self-updating local member photos and links — all running directly in the browser with no dependencies."
