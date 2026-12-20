# VD Portfolio — Learning Guide

Welcome to your personal programming notebook! Every phase adds new concepts here in plain, beginner-friendly language.

---

## Phase 1: Folder Structure & Semantic HTML Skeleton

### 1. The Big Three of the Web
Every website built with vanilla web technologies has three distinct jobs:
- **HTML (`index.html`)** — The **structure** (headings, paragraphs, lists, links, images).
- **CSS (`style.css`)** — The **design** (colours, fonts, spacing, split-screen layout, lighting).
- **JavaScript (`script.js`)** — The **behaviour** (typing text, clicking to filter the gallery, opening enlarged photos).

Right now, we built the **HTML skeleton** first. It looks intentionally simple — that lets us verify every single piece of content and structure before painting it in Phase 2!

---

### 2. Why Folder Structure Matters
Organising files into folders like `images/portraits/`, `images/engineering/`, and `assets/` keeps your project clean as it grows.
- **Relative paths:** When `index.html` refers to `images/portraits/main-portrait.jpg`, it means "start in the same folder as `index.html`, open `images`, open `portraits`, and load `main-portrait.jpg`."
- **`.gitkeep`:** Git doesn't track completely empty folders. Adding a tiny invisible `.gitkeep` file ensures Git keeps those folders ready when you upload to GitHub later.

---

### 3. Key HTML Concepts Introduced

| Tag / Attribute | What it does | Why we used it |
| --- | --- | --- |
| `<!DOCTYPE html>` | Tells the browser this is modern HTML5 | Always the very first line of an HTML page |
| `<html lang="en">` | Sets the page language to English | Helps screen readers pronounce words correctly |
| `<meta name="viewport" ...>` | Matches page width to device screen | Essential for mobile responsiveness |
| `<header>` & `<nav>` | Marks the top bar and navigation links | Better meaning than generic `<div>` tags |
| `<main>`, `<section>`, `<article>` | Organises the page into logical topics and self-contained cards (like each project) | Makes code readable and accessible |
| `<figure>` & `<figcaption>` | Pairs an image/placeholder with its caption | Semantic way to present portraits, projects, and gallery photos |
| `<ol>` vs `<ul>` | Ordered list (`<ol>`) vs unordered list (`<ul>`) | Used `<ol>` for the Achievement Timeline (sequence) and `<ul>` for skills & nav links |
| `<dialog>` | Native HTML popup modal element | Powers our enlarged gallery lightbox in Phase 5 without needing any library |
| `aria-label`, `aria-live`, `aria-expanded` | Accessibility hints for screen readers | Ensures keyboard and assistive-tech users can navigate comfortably |
| `defer` (on `<script>`) | Loads JavaScript in the background and runs it after HTML finishes | Prevents JS from trying to touch elements that don't exist yet |
| `id="engineer"` & `href="#engineer"` | Internal anchor links | Clicking a link with `#engineer` jumps smoothly to the section with `id="engineer"` |
| `<!-- comment -->` | Human-readable notes ignored by the browser | Documents how the code works and where to replace placeholders |
| `target="_blank" rel="noopener noreferrer"` | Opens external links (like GitHub) safely in a new tab | Security best practice for external links |
| `disabled` (on `<button>`) | Temporarily turns off a button | Prevents fake/broken downloads until your real `resume.pdf` is added in Phase 6 |

---

### 4. Dual-Identity Hero Structure (Design Update)
Look at `<section id="home" class="hero">` in `index.html`:
- `.hero-backdrop` holds the two empty background halves (left = Artist, right = Engineer) that CSS will turn into burgundy + theatrical light and navy + circuitry patterns in Phase 2.
- `.hero-header` sits above with your full name (`<h1>Vidyanshi Rajwadha</h1>`).
- `.hero-stage` arranges three items side by side:
  1. Left clickable `<a>` link → `#artist` ("The Artist")
  2. Centre `<figure>` → your portrait placeholder
  3. Right clickable `<a>` link → `#engineer` ("The Engineer")
- `.hero-footer` sits beneath with your signature tagline, secondary tagline, and `#typing-role` span.

Using `<a>` tags for both halves means **no JavaScript is needed** just to make them clickable or keyboard-accessible!

---

### 5. CSS Preview (Starter Variables)
Inside `style.css`, we added `:root { ... }` with **CSS Custom Properties (variables)** like `--color-burgundy: #561E32;`. In Phase 2, changing one hex code inside `:root` will automatically update every element using that variable across the whole website.

---

### 6. Coming Next
- **Phase 2:** Styling the palette, serif + sans-serif fonts, navigation bar, and the full symmetrical dual-identity hero section!

---

## Phase 2: Colour System, Typography, Navigation & Dual-Identity Hero

