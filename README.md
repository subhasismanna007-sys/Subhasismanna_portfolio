# Subhasis Manna — Artist Portfolio

A world-class, mood-shifting portfolio website featuring glassmorphism UI, animated sections, and three distinct visual moods for Digital Art, Paintings, and Photography.

## Quick Start

### Run Locally

```powershell
cd d:\Portfolio
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Then open **http://localhost:8080** in your browser.

### Alternative: Open Directly

You can also open `index.html` directly in your browser (some features like image loading may require a server).

## Features

- **Mood-shifting sections** — Each art category has its own color palette, typography, and visual mood
- **Glassmorphism UI** — Frosted glass cards, navigation, and panels
- **Animated hero** — Floating particles, parallax background, entrance animations
- **Gallery system** — Click any artwork to view details in a full-screen modal
- **Comment system** — Visitors can leave comments on artworks (persisted in localStorage)
- **Blog** — Articles with full read view in modal
- **Contact form** — Functional form with validation (logs to console)
- **Social links** — LinkedIn, Instagram, Behance, Twitter/X, YouTube (placeholder URLs)
- **Fully responsive** — Works on mobile, tablet, and desktop

## How to Update Content

### Add New Artworks

Edit `js/data.js` → `ARTWORKS` array. Add an object:

```javascript
{
  id: "d7",                        // Unique ID
  title: "My New Artwork",
  category: "digital",             // "digital", "paintings", or "photography"
  mediaType: "Digital Illustration",
  image: "assets/images/my-art.png",  // Place image in assets/images/
  description: "Description here...",
  date: "2025-12-01",
  tags: ["tag1", "tag2"],
}
```

### Add Blog Posts

Edit `js/data.js` → `BLOG_POSTS` array. Add an object with `id`, `title`, `excerpt`, `content` (HTML), `date`, `tags`, and `readTime`.

### Update Contact / Social Links

Edit `js/data.js` → `OWNER` object:

```javascript
social: {
  linkedin:  { url: "https://linkedin.com/in/yourprofile", ... },
  instagram: { url: "https://instagram.com/yourhandle", ... },
  // etc.
}
```

### Add Images

Place images in `assets/images/` and reference them in the artwork's `image` field.

## Project Structure

```
Portfolio/
├── index.html          # Main page (single-page app)
├── serve.ps1           # Dev server
├── css/
│   ├── base.css        # Variables, typography, glass utilities
│   ├── nav-hero.css    # Navbar & hero section
│   ├── sections.css    # Gallery sections with mood themes
│   └── components.css  # Blog, contact, modal, comments
├── js/
│   ├── data.js         # All content data
│   └── app.js          # Application logic
├── assets/images/      # Artwork images
├── ARCHITECTURE.md     # Technical architecture
└── README.md           # This file
```

## Tech Stack

- HTML5 + CSS3 + JavaScript (ES6+)
- Google Fonts: Playfair Display, Space Grotesk, Cormorant Garamond, DM Sans, Syne
- Font Awesome 6.5
- No frameworks, no build tools, no dependencies
