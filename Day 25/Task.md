# Day 25 — React Router DOM Task: Static Portfolio Website

**Goal:** Practice basic client-side routing with `react-router-dom` by building a simple multi-page static **Portfolio Website** where users can smoothly navigate between pages without reloading the browser.

**Concepts Practiced:**
- `BrowserRouter`
- `Routes` and `Route`
- `NavLink` (in Navbar)
- `Link` (inside pages to navigate to other pages)
- Sub-routes (e.g. `/projects/web`, `/projects/mobile`)
- 404 Not Found route (`*`)

---

## 1. Pages to Create

Create a `pages/` folder and build these static pages:

1. **Home (`/`)**
   - A welcome heading, short intro, and a button/link (`View Projects` → goes to `/projects`).
2. **About (`/about`)**
   - Short bio, skills list, and a link to `/contact`.
3. **Projects (`/projects`)**
   - Links to two sub-pages: **Web Projects** (`/projects/web`) and **Mobile Projects** (`/projects/mobile`).
   - Also show a few static project cards.
4. **Web Projects (`/projects/web`)** & **Mobile Projects (`/projects/mobile`)**
   - Show 2–3 static project items on each page and a `Back to Projects` link (`/projects`).
5. **Contact (`/contact`)**
   - Static contact details (email, GitHub, LinkedIn) — no form submission or backend needed.
6. **Not Found (`*`)**
   - Shown when the user visits any unknown URL (like `/xyz`).
   - Display a `"404 - Page Not Found"` message and a `Go Home` link back to `/`.

---

## 2. Navigation Bar (`Navbar.jsx`)

- Always visible at the top across all pages (placed outside `<Routes>`).
- Contains links using `NavLink` for:
  - **Home** (`/`)
  - **About** (`/about`)
  - **Projects** (`/projects`)
  - **Contact** (`/contact`)
- Highlight the currently active link using CSS (`.active` class from `NavLink`).

---

## 3. Rules

- This is a **static application** — no API calls, no `useEffect`, and no backend.
- Do **not** use `<a>` tags for internal navigation (they reload the page) — use `Link` and `NavLink` instead.
- Keep the CSS simple and clean.

---

## 4. Completion Checklist

- [ ] Wrapped `<App />` with `<BrowserRouter>` in `main.jsx`
- [ ] Created `Navbar` with `NavLink` and active link styling
- [ ] Configured `/`, `/about`, `/projects`, and `/contact` routes
- [ ] Added `/projects/web` and `/projects/mobile` sub-routes with navigation links
- [ ] Added `Link` buttons inside pages (e.g., Home → Projects, NotFound → Home)
- [ ] Added `*` catch-all route for the 404 Not Found page
- [ ] Verified all pages switch without a full browser reload
