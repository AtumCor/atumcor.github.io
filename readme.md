# Personal Portfolio Website

An interactive portfolio built with **React, TypeScript, and Vite**. Visitors start at two doors, **Math** or **CS**, and each side is its own themed site. A third side is hidden.

🌐 **Live Site:**
[https://atumcor.github.io](https://atumcor.github.io)

---

# Features

### The doors

The landing page asks visitors to pick a side (click, or press **M** / **C**). Each side uses the hash in the URL (`#math`, `#cs`), so links and the back button work.

### Math side: a chalkboard

* **Introductions**: a definition, claim and proof, with links into the other pages
* **Rocketry**: the Buckeye Space Launch Initiative rocket, with its formulas and a schematic
* **Orbit Lab**: drag to launch rockets around a planet; a live two-body simulation shows energy, eccentricity, periapsis and apoapsis
* **Research**: HIGNN, with an animated message-passing diagram
* **Toolkit** and **Office Hours** (contact, resume and academic CV)
* A **CV** button in the top bar on every page
* "Light theme" turns the chalkboard into a whiteboard; the eraser wipes the board

### CS side: a level editor

* Title bar, menus, tool palette, map tabs, a grid viewport, and an Object Properties panel that shows key/values for whatever you hover
* Pages: **home**, **projects** (including live previews of sites built for friends and orgs), **loadout** (skills as items, plus a research tree), **experience**, **contact** (a voice menu)
* A working console: press **`** and type `help`
* The status bar's payload cart tracks how far through the pages you are

### Navigation

* Horizontal pages with snapping
* Arrow keys, Page Up/Down, Home/End, and number keys

### Easter Eggs

* Enter the **Konami code** (↑ ↑ ↓ ↓ ← → ← → B A) anywhere to open a hidden **Interests** page laid out like Factorio's character screen: my photo as the character, my interests as items in the inventory, and an item tooltip docked to the right. Point at an item to inspect it, click (or use the arrow keys) to keep it selected, a conveyor belt carries them along the bottom, and inspecting all seven earns an achievement. Enter the code again or press **Esc** to leave.
* Press **Space** five times quickly to summon **Bongo Cat** (or type `bongo` in the CS console).
* Press **G** on the Math side for gravity on the network backdrop, or **Shift+G** for a black hole.
* In the CS console: `hat`, `sv_cheats 1`, then `impulse 101`, `mat_wireframe 1`, `noclip`, and `sudo hire jerry`.

---

# Tech Stack

Frontend

* **React**
* **TypeScript**
* **Vite**

Styling

* Modular CSS architecture
* CSS Grid / Flexbox layouts
* CSS transitions and animations

Deployment

* **GitHub Pages**

---

# Project Structure

```text
src/
 ├─ App.tsx              picks a side from the URL hash
 ├─ sides/
 │   ├─ Chooser.tsx      the two doors
 │   ├─ math/            chalkboard side
 │   ├─ cs/              level-editor side
 │   └─ interests/       the inventory page (Konami code)
 ├─ components/
 │   ├─ layout/          page scroller, sections, network backdrop
 │   └─ ui/              site showcase, easter eggs, toasts
 ├─ hooks/               side routing, keyboard, Konami, gravity
 ├─ data/                contact links shared by every side
 ├─ styles/
 │   ├─ layout/ ui/      shared styles
 │   └─ sides/           one stylesheet per side
 └─ assets/
```

Each side loads on demand, so visitors only download the side they open.

---

# Local Development

Clone the repository:

```bash
git clone https://github.com/AtumCor/atumcor.github.io.git
cd atumcor.github.io
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local server:

```text
http://localhost:15173
```

---

# Build

To build the production version:

```bash
npm run build
```

The generated site will appear in:

```
dist/
```

---

# Deployment

This repository is configured for **GitHub Pages deployment**.

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site with Vite and publishes `dist/` to GitHub Pages.

Any push to `main` updates the site.

---

# Future Improvements

Potential features planned for future versions:

* project filtering by technology
* a blog / notes section
* more secrets

---

# Author

**Jiaming (Jerry) Meng**

Computer Science & Mathematics student

GitHub
[https://github.com/AtumCor](https://github.com/AtumCor)

