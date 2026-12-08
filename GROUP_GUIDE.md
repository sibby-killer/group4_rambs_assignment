# Winners — Teammate Guide & HTML Tag Walkthrough

**Unit:** Web Technology 1 · CAT 2 (*My Digital Portfolio*)  
**Website folder to submit:** `Group_M_Portfolio/` (4 HTML pages with inline CSS + `images/` folder — no external CSS or JS)  
**Purpose of this file:** Show every member what to edit (names, registration numbers, photos) and explain **every HTML tag used in our website and where it appears**, so anyone on the team can explain the code confidently.

> This guide stays **outside** `Group_M_Portfolio/` and is **only for your team**. Submit **only** the `Group_M_Portfolio/` folder once you replace names and photos.
>
> **Hosting (Vercel):** Deployed on **Vercel** from **`Group_M_Portfolio/`** (Vercel **Project Settings → General → Root Directory = `Group_M_Portfolio`**). Keep this folder layout unchanged; merging to `main` redeploys your existing Vercel URL automatically.
>
> **Presenting to the class?** Use the single project-only doc: **[`PROJECT_PRESENTATION.md`](PROJECT_PRESENTATION.md)** (or **`PROJECT_PRESENTATION.docx`**).

---

## Contents

1. [How to Open the Website](#1-how-to-open-the-website)
2. [Editing Names, Registration Numbers & Group Details](#2-editing-names-registration-numbers--group-details)
3. [Adding Real Photos (`Group_M_Portfolio/images/` Folder)](#3-adding-real-photos-group_m_portfolioimages-folder)
4. [What Each Page Contains & How Pages Link Together](#4-what-each-page-contains--how-pages-link-together)
5. [Every HTML Tag Used in Our Website (Grouped into 8 Lessons)](#5-every-html-tag-used-in-our-website-grouped-into-8-lessons)
6. [Dividing the Explanation Among All 8 Members](#6-dividing-the-explanation-among-all-8-members)
7. [Common Lecturer Questions & Answers](#7-common-lecturer-questions--answers)
8. [Final Checklist Before Submission](#8-final-checklist-before-submission)

---

## 1. How to Open the Website

Everything in the repository is organised like this:

```text
group4_rambs_assignment/
├── Group_M_Portfolio/          # ✅ SUBMIT ONLY THIS FOLDER (complete HTML website + inline CSS)
│   ├── index.html              # Homepage
│   ├── about.html              # About Winners & 8 member profiles
│   ├── contact.html            # Contacts, interests, iframe timetable & forms
│   ├── timetable.html          # Study timetable page embedded in contact.html
│   ├── README.md               # Brief submission overview + all 8 names & reg numbers
│   └── images/                 # group.jpg + member1.jpg … Alfred.jpg
├── README.md                   # Short repo overview (do NOT submit)
├── PROJECT_PRESENTATION.md     # Project-only explanation for members & class (do NOT submit)
├── PROJECT_PRESENTATION.docx   # Word copy of the project presentation doc (do NOT submit)
├── GROUP_GUIDE.md              # This teammate guide (do NOT submit)
├── Group_M_Member_Guide.docx   # Word copy of this guide for WhatsApp (do NOT submit)
└── Web Design Assignment.docx  # Original CAT 2 brief (do NOT submit)
```

- **To view:** Open `Group_M_Portfolio/` and double-click **`index.html`**. It opens in Chrome, Edge, Firefox or Safari. No internet or installation is needed.
- **To edit:** Open the `.html` files inside `Group_M_Portfolio/` in **VS Code**, **Notepad++**, **Sublime Text**, or Windows **Notepad**. Edit text between tags, save (`Ctrl + S`), then refresh the browser (`F5` or `Ctrl + F5`).
- **Important:** Keep all 4 `.html` files together inside `Group_M_Portfolio/`, and keep all photos inside `Group_M_Portfolio/images/`. Do not rename the HTML files because the menu links point to those exact names.

---

## 2. Editing Names, Registration Numbers & Group Details

The fastest way is **Find and Replace** in VS Code:
1. Open the **`Group_M_Portfolio/`** folder in VS Code.
2. Press **`Ctrl + Shift + H`** (Replace in Files).
3. Type the placeholder in **Find**, type the real detail in **Replace**, and click **Replace All**.

### 2.1 Member Placeholders (Do This for Members 1 to 8)

| Member | Find (Name) | Find (Reg. No.) | Find (Email) | Default Group Role (editable) |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Already set: **Joy Akoli** | `SIT/B/01-04413/2025` | `member1@example.com` *(update email)* | Group Leader |
| 2 | Already set: **Brenda Amondi** | `SIT/B/01-04458/2025` | `member2@example.com` *(update email)* | Assistant Group Leader |
| 3 | Already set: **Rose Nyabuto** | `SIT/B/01-60099/2026` *(confirm vs `01-60100`)* | `member3@example.com` *(update email)* | Secretary |
| 4 | Already set: **Samuel Ogachi** | `SIT/B/01-60213/2026` | `member4@example.com` *(update email)* | Treasurer |
| 5 | Already set: **Albert Wekesa** | `SIT/B/01-60123/2026` | `albertnamasaka73@gmail.com` | Technical Lead |
| 6 | Already set: **Humphrey Amuko** | `SIT/B/01-60122/2026` | `humphreybruton9@gmail.com` | Communications & Media Lead |
| 7 | Already set: **Beldine Akoth** | `[Confirm Reg No.]` *(awaiting her number)* | `member7@example.com` *(update email)* | Research Coordinator |
| 8 | Already set: **Alfred Nyongesa** | `BIT/B/01-60173/2026` *(About: `SIT/B/01-60173/2026` — confirm)* | `alfred.dev8@gmail.com` | Social & Welfare Coordinator |

All **8 member names** are filled across Home, About and Contact, and no two members share a registration number. Still update personal emails (`member1`–`member4`, `member7@example.com`), `[Degree Programme]`, bios/skills, fill Beldine's `[Confirm Reg No.]`, and confirm Rose's (`01-60099` vs `01-60100`) and Alfred's (`BIT/` vs `SIT/`) registration numbers.

### 2.2 Personal Bios & Skills (`about.html`)

Each member's profile is marked with a short developer comment in `about.html`:
- Search **`<!-- Profile 1:`** (`id="member1"`) through **`<!-- Profile 8:`** (`id="member8"`), around lines 144–320. Comments describe what each block does (no `EDIT:` prompts remain in the site code).
- Inside your `<article>` block you can personalise:
  - `[Degree Programme]` → e.g. `BSc. Computer Science`
  - Group Role (if your group uses different titles)
  - `<h4>About Me</h4>` paragraph (2–3 sentences about yourself)
  - `<h4>Skills &amp; Interests</h4>` bullet points (`<li>` items)
- **Do NOT change `id="member1"` … `id="member8"`** — the homepage's *View Profile* buttons use those IDs to jump to your profile.

### 2.3 Group-Wide Details

| Placeholder | Where it appears | Replace with |
| :--- | :--- | :--- |
| `Masinde Muliro University of Science and Technology` | Header of `index.html`, `about.html`, `contact.html`; group facts on `index.html`; `address` on `contact.html` | Your university/college name |
| `Dr.Rambim` | `index.html` (*Group at a Glance*) | Already entered; adjust spacing/title if your lecturer prefers |
| `winners@gmail.com` | `contact.html` (`mailto:` link, form `action`, Whole Group option) | Set as the **test group email**; replace only if you get an official group inbox |
| `+254 710 101 010` / `tel:+254710101010` | `contact.html` (`<address>`) | Normalized from `+25471010101010` (extra `10`); confirm the real phone (`tel:` has no spaces, 9 digits after `+254`) |
| Timetable days/times/venues | `timetable.html` | Your real group study times (optional) |
| `Winners` | All pages + `Group_M_Portfolio/README.md` | Official group name (folder stays `Group_M_Portfolio/` for Vercel) |

---

## 3. Adding Real Photos (`Group_M_Portfolio/images/` Folder)

The HTML already points to `.jpg` files inside `Group_M_Portfolio/images/`. **You do NOT need to edit any `<img>` code** — just overwrite the files with real photos using the **exact same file names**. Members 1–4, Member 7 (`member7.jpg`, Ochaco Uraraka stand-in) and `group.jpg` currently contain anime stand-in images you can overwrite anytime; Albert (`albert.jpg`), Humphrey (`Spydah.jpg`) and Alfred (`Alfred.jpg`) already use their real photos.

### 3.1 Exact File Names to Use

| Photo | Save inside `Group_M_Portfolio/images/` as | Where it shows on the site |
| :--- | :--- | :--- |
| Group photo (all 8 of you) | **`group.jpg`** | Homepage (`index.html`) |
| Member 1 headshot | **`member1.jpg`** | Homepage table + About profile 1 |
| Member 2 headshot | **`member2.jpg`** | Homepage table + About profile 2 |
| Member 3 headshot | **`member3.jpg`** | Homepage table + About profile 3 |
| Member 4 headshot | **`member4.jpg`** | Homepage table + About profile 4 |
| Member 5 headshot | **`albert.jpg`** *(Albert's real photo already here)* | Homepage table + About profile 5 |
| Member 6 headshot | **`Spydah.jpg`** | Homepage table + About profile 6 |
| Member 7 headshot | **`member7.jpg`** | Homepage table + About profile 7 |
| Member 8 headshot | **`Alfred.jpg`** | Homepage table + About profile 8 |

### 3.2 Photo Rules So Nothing Breaks

1. **Use lowercase `.jpg`:** `member1.jpg` works; `Member1.JPG` or `member1.png` will **not** match `src="images/member1.jpg"`.
   - If your phone saves `.png`, `.jpeg` or `.heic`: open the photo in **Paint** (Windows) or **Preview/Photos**, choose **Save As / Export → JPEG (`.jpg`)**, and type the exact name above. On WhatsApp/Web, any free *"PNG/HEIC to JPG converter"* also works.
   - In Windows File Explorer, turn on **View → File name extensions** so you don't accidentally name a file `member1.jpg.png`.
2. **Confirm overwrite:** When copying into `Group_M_Portfolio/images/`, choose **Replace the file in the destination**.
3. **Orientation & size:** Portrait or square headshots look best for members; landscape looks best for `group.jpg`. Only `width` is set in the HTML, so the browser keeps your photo's natural proportions (no stretching). Resize very large phone photos to around 800–1200 px wide so pages load fast.
4. **Refresh:** Press `Ctrl + F5` in the browser after replacing a photo to bypass the cached placeholder.

---

## 4. What Each Page Contains & How Pages Link Together

```text
index.html (Home)  ◄─── top menu on every main page ───►  about.html (About Us & Members)
       │                                                   ▲
       │ "View Profile" links (about.html#member1 … #member8)
       └───────────────────────────────────────────────────┘
       ▲
       │  top menu
       ▼
contact.html (Contact & Interests)
       │
       │ <iframe src="timetable.html">
       ▼
timetable.html (Weekly Study Timetable — shown INSIDE contact.html)
```

| Page | Sections on the page | Main HTML requirements demonstrated |
| :--- | :--- | :--- |
| **`index.html`** | Header & nav; Welcome + group `<figure>` photo; Group at a Glance (`<dl>`); Membership Directory table (8 rows + photos); Group Activities (`<ul>`); Footer | Document structure, `h1`–`h3`, `h5`–`h6`, image, description list, unordered list, full table (`thead`/`tbody`/`tfoot`/`colspan`), internal & cross-page anchor links |
| **`about.html`** | Who We Are; Mission (`<blockquote>`); Goals (`<ol>`); Core Values (nested `<ul>`); 8 member `<article>` profiles with photos, bios, skills & emails; Footer | Blockquote, ordered list, nested list, `<article>` + `id` anchors, `h3`/`h4`, `<br>`, `<hr>`, `mailto:` links |
| **`contact.html`** | `<address>` contact block; member email `<ol>`; Shared Interests `<ul>`; External learning links; `<iframe>` timetable; Main contact `<form>`; Quick Feedback `<form>` | `address`, external links (`target="_blank"`), `<iframe>`, forms (`post` and `get`), `fieldset`, `legend`, `label`, all input types, `select`/`optgroup`, `textarea`, `button`, `<aside>` |
| **`timetable.html`** | Study Timetable table + links | Standalone HTML page embedded via `<iframe>`, second `<table>` example |

---

## 5. Every HTML Tag Used in Our Website (Grouped into 8 Lessons)

### Lesson 1 — Document Structure & Metadata

Every HTML page (`index.html`, `about.html`, `contact.html`, `timetable.html`) uses this skeleton:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Winners digital portfolio — Web Technology 1 group website.">
  <title>Winners | Home</title>
</head>
<body id="top">
  <!-- visible page content goes here -->
</body>
</html>
```

| Tag / Syntax | What it does | Where we use it |
| :--- | :--- | :--- |
| `<!DOCTYPE html>` | Declares that the file is written in **HTML5** (not a tag — a document type declaration). | Line 1 of all 4 pages |
| `<html lang="en">` … `</html>` | Root element wrapping the whole document; `lang="en"` tells browsers/screen readers the language is English. | Lines 2 to end of every page |
| `<head>` … `</head>` | Holds **invisible metadata** about the page (nothing here renders in the page body except `<title>` on the browser tab). | Top of all 4 pages |
| `<meta charset="UTF-8">` | Sets character encoding so symbols like `©`, `—`, `·` and international characters display properly. Void tag (no closing tag). | `<head>` of all 4 pages |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | Makes the page match phone screen width instead of shrinking desktop width on mobile. | `<head>` of all 4 pages |
| `<meta name="description" content="…">` | Short summary of the page used by search engines. | `<head>` of all 4 pages |
| `<title>` … `</title>` | Sets the text on the **browser tab** and bookmark name (each page has its own title, e.g. `Winners \| Home`). | `<head>` of all 4 pages |
| `<body id="top">` … `</body>` | Contains **everything visible** on the page. `id="top"` is the target for the *Back to top* link. | Every page |
| `<!-- comment -->` | HTML comment — visible only in code, ignored by the browser. | Concise developer notes explaining what each block does, e.g. `<!-- 1. Joy Akoli — Group Leader -->` and `<!-- Profile 1: Joy Akoli — Group Leader (#member1) -->` |

### Lesson 2 — Page Layout / Semantic Sectioning Tags

| Tag | Meaning | Where we use it |
| :--- | :--- | :--- |
| `<header>` | Introductory banner at the top of a page. | Holds `<h1>`, unit/university line, and `<nav>` on `index.html`, `about.html`, `contact.html` |
| `<nav>` | Navigation links block. | Menu bar (`Home \| About Us & Members \| Contact & Interests`) on the 3 main pages |
| `<main>` | The unique primary content of the page (**one `<main>` per page**). | Wraps all page sections between header and footer |
| `<section>` | Thematic grouping of related content with a heading. | `id="welcome"`, `id="group-facts"`, `id="members"`, `id="interests"`, `id="contact-form"`, etc. |
| `<article>` | Standalone, self-contained piece of content. | Each of the 8 member profiles on `about.html` (`<article id="member1">` … `id="member8"`) |
| `<aside>` | Secondary/side content related to the page. | *Quick Feedback* box at the bottom of `contact.html` (line ~160) |
| `<footer>` | Closing section of a page. | Quick links, `<h6>` unit line, copyright and *Back to top* on the 3 main pages |
| `<address>` | Contact information for the owner/group (italic by default). | Group email, phone, location and hours on `contact.html` (line ~28) |

**Why semantic tags matter:** Instead of meaningless boxes everywhere, tags like `<nav>` and `<article>` describe the **purpose** of content to search engines and screen readers.

### Lesson 3 — Headings, Paragraphs & Text Formatting

| Tag | Count in our site | How we use it |
| :--- | :-: | :--- |
| `<h1>` | 4 (**1 per page**) | Main page title: *Winners Digital Portfolio*, *About Winners*, *Contact Winners & Our Interests*, *Winners Study Timetable* |
| `<h2>` | 10 | Major section titles: *Welcome to Winners*, *Our Members*, *Meet Our Members*, *Send Us a Message*, etc. |
| `<h3>` | 16 | Subsections and member names (*Our Mission*, *Membership Directory*, *1. Joy Akoli*) |
| `<h4>` | 16 | Sub-headings inside each member profile: *About Me* and *Skills & Interests* |
| `<h5>` | 3 | Footer heading: *Quick Links* |
| `<h6>` | 3 | Smallest heading: *Web Technology 1 · Winners Portfolio* in the footer |
| `<p>` | 45 | Paragraphs of text (welcome text, bios, instructions) |
| `<strong>` | many | Marks important text in bold (`<strong>Winners</strong>`, `<strong>Registration Number:</strong>`) |
| `<blockquote>` | 1 | Indented quotation for our **Mission** statement on `about.html` (line ~34) |
| `<small>` | 1 | Fine-print note under the contact form explaining that Send opens the email app |
| `<br>` | many | Single line break inside member details (`Reg No` / `Role` / `Programme` / `Email`) and between form fields. Void tag. |
| `<hr>` | many | Horizontal rule separating header, sections, and member profiles. Void tag. |

**HTML character entities used:** `&amp;` (`&`), `&middot;` (`·`), `&nbsp;` (non-breaking space, keeps menu separators/phone number together), `&mdash;` (`—`), `&ndash;` (`–`), `&quot;` (`"`), `&copy;` (`©`), and `&lt;` / `&gt;` (`<` / `>` when writing tags as text).

### Lesson 4 — Lists (Unordered, Ordered, Nested & Description)

| Tag | How it works | Exact example in our site |
| :--- | :--- | :--- |
| `<ul>` + `<li>` | **Unordered (bulleted) list** — order does not matter. | Group Activities on `index.html`; Core Values, member Skills & Interests on `about.html`; Shared Interests & Footer Quick Links |
| `<ol>` + `<li>` | **Ordered (numbered) list** — sequence/priority matters. | *Our Goals* on `about.html` (line ~41); *Contact a Member Directly* (1–8) on `contact.html` (line ~37) |
| **Nested `<ul>`** | A `<ul>` placed **inside an `<li>`** creates sub-bullets. | *Our Core Values* on `about.html` (lines ~50–72): Teamwork, Integrity and Continuous Learning each have 2 sub-bullets |
| `<dl>`, `<dt>`, `<dd>` | **Description list**: `<dt>` = term (bold label), `<dd>` = description (indented). | *Group at a Glance* on `index.html` (lines ~44–60): Course, Group Name, Members, Lecturer, Institution, Location |

```html
<!-- Nested list rule: inner <ul> goes INSIDE <li> before </li> -->
<ul>
  <li>
    <strong>Teamwork</strong>
    <ul>
      <li>Every member's idea is heard and respected.</li>
    </ul>
  </li>
</ul>
```

### Lesson 5 — Tables

We have **two tables**: the Membership Directory on `index.html` (line ~69) and the Study Timetable on `timetable.html` (line ~16).

```html
<table border="1" cellpadding="8" cellspacing="0">
  <caption><strong>Winners Membership List</strong></caption>
  <thead>
    <tr>
      <th scope="col">Photo</th>
      <th scope="col">#</th>
      <th scope="col">Full Name</th>
      ...
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><img src="images/member1.jpg" alt="Photo of Member 1" width="70"></td>
      <th scope="row">1</th>
      <td>Joy Akoli</td>
      <td>SIT/B/01-04413/2025</td>
      ...
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="5"><strong>Total Members</strong></td>
      <td><strong>8</strong></td>
    </tr>
  </tfoot>
</table>
```

| Tag / Attribute | Purpose |
| :--- | :--- |
| `<table>` | Container for rows and columns of tabular data. |
| `border="1"` | HTML fallback for visible grid lines; refined by the in-page table styles (`border-collapse: collapse`, subtle `#cbd7e6` cell borders). |
| `cellpadding="8"` / `cellspacing="0"` | `cellpadding` = space **inside** each cell around text; `cellspacing` = gap **between** cells (`0` joins borders). |
| `<caption>` | Accessible title displayed directly above the table. |
| `<thead>` / `<tbody>` / `<tfoot>` | Groups header rows, body data rows, and footer summary row. |
| `<tr>` | Table row. |
| `<th>` | Header cell (bold & centered). `scope="col"` marks a column heading; `scope="row"` marks a row heading (member numbers `1`–`8`, days of the week). |
| `<td>` | Standard data cell. |
| `colspan="5"` | Merges one cell **horizontally across 5 columns** in `<tfoot>` (*Total Members* spans 5 columns + the 6th cell holds `8` = 6 columns total). `rowspan` merges vertically (not needed here, but know it). |

### Lesson 6 — Images & Links

#### A. Images

| Tag | Attributes we use | Where it appears |
| :--- | :--- | :--- |
| `<img>` | `src` (file path), `alt` (alternative text for screen readers / broken images), `width` (HTML width hint: `700` for group photo, `70` for homepage thumbnails, `180` for About profiles) + inline `style` (`max-width:100%; height:auto`) so images shrink fluidly on narrow screens | 17 images total: `images/group.jpg` on Home; `images/member1.jpg` … `Alfred.jpg` on Home and About |
| `<figure>` + `<figcaption>` | Wraps an image together with its visible caption | Group photo on `index.html` (lines ~34–38) |

`<img>` is a **void element** (no `</img>`). Paths like `images/member1.jpg` are **relative paths** — they start from the folder containing `index.html` and look inside `images/`.

#### B. Links (`<a href="…"> … </a>`) — All 7 Types We Use

| Link type | Real example from our code |
| :--- | :--- |
| 1. Internal page link | `<a href="about.html">About Us &amp; Members</a>` (top menu) |
| 2. Same-page anchor link | `<a href="#top">Back to top</a>` → jumps to `<body id="top">`; `<a href="#member1">1</a>` on `about.html` |
| 3. Cross-page anchor link | `<a href="about.html#member1">View Profile</a>` on `index.html` → opens About **and** scrolls to `id="member1"` |
| 4. Email link | `<a href="mailto:member1@example.com">member1@example.com</a>` → opens email app |
| 5. Telephone link | `<a href="tel:+254700000000">+254 700 000 000</a>` → starts a call on phones (no spaces in `tel:`) |
| 6. External link (new tab) | `<a href="https://www.w3schools.com/html/" target="_blank" rel="noopener noreferrer">W3Schools HTML Tutorial</a>` → `target="_blank"` opens a new tab; `rel="noopener noreferrer"` protects our original tab |
| 7. Frame page link (new tab) | `<a href="timetable.html" target="_blank" rel="noopener">Open timetable in a new tab</a>` |

### Lesson 7 — Forms: Structure, Labels & Methods

`contact.html` has **two forms**:
1. **Main Contact Form** (line ~90): `<form action="mailto:winners@gmail.com" method="post" enctype="text/plain">`
2. **Quick Feedback Form** (line ~163): `<form action="contact.html" method="get">`

| Tag / Attribute | What it does in our forms |
| :--- | :--- |
| `<form>` | Wraps all input controls and buttons that are submitted together. |
| `action` | Destination for the data. `mailto:winners@gmail.com` opens the visitor's email app with the answers (pure HTML needs no server); `contact.html` reloads the same page for the GET demo. |
| `method="post"` | Sends form data in the request body — **not visible in the URL**. Used for personal messages. |
| `method="get"` | Appends data to the URL after `?` — submit *Quick Feedback* and watch the address bar become `contact.html?heard_from=Classmate`. |
| `enctype="text/plain"` | Formats a `mailto:` form submission as readable plain text lines (`Full_Name=Jane`) in the email body. |
| `<fieldset>` + `<legend>` | Draws a box around related inputs and captions it: *Your Details* and *Your Message*. |
| `<label for="fullname">` | Names an input. `for="fullname"` matches `<input id="fullname">` so clicking the label focuses the box and screen readers read the label. Wrapping an `<input>` inside `<label>…</label>` (used on our radio/checkbox rows) also links them. |
| `name="…"` | The **key** sent with the form data (e.g. `Email=you@example.com`). Without a `name`, an input's value is not submitted. |

### Lesson 8 — Form Controls, Validation & The Frame (`<iframe>`)

#### A. Input Controls & Validation (`contact.html`)

| Control / Attribute | Example in our code | Behaviour |
| :--- | :--- | :--- |
| `<input type="text">` | Full Name (`required minlength="2" size="40" placeholder="…"`) and Subject | Single-line text |
| `<input type="email">` | Email Address (`required`) | Browser checks for a valid `@` email format |
| `<input type="tel">` | Phone Number (optional) | Telephone field (shows number keypad on phones) |
| `<input type="radio">` | `name="Sender_Type"` (Student / Lecturer / Collaborator / Other) | **Only one** option selectable because all share the same `name`; `checked` pre-selects *Student* |
| `<input type="checkbox">` | `name="Interest_Web_Design"`, `Interest_Group_Study`, `Interest_Project_Collaboration`, `Interest_Tech_Events` | **Multiple** options can be ticked; unique `name`s keep plain-text email output clear and avoid duplicate-name warnings |
| `<select>` + `<optgroup>` + `<option>` | Recipient dropdown grouped into *General* and *Individual Members* (real names, with each member's email in `value`); Quick Feedback dropdown | Drop-down list; `value` is what gets submitted; `selected` sets the default option |
| `<textarea rows="6" cols="50">` | Message (`required minlength="10"`) | Multi-line message box (`rows` = height in lines, `cols` = width in characters); requires closing `</textarea>` |
| `<button type="submit">` | *Send Message* / *Submit* | Validates required fields, then submits the form |
| `<button type="reset">` | *Clear Form* | Clears typed input back to defaults |
| Validation attributes | `required`, `minlength`, `type="email"` | Built-in **HTML5 validation** — no JavaScript needed; browser blocks empty/invalid submissions |
| Helper attributes | `placeholder` (grey hint text), `size` (input width), `checked`, `selected` | Improve usability and defaults |

#### B. Frame (`<iframe>`) — `contact.html` line ~78

```html
<iframe src="timetable.html" title="Winners Weekly Study Timetable" width="700" height="380"></iframe>
```

- **`<iframe>` (inline frame)** displays one complete HTML page (`timetable.html`) **inside another page** (`contact.html`).
- `src` = page to embed; `title` = accessible name for screen readers; `width` / `height` = HTML size hints. In our page, inline `style="width:100%; max-width:100%"` + `.timetable-frame` make the frame fluid (`380px` tall on desktop, `420px` on phones).
- `<iframe>` has a separate closing `</iframe>`.
- Old `<frameset>`/`<frame>` tags are **obsolete in HTML5**; `<iframe>` is the modern frame element.
- We embed our own local `timetable.html` so the frame works offline (many external sites block embedding for security).

---

### Bonus Walkthrough — Inline CSS & Responsive Design (No External `.css`, No JS)

Every page still works from its original semantic HTML tags and attributes. Styling lives **inside each `.html` file** in two places:
1. **Inline `style="…"` attributes** on elements (colours, borders, rounded corners, shadows, spacing with `clamp()`, and fluid widths such as `width:100%; max-width:700px; height:auto`).
2. **One small `<style>` block in `<head>`** for the things a `style="…"` attribute cannot express: `@media` breakpoints, `:hover` / `:focus-visible` states, `box-sizing: border-box`, zebra table rows, flex wrapping, and desktop-only portrait floating.

| Responsive technique | Where it is used | What it prevents on a phone |
| :--- | :--- | :--- |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | `<head>` of all 4 pages | Stops mobile browsers from zooming out to a tiny desktop canvas |
| Fluid container (`max-width:980px; margin:0 auto`) + `clamp()` padding/headings | `<header>`, `<main>`, sections, `<footer>` | Content centres on wide monitors and breathes comfortably on small screens |
| `max-width:100%; height:auto` on `<img>` | `group.jpg` (`700`) and About portraits (`180`) | Images scale down with their container without distortion |
| `.table-wrap { overflow-x:auto; -webkit-overflow-scrolling:touch }` + mobile `min-width` | Home Membership Directory (`620px`) & Study Timetable (`470px`) under `700px` | Keeps all 6 columns and `colspan="5"` intact; table swipes sideways instead of breaking page width |
| `fieldset { min-width:0 }` + `width:100%; max-width:480px` inputs / `max-width:100%` select & textarea | Contact form (`size="40"`, `cols="50"`) | Overrides `<fieldset>`'s default `min-content` width so long inputs never overflow |
| `.site-nav` & `.choice-list` flex wrap + `min-height:42–44px` buttons | Top menu, radio/checkbox chips, form buttons | Tap-friendly targets that wrap onto multiple rows instead of squeezing |
| `.facts-grid` two-column CSS grid → one column under `520px` | Home *Group at a Glance* (`<dl>`) | Labels and values stack cleanly on narrow phones |
| `.profile-card` (`display:flow-root`) + portrait float only `≥641px` | About member `<article>` cards | Side-by-side photo & bio on desktop, stacked card on mobile with no float spill |
| `.timetable-frame` fluid `width:100%`, `380px` → `420px` height under `640px` | Embedded `timetable.html` | Frame fits Contact's width; embedded page applies its own mobile rules inside the frame |

**Do not** delete `width`, `border`, `cellpadding` or `colspan` attributes when editing text/photos — they document the HTML requirements, while CSS only enhances presentation.

---

## 6. Dividing the Explanation Among All 8 Members

Each member learns **one lesson above** and shows where it appears on screen (~1 minute each, ~8–10 minutes total). Ready-to-read speaking lines are in **[`PROJECT_PRESENTATION.md`](PROJECT_PRESENTATION.md)** (Section 7):

| Speaker | Topic to explain | What to show on screen |
| :-: | :--- | :--- |
| **Member 1** | Welcome + **Lesson 1** (Document structure: `DOCTYPE`, `html`, `head`, `meta`, `title`, `body`, comments) | Open `index.html`, then right-click → **View page source** to show `<head>` vs `<body>` |
| **Member 2** | **Lesson 2** (Layout tags: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`) | Click through the top menu; scroll to `<address>` on Contact and `<article>` profiles on About |
| **Member 3** | **Lesson 3** (Headings `h1`–`h6`, `p`, `strong`, `blockquote`, `small`, `br`, `hr`, entities) | Show single `h1` per page, Mission `<blockquote>`, member detail line breaks, footer `h5`/`h6` |
| **Member 4** | **Lesson 4** (Lists: `ul`, `ol`, nested `ul`, `dl`/`dt`/`dd`) | *Group at a Glance* (`dl`) on Home; *Goals* (`ol`) & nested *Core Values* on About |
| **Member 5** | **Lesson 5** (Tables: `table`, `border`, `cellpadding`, `caption`, `thead`/`tbody`/`tfoot`, `th scope`, `td`, `colspan`) | Membership Directory on Home + Study Timetable; point out *Total Members* `colspan="5"` |
| **Member 6** | **Lesson 6** (Images `img`/`figure`/`figcaption` & all 7 link types) | Group photo & thumbnails; click a *View Profile* anchor, a `mailto:` link, and an external W3Schools link |
| **Member 7** | **Lesson 7** (Forms: `form`, `action`, `method` GET vs POST, `enctype`, `fieldset`/`legend`, `label for`/`id`, `name`) | Contact form boxes; submit **Quick Feedback** to show `?heard_from=…` appear in the URL |
| **Member 8** | **Lesson 8** (Input types, radio vs checkbox, `select`/`optgroup`, `textarea`, validation, `<iframe>`) + close | Click *Send Message* on empty form to show `required` validation; fill valid sample & send; scroll inside the timetable `<iframe>` |

---

## 7. Common Lecturer Questions & Answers

**Q1. What is HTML and why is it not a programming language?**  
HTML (*HyperText Markup Language*) structures and labels content with tags. It has no variables, loops or decision logic, so it is a markup language, not a programming language.

**Q2. Difference between `<head>` and `<header>`?**  
`<head>` contains invisible metadata (`charset`, `viewport`, `title`). `<header>` is a visible section inside `<body>` holding our page title and navigation menu.

**Q3. What are void elements? Name four from your code.**  
Void elements have no closing tag and cannot hold child content: `<meta>`, `<img>`, `<br>`, `<hr>`, `<input>`.

**Q4. How many `<h1>` tags are on each page?**  
Exactly one per page — all four pages (`index.html`, `about.html`, `contact.html`, `timetable.html`) have one `<h1>`, with `<h2>`–`<h6>` used for lower levels.

**Q5. Difference between `<ul>`, `<ol>` and `<dl>`?**  
`<ul>` is bulleted (unordered), `<ol>` is numbered (ordered), and `<dl>` pairs terms (`<dt>`) with descriptions (`<dd>`), as in *Group at a Glance*.

**Q6. How do you nest a list correctly?**  
Put the inner `<ul>` or `<ol>` **inside an `<li>`** before closing that `</li>` — shown in *Our Core Values* on `about.html`.

**Q7. Difference between `<th>` and `<td>`? What do `scope` and `colspan` do?**  
`<th>` is a header cell; `<td>` is a data cell. `scope="col"` / `scope="row"` tells screen readers whether a header labels a column or row. `colspan="5"` stretches one cell across five columns (our *Total Members* footer cell).

**Q8. Why are `border`, `cellpadding` and `cellspacing` on `<table>`?**  
`border="1"`, `cellpadding="8"` and `cellspacing="0"` keep the table readable even as plain HTML attributes and show the required table attributes directly in source. On top of them, our inline CSS / `<style>` rules set `border-collapse: collapse`, padding, header colours and zebra rows for a cleaner look, while `.table-wrap` lets wide tables scroll sideways on phones.

**Q9. Difference between `id` and `name` on form inputs?**  
`id` uniquely identifies an element on the page for `<label for="…">` and anchor links. `name` is the key used when form data is submitted (and groups radio buttons).

**Q10. Radio buttons vs checkboxes?**  
Radio buttons sharing `name="Sender_Type"` allow **only one** selection. Checkboxes (`Interest_Web_Design`, `Interest_Group_Study`, etc.) are independent and allow **multiple** selections.

**Q11. `method="get"` vs `method="post"` in your site?**  
`get` appends answers to the URL after `?` (our *Quick Feedback* form shows `?heard_from=Classmate`). `post` sends data in the request body instead of the URL (our main *Contact Form*).

**Q12. How does your contact form work without JavaScript or a backend?**  
HTML5 attributes (`required`, `type="email"`, `minlength`) validate the fields in the browser. Once valid, `action="mailto:winners@gmail.com"` with `enctype="text/plain"` opens the visitor's email client with the form answers ready to send.

**Q13. What is `<iframe>` and why not `<frameset>`?**  
`<iframe>` embeds another HTML document (`timetable.html`) inside a normal page. `<frameset>` and `<frame>` are obsolete in HTML5 because they broke bookmarking and accessibility.

**Q14. Why does every `<img>` have `alt`?**  
`alt` describes the image for screen readers and displays fallback text if the image file is missing or renamed incorrectly.

**Q15. Why use `target="_blank"` with `rel="noopener noreferrer"` on external links?**  
`target="_blank"` opens external sites in a new tab so visitors stay on our portfolio. `rel="noopener noreferrer"` prevents the new tab from accessing or redirecting our original page (`window.opener`) and protects privacy.

---

**Q16. How did you make the site responsive without an external stylesheet or JavaScript?**  
Each page keeps its HTML structure and uses inline `style` attributes for fluid sizing (`width:100%`, `max-width`, `height:auto`, `clamp()`), plus an in-page `<style>` block for `@media` queries: navigation and option chips wrap with flexbox, tables scroll inside `.table-wrap`, form controls fill their fieldsets (`min-width:0`), and the `<iframe>` scales to `width:100%`.

---

## 8. Final Checklist Before Submission

- [x] Group renamed to **Winners** across all 4 pages; `Group_M_Portfolio/README.md` added with brief overview + all 8 names & reg numbers.
- [x] Broken `<title Winners | Home</title>` from `e35d118` fixed to `<title>Winners | Home</title>` (restores rendering; previously swallowed the body and showed a blank page).
- [x] Template `EDIT:` / `MEMBER n START` comments replaced with developer comments explaining what the code does.
- [x] Search `Group_M_Portfolio/*.html` for `[Member` → **0 results** (all 8 names entered).
- [x] Search `Group_M_Portfolio/*.html` for `REG/2026/` → **0 results**; no two members share a reg number.
- [ ] Replace Beldine's `[Confirm Reg No.]` with her real number; confirm Rose (`SIT/B/01-60099/2026` vs `01-60100`).
- [x] `Masinde Muliro University of Science and Technology`, lecturer name, and `winners@gmail.com` (test email) set; `[Degree Programme]` still to personalise.
- [ ] Confirm phone `+254 710 101 010` (`tel:+254710101010`); replace `member1@example.com`–`member4@example.com` and `member7@example.com` in `contact.html` and `about.html`.
- [ ] Real `group.jpg` and `member1.jpg` … `Alfred.jpg` dropped into `Group_M_Portfolio/images/` (lowercase `.jpg`, placeholders overwritten).
- [ ] Open `Group_M_Portfolio/index.html` and click every menu link, all 8 *View Profile* links, and *Back to top*.
- [ ] Scroll `contact.html` to confirm the timetable appears inside the `<iframe>`.
- [x] Responsive layout: fluid images, wrapping menu/chips, `min-width:0` fieldsets, full-width inputs/select/textarea, fluid `<iframe>`, and `.table-wrap` sideways scroll on screens under `700px` (no external `.css` or JS).
- [ ] Test the contact form: empty submit shows validation; valid submit opens email app.
- [ ] Alfred (Member 8) confirms his registration prefix (`BIT/B/01-60173/2026` on Home vs `SIT/B/01-60173/2026` on About) so both pages match.
- [ ] Merge final changes to `main` → confirm your **Vercel** site redeploys from `Group_M_Portfolio/`.
- [ ] Submit **only the `Group_M_Portfolio/` folder** (it holds the 4 `.html` files + `images/`). Right-click `Group_M_Portfolio` → **Send to → Compressed (zipped) folder** if uploading. Keep this guide, `PROJECT_PRESENTATION.*` and `README.md` outside.