### 1. CSS Custom Properties (`:root`)
At the top of `style.css`, we store every colour, font, and timing curve once inside `:root`:
```css
:root {
  --color-burgundy: #561E32;
  --color-midnight-navy: #101827;
  --color-champagne-gold: #D4AC78;
  --color-warm-ivory: #F5EDE0;
}
```
Later, you can write `color: var(--color-champagne-gold);` anywhere in the file. If you ever want a warmer or lighter gold, changing **one single line** inside `:root` updates the entire website!

### 2. Editorial Typography Pairing
Good cinematic design pairs two contrasting fonts:
- **Serif (`Cormorant Garamond`)** — used for `Vidyanshi Rajwadha`, `The Artist`, `The Engineer`, the `VD` monogram, and your signature tagline. High-contrast strokes give it a magazine/cinema feel.
- **Sans-serif (`DM Sans`)** — used for navigation links, eyebrows, hints, and readable body text.

We also included **fallback fonts** (`Georgia`, `system-ui`) so the site still looks refined even when viewed offline.

### 3. CSS Grid vs Flexbox
- **Flexbox (`display: flex`)** works best in **one direction** (like a horizontal row of navigation links in `.site-nav`).
- **CSS Grid (`display: grid`)** works best in **two dimensions** or exact column divisions:
  - `.hero-backdrop` uses `grid-template-columns: 1fr 1fr;` to divide the screen into **two exact 50/50 halves**.
  - `.hero-stage` uses `grid-template-columns: 1fr auto 1fr;` so the portrait placeholder (`auto`) is locked **precisely at the exact centre**, overlapping both halves!

### 4. Fluid Sizing with `clamp()` and `min()`
Instead of writing lots of font-size overrides for every laptop size, we used:
```css
font-size: clamp(2.15rem, 4.3vw, 4.35rem);
```
`clamp(minimum, preferred, maximum)` tells the browser: "Scale smoothly with screen width (`vw`), but never go smaller than `2.15rem` or bigger than `4.35rem`."
And for the central portrait:
```css
width: min(clamp(195px, 21.5vw, 305px), 34vh);
```
`min(..., 34vh)` ensures the hero fits comfortably inside shorter laptop screens (like `1280×720`) without cutting off the tagline!

### 5. Layering with `position`, `z-index`, and `isolation`
- `.hero-backdrop` uses `position: absolute; inset: 0; z-index: 0;` to stretch behind the content.
- `pointer-events: none;` lets clicks pass right through the decorative lighting/circuitry layers.
- `.hero-header`, `.hero-stage`, and `.hero-footer` sit above it at `z-index: 2;`.
- `isolation: isolate;` on `.hero` keeps all those layers neatly contained inside the hero section.

### 6. Pure-CSS Hover Illumination with `:has()`
When you hover over **The Artist** link, the whole left burgundy spotlight gently brightens — **with zero JavaScript**:
```css
.hero:has(.hero-side-artist:hover) .artist-spotlight {
  opacity: 1;
}
```
Notice `.hero-portrait-frame` has no hover transform, so your central portrait stays serenely still!

### 7. Subtle Inline SVG Patterns
Instead of heavy image files, the delicate stage arcs (`.artist-motif`) and geometric circuitry lines (`.engineer-circuitry`) are tiny **inline `<svg>`** shapes right inside `index.html`. They stay razor sharp on every Retina screen and can be edited with simple numbers.

### 8. Respecting Accessibility & Reduced Motion
`@media (prefers-reduced-motion: reduce)` automatically turns off the entrance fade/slide animations for visitors who experience motion sensitivity.

### 9. Mobile Layout with `grid-template-areas`
On screens narrower than `820px`, `.hero-stage` switches to named grid areas:
```css
grid-template-areas:
  "portrait portrait"
  "artist   engineer";
```
This puts your portrait neatly centered at the top, while keeping **The Artist** (left, burgundy) and **The Engineer** (right, navy) balanced side by side underneath!

### 10. Coming Next
- **Phase 3:** Full cinematic styling for **The Engineer** and **The Artist** sections (plus About Me editorial layout).

---

## Phase 3: Frameless Hero Portrait, About Editorial, Engineer Grid & Artist Magazine

### 1. Blending a Transparent PNG Portrait (`object-fit` & `mask-image`)
In the updated hero:
- We removed the border, box shadow, and background rectangle around `.hero-portrait-frame`.
- `.hero-portrait-img` uses:
  - `object-fit: contain;` so the whole cutout stays intact without cropping shoulders or head.
  - `object-position: center bottom;` so the portrait grounds nicely above the tagline.
  - `mask-image: linear-gradient(to bottom, #000 84%, transparent 100%);` which gently feathers the bottom edge into the burgundy/navy split!

