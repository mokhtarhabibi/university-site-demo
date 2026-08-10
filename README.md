Chadli Bendjedid University — University Portal (جامعة الشاذلي بن جديد)

> A complete, modern university portal for **Chadli Bendjedid University** (جامعة الشاذلي بن جديد), El Tarf, Algeria — established in 1992.
> Pure **HTML, CSS and vanilla JavaScript** — no frameworks, no build step, no database.

---

## Overview

A premium academic portal that brings the whole campus online in one lightweight static site. It includes faculties and specializations, news and events, lessons and learning materials, the weekly schedule, student services, and a personal student dashboard.

Fully **bilingual (English / Arabic with RTL)** and ships with **three themes**: Light, Dark, and a playful Hello-Kitty Pink mode. Everything is animated and interactive — countdown timers, live counters, scroll reveals, magnetic buttons, 3D card tilts and a custom cursor glow.

---

## Features

### Academic Content
- **Faculties & Specializations** — four faculties (Technology, Science, Economics, Law) with an interactive hierarchy tree that drills down to study years, lessons, schedules and students
- **About** — history timeline from 1992 to today, vision / mission / goals, and an embedded campus map
- **Lessons** — searchable library with category filters (lecture / tutorial / lab / seminar), PDF preview dialogs and teacher attribution
- **Weekly Schedule** — full Sunday–Thursday timetable with color-coded session types, groups, rooms, and a print-ready layout
- **Specialization page** — Computer Science deep-dive with the teaching team, module cloud and career opportunities
- **Study Years** — L1 / L2 / L3 tabbed boards linking to modules, lessons, tutorials, exams, students and announcements

### Campus News & Events
- **News** — featured stories, category filters (research / students / administration), pagination and a trending sidebar
- **Events** — live countdown timer to the next event, a monthly calendar with event-day highlights, and a registration dialog

### Student Services & Management
- **Services** — library, scholarships, online registration, e-learning, university email, student services, certificates and administration
- **Students** — interactive table with search, L1/L2/L3 and specialization filters, plus add / edit / delete and a detail view (data persisted locally)
- **Login** — floating-label form with inline validation and a client-side demo sign-in
- **Student Dashboard** — personal portal with stat widgets, animated grade bars, today's schedule, notifications and a weekly activity feed

### Experience
- **Three themes** — Light, Dark and Hello-Kitty Pink, switchable with one click and remembered between visits
- **Bilingual + RTL** — complete English / Arabic translation with full right-to-left layout
- **Premium UI** — loader, scroll-progress bar, cursor glow, scroll reveals, 3D tilt, ripple and magnetic effects, floating action buttons, and a toast notification system
- **Responsive** — fluid layouts for desktop, tablet and phone
- **Custom 404 page** and a **newsletter** subscription form

---

## Pages

| File | Page |
|------|------|
| `index.html` | Homepage (hero, stats, news, faculty tree, events) |
| `faculty.html` | Faculties & hierarchy tree |
| `about.html` | About — timeline, vision, campus map |
| `news.html` | News & trending |
| `events.html` | Events, countdown & calendar |
| `lessons.html` | Lessons library |
| `schedule.html` | Weekly schedule |
| `services.html` | Student services |
| `specialization.html` | Computer Science specialization |
| `students.html` | Student management |
| `year.html` | Study years (L1/L2/L3) |
| `contact.html` | Contact & map |
| `login.html` | Login |
| `dashboard.html` | Student dashboard |
| `404.html` | Custom 404 |

## Assets

- `style.css`, `themes.css`, `responsive.css`, `animations.css`, `dashboard.css` — styling
- `main.js`, `theme.js`, `language.js`, `menu.js`, `animations.js`, `dashboard.js`, `login.js` — behavior
- `im/` — images (logo, favicon, photos)

---

## Run Locally

Static site — open `index.html` directly, or serve it:

```bash
# PHP (built-in server)
php -S 127.0.0.1:8080

# or any static server / npx serve
npx serve .
```

## Deploy

Pure static site — host it on any static hosting provider (GitHub Pages, Vercel, any web server, or a simple drag-and-drop host). No build step required.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Icons | Font Awesome 6.5.2 (CDN) |
| Storage | `localStorage` (theme, language, auth state, student data) |
| Deployment | Static hosting (any provider) |
| Languages | English + Arabic (full RTL) |
| Themes | Light / Dark / Hello Kitty pink |
