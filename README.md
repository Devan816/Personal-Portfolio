# DEVAN — Personal Portfolio, Resume & Bio-data

A dark cinematic 3D **Personal Portfolio, Resume, and Bio-data** website for **DEVANAGOUDA (DEVAN)** — *DREAM • LEARN • ACHIEVE* — built for the **VTU Web Technology Programming Assignment**.

---

## Project Overview

- **Brand Identity:** `DEVAN` (`DEVANAGOUDA`) — Computer Science Engineering Student | Aspiring Software Developer.
- **Visual Direction:** Deep black (`#080B12`), midnight navy (`#0B1220`), and dark charcoal (`#111827`) surfaces paired with electric blue (`#2563EB`) and neon blue (`#00A3FF`) accents, dark translucent glassmorphism, 3D portrait presentation, unified `Space Grotesk` typography across every page, dark-by-default theme with optional light toggle.
- **Dark-First Design:** Dark theme is strictly the default (never switches to light mode automatically); an optional theme toggle is available.

---

## Key Features

- **Home (`index.html`):**
  - Hero section with large `DEVAN` display heading, `"DREAM • LEARN • ACHIEVE"` tagline, 3D portrait (`images/profile.jpg`) with blue neon glow, floating particles, and **Resume** / **Contact** CTA buttons.
  - **About Me** with portrait thumbnail & verified profile snapshot.
  - **Education** animated vertical timeline (3rd Year B.E. CSE at VTU Hassan; Diploma in Mechanical Engineering at Government Polytechnic, Kushtagi — 2025, 9.35 CGPA; SSLC at Government High School, Koradakera — 2022).
  - **Technical Skills** cards with minimal animated indicators (HTML, CSS, JavaScript Beginner, Microsoft Word, Microsoft Excel).
  - **Featured Projects** interactive showcase for:
    1. *Sakhi – A Multilingual Menstrual Cycle Tracker and PCOS Awareness Screening.*
    2. *3D Visualisation of a Cube.* (includes interactive CSS 3D cube preview)
    3. *Sliding Window Protocol Simulation.* (includes interactive sliding window frame simulation)
    - Each card supports editing technologies and adding optional GitHub / Live Demo links (`localStorage`).
  - **Interests** and **Contact Me** section with direct `mailto:` / `tel:` links, **Copy Email** button, and client-side form validation.
- **Resume (`resume.html`):**
  - Recruiter-friendly and ATS-structured resume with profile photo, career objective, educational timeline, all 3 projects, technical skills, languages, and interests.
  - **Download Resume PDF** & **Print Resume** buttons using an A4 clean white `@media print` layout.
- **Bio-data (`biodata.html`):**
  - Structured Personal Details, Educational Qualifications table, Hobbies and Interests, and Declaration.
  - Editable **Place**, **Date Picker**, and **Signature** controls (**Type Signature**, **Upload Signature Image**, and **Clear / Replace**).

---

## Technologies Used

- **HTML5** (semantic document structure, accessible tables, forms, inputs)
- **CSS3** (custom properties, Flexbox, Grid, glassmorphism, 3D transforms, responsive breakpoints, `@media print`)
- **JavaScript (ES5/ES6 Vanilla JS)** (theme management, clipboard copy, date picker, signature typing/image upload, form validation, print triggers, `localStorage`)
- **jQuery 3.7.1** (animated nav underline, mobile navigation drawer, smooth scrolling, page transitions, scroll reveal, 3D portrait tilt, inline project editors)

---

## Folder Structure

```text
Personal-Portfolio/
│
├── index.html          # Home page
├── resume.html         # Professional Resume (A4 white print ready)
├── biodata.html        # Personal Bio-data with editable Date, Place & Signature
│
├── css/
│   └── style.css       # Dark cinematic 3D design system, responsive & A4 print CSS
│
├── js/
│   └── script.js       # Vanilla JS + jQuery modules
│
├── images/
│   └── profile.jpg     # 3D DEVAN portrait image (plus optional signature uploads)
│
├── assets/             # Static assets directory
├── .nojekyll           # Serves static files directly on GitHub Pages without Jekyll
│
└── README.md           # Documentation & deployment guide
```

---

## How to Run in VS Code

1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select `Personal-Portfolio`.
3. Install the **Live Server** extension (by Ritwick Dey) if not installed.
4. Open `index.html` and click **Go Live** in the bottom-right status bar (or right-click → **Open with Live Server**).
5. Your browser will open `http://127.0.0.1:5500/index.html`.

---

## Mobile Viewing

- Open `index.html` on any Android phone using Chrome:
  - Either visit your hosted **GitHub Pages** URL, or
  - On the same Wi-Fi network, run `python -m http.server 5500` on your PC and visit `http://<your-PC-local-IP>:5500/index.html` from Android Chrome.
- All navigation, buttons, project previews, Resume, and Bio-data tables adapt cleanly to mobile viewports (`360px+`) without horizontal overflow.

---

## How to Deploy Using GitHub Pages

All asset paths (`css/style.css`, `js/script.js`, `images/profile.jpg`) and page links (`index.html`, `resume.html`, `biodata.html`) are strictly relative with exact lowercase filenames, so the site works seamlessly at both root (`https://<your-username>.github.io/`) and repository subpaths (`https://<your-username>.github.io/Personal-Portfolio/`).

### Option A — Deploy via GitHub Web Upload (No Git CLI Required)

1. Sign in at [github.com](https://github.com) and click **New Repository**.
2. Name the repository `Personal-Portfolio`, set visibility to **Public**, and click **Create repository**.
3. Click **uploading an existing file**, drag and drop the entire contents of `Personal-Portfolio` (including `index.html`, `resume.html`, `biodata.html`, `.nojekyll`, `css/`, `js/`, `images/`, `assets/`, and `README.md`), and click **Commit changes**.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
6. Wait 1–2 minutes and refresh **Settings → Pages** to get your live public URL:
   `https://<your-username>.github.io/Personal-Portfolio/`

### Option B — Deploy via Git Command Line

1. Create a public repository named `Personal-Portfolio` on [github.com](https://github.com).
2. Run these commands inside your `Personal-Portfolio` folder:
   ```bash
   git init
   git add .
   git commit -m "DEVAN Personal Portfolio, Resume & Bio-data"
   git branch -M main
   git remote add origin https://github.com/<your-username>/Personal-Portfolio.git
   git push -u origin main
   ```
3. Open **Settings → Pages** in your repository, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Visit `https://<your-username>.github.io/Personal-Portfolio/` once GitHub Actions finishes publishing.

### Post-Deployment Verification Checklist

- Open the live URL on desktop and Android Chrome and confirm `index.html` loads directly in dark mode with the 3D `DEVAN` portrait (`images/profile.jpg`).
- Navigate to **Resume** (`resume.html`) and **Bio-data** (`biodata.html`) and verify all links, icons, and print/PDF views work with zero console `404` errors.
