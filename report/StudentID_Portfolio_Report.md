# Multi-Page Personal Portfolio Website — Analytical Assignment Report

## Cover Page
- **Name:** Md. Niazul Islam Naim
- **Student ID:** [Enter Your DIU Student ID]
- **Batch / Section:** [Enter Batch & Section]
- **Course Teacher:** [Enter Course Teacher Name]
- **Department:** Computer Science & Engineering, Daffodil International University
- **Submission Date:** November 22, 2026
- **Report File Name:** `StudentID_Portfolio.pdf`

---

## 1. Introduction
This report documents the planning, semantic structure, implementation, and testing of an original multi-page personal portfolio website created for **Md. Niazul Islam Naim**, a final-year CSE student at Daffodil International University. Built using HTML5, CSS3/Tailwind CSS, TypeScript/JavaScript, and React multi-page routing, the portfolio showcases my academic history, technical stack, deployed web projects, 3D WebGL engineering, machine learning research, club achievements, and a validated contact form.

---

## 2. Part-A: Planning & Website Structure (2 Marks)

### 2.1 Website Description, Target Audience & Design Choice
The website is a responsive multi-page personal developer portfolio presenting verified education, skills, projects, and contact options. Its target audience includes **software engineering recruiters, technical hiring managers, freelance web clients, and academic collaborators**. I chose a minimal frosted-glass design with clear visual hierarchy, high-contrast typography, light/dark modes, and English/Bangla language switching so reviewers can locate live demos, source code, and credentials quickly without visual clutter.

### 2.2 Sitemap
![Portfolio Website Sitemap](diagrams/sitemap.png)

- Navigation Flow: `Home (/)` → `Journey (/journey)` → `Work (/work)` → `Credentials (/credentials)` → `Contact (/contact)` connected via a shared sticky navigation bar, breadcrumbs, and footer.

### 2.3 Home Page Wireframe
![Home Page Wireframe](diagrams/home_wireframe.png)

### 2.4 Purpose of Each Page
- **Home (`/`):** Introduces my identity, availability badge, role switcher, portrait, 4 quick metrics, 3 focus cards, and overview.
- **Journey (`/journey`):** Summarizes 2023–2026 focus areas (`<ul>`), chronological milestones (`<ol>`), and upcoming technologies.
- **Work (`/work`):** Provides category filtering, 4 featured project cards with case-study modals, and a repositories `<table>`.
- **Credentials (`/credentials`):** Presents technical skills with proficiency ratings, education (`<ol>`), certificates, and club achievements (`<ul>`).
- **Contact (`/contact`):** Shares direct email/phone/social links and a validated contact form.

---

## 3. Part-B: Implementation (2 Marks)

### 3.1 HTML Structure & Core Elements
- **5 Linked Pages:** `/`, `/journey`, `/work`, `/credentials`, and `/contact` sharing a common sticky navigation menu (`Navbar`) and `Footer`.
- **Basic HTML5 Structure (`index.html`):** Includes `<!doctype html>`, `<html>`, `<head>`, `<title>`, and `<body>`.
- **Semantic Elements Used:** Headings (`<h1>`–`<h4>`), paragraphs (`<p>`), ordered lists (`<ol>`), unordered lists (`<ul>`), images (`<img>`), internal routes (`/work`, `#contact`), external links (`https://github.com/Niazul11`), and a repository comparison `<table>`.

### 3.2 Three Code Snippets Explained
1. **`index.html` (HTML5 Document Entry):** Uses `<!doctype html>`, responsive viewport meta tags, and `<title>` so browsers render in standards mode across all screen widths.
2. **`src/components/SelectedWorkSection.tsx` (Repositories `<table>`):** Uses semantic `<thead>`, `<tbody>`, and `<th scope="col">` elements to present GitHub repositories cleanly for comparison and accessibility.
3. **`src/utils/portfolioFilters.ts` (`validateContactForm`):** Validates name length, email syntax via regex, and minimum message length in JavaScript/TypeScript before submission.

### 3.3 Self-Taken Screenshots of Every Page
- `screenshots/01_home.png` — Home (`/`) Hero, Welcome Bar, Portrait & Focus Cards
- `screenshots/02_journey.png` — Journey (`/journey`) Focus Highlights (`<ul>`) & Experience Timeline (`<ol>`)
- `screenshots/03_work_top.png` — Work (`/work`) Category Filters & TECHPULSE / ThreadFlow
- `screenshots/04_work_archive.png` — Work (`/work`) Drop-Tower 3D, Dengue ML & Repository `<table>`
- `screenshots/05_credentials_stack.png` — Credentials (`/credentials`) Stack, Club Achievements (`<ul>`) & CV CTA
- `screenshots/06_credentials_education.png` — Credentials (`/credentials`) Education Tab
- `screenshots/07_credentials_certs.png` — Credentials (`/credentials`) Certifications Tab
- `screenshots/08_contact.png` — Contact (`/contact`) Direct Channels, Form Validation & Footer

---

## 4. Part-C: Form, Testing & Justification (1 Mark)

### 4.1 Contact Form Implementation
The form on `/contact` includes **text** (Name), **email** (Email), **dropdown** (`<select>` Inquiry Category), **radio** (Email / WhatsApp / Phone Call), **checkbox** (Include CV brief), **textarea** (Message), and a **submit button** with accessible inline validation errors.

### 4.2 Browser Testing Observations
- **Google Chrome / Chromium:** Verified all 5 routes at desktop (`1440×900`) and mobile (`390×844`) viewports; confirmed zero console errors, crisp glass surfaces, loaded project previews, and live form validation.
- **Mozilla Firefox:** Verified W3C-standard CSS Grid, Flexbox, `backdrop-filter`, native `<select>`/`<fieldset>` controls, and semantic landmarks compatibility.

### 4.3 Two Problems Faced & Solutions
1. **Role Switcher Cursor Jump:** Text width differences between *Full-Stack Developer* and *Frontend Developer* shifted layout horizontally; fixed using CSS `inline-grid` (`col-start-1 row-start-1`).
2. **Achievements Visibility:** Achievements were initially accessible only inside the CV modal; added a visible semantic `<ul>` Achievements block directly on the Credentials section.

### 4.4 Design & Tag Justification
Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<ol>`, `<ul>`, `<table>` (`scope="col"`), and `<fieldset>`/`<legend>` tags were chosen instead of generic `<div>` blocks for screen-reader accessibility, logical reading order, and clean SEO structure.

### 4.5 Future Improvements
- Connect the contact form to a serverless email API for one-click direct delivery.
- Fetch live GitHub stars/commit updates asynchronously via REST API/AJAX.
- Expand automated cross-browser Playwright test coverage across Firefox and WebKit.

---

## 5. Conclusion
All planning, semantic HTML implementation, form validation, and verification requirements have been completed in this original personal portfolio website and analytical report.

## 6. References
- GitHub Profile: https://github.com/Niazul11
- Live Portfolio URL: https://niazulnaim.dev
- Live Projects: https://techpulse-sooty.vercel.app | https://threadflow-five.vercel.app | https://drop-tower-telemetry-lab.vercel.app
- LinkedIn: https://www.linkedin.com/in/niazulnaim