### 2. Editorial Sticky Photo (`position: sticky`)
Inside **About Me**, `.about-photo-frame` uses `position: sticky; top: calc(var(--nav-height) + 2rem);`. As a visitor reads your story on the right column, your photograph glides along gracefully beside it and stops cleanly at the bottom of the About section.

### 3. Semantic Pull-Quote (`<blockquote>`)
The highlighted sentence about creativity and technology coming together uses HTML's `<blockquote>` tag paired with a crisp champagne-gold `border-left` and italic `Cormorant Garamond` serif typography—just like a feature interview in a magazine!

### 4. Equal-Height Cards with Flexbox (`margin-top: auto`)
Inside **The Engineer**'s 2-column `.projects-grid`:
- Each `.project-card` is a vertical flex container (`display: flex; flex-direction: column;`).
- Inside `.project-body`, putting `margin-top: auto;` on `.tag-list` pushes the technology tags (and GitHub link) neatly down to align cleanly along the bottom row even when one description is shorter than its neighbour!

### 5. Consistent Photo Shapes (`aspect-ratio`)
Using `aspect-ratio: 16 / 10` (projects), `16 / 9` (singing feature), `4 / 3` (spreads & dance/stage pair), and `4 / 5` (About portrait & awards) locks every photograph into clean editorial proportions before you even drop in the real images.

### 6. Alternating Magazine Spreads (`order`)
For **The Artist** spreads (Music · Theatre · Filmmaking), `.editorial-spread-reverse` swaps the photo to the right and text to the left using CSS `order: 2;` and `order: 1;`. On mobile (`<= 820px`), we reset `order` back so every spread shows its photograph cleanly on top!

### 7. Clean Public Copy vs HTML Comments
Unverified placeholders (like exact event dates or Kaggle evaluation metric reminders) now live inside `<!-- HTML comments -->` and `README.md` instead of appearing on the live website. Comments help developers remember details without distracting visitors!

### 8. Coming Next
- **Phase 4:** Styling the **Achievement Timeline**, responsive **Photo Gallery** grid & category filters, and **Contact & Résumé** section.

---

## Photo Integration & Interactive Gallery

### 1. Preserving Natural Image Proportions
We checked each real photograph's exact pixel dimensions before styling it:
- `about-portrait.jpg` is `1024×1024` (1:1 square) → styled with `width: 100%; height: auto;` so nothing gets stretched or clipped.
- `robosoccer-yugantar-goal-diggers.jpg` and `yugantar-got-latent-award.jpg` are `1024×768` (4:3 landscape) → placed inside `aspect-ratio: 4 / 3;` frames with `object-position: center top;` so every face and cheque stays visible.

### 2. Data Attributes (`data-*`) & JavaScript Filtering
In HTML, custom attributes starting with `data-` let you attach extra metadata to elements without inventing fake classes:
```html
<figure class="gallery-item" data-category="engineering robotics competitions">
```
In `script.js`, `item.dataset.category.split(" ")` turns that string into an array so one photograph can appear under **Engineering**, **Robotics**, AND **Competitions**.

### 3. Native HTML5 `<dialog>` Lightbox
Instead of downloading a heavy lightbox plugin, we used the browser's built-in `<dialog>` element:
- Calling `lightboxDialog.showModal()` opens it centered above everything with a dark `::backdrop` and automatic **Escape** key closing.
- Saving `lastFocusedTrigger` restores keyboard focus back to the thumbnail button when the dialog closes.

### 4. Frameless Movie-Poster Hero Blending
- Zero borders, frames, or background rectangles around `.hero-portrait-frame`.
- `::before` paints subtle burgundy ambient light behind the left side and midnight-blue ambient light behind the right side — keeping the lighting **behind** the cutout so it never tints your face.
- `mask-image: linear-gradient(...)` gently dissolves the bottom edge into the website background behind the signature tagline.
- `.hero-center-blend` replaces a harsh dividing line with a smooth horizontal burgundy-to-midnight-blue transition!

### 5. Scroll Reveals with `IntersectionObserver`
Instead of listening to every single scroll pixel (which can slow down phones), the browser's built-in `IntersectionObserver` wakes up only when a `.reveal-on-scroll` photograph enters the screen, adds `.is-visible`, and immediately unobserves it. Visitors with `prefers-reduced-motion: reduce` see every element instantly with zero fade motion.

### 6. Subtle CSS Sound Waves & Film Grain
- **Sound Waves (`@keyframes soundWavePulse`)**: 16 tiny `<span>` bars pulse smoothly using staggered `animation-delay` rules — zero JavaScript and zero autoplay audio!
- **Film Grain (`.artist-film-grain`)**: A faint inline SVG `<feTurbulence>` noise texture layered at `opacity: 0.032` gives **The Artist** magazine a 35mm cinema feel without harming text contrast.
