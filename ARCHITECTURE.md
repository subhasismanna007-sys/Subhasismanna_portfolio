# Architecture — Subhasis Manna Portfolio

## Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Custom CSS with CSS Custom Properties for theming
- **Data Layer:** Client-side JavaScript modules (no server-side dependencies)
- **Comments:** localStorage-backed persistence
- **Server:** PowerShell HTTP server for local development
- **Fonts:** Google Fonts (Playfair Display, Space Grotesk, Cormorant Garamond, DM Sans, Syne)
- **Icons:** Font Awesome 6.5

## Project Structure

```
d:\Portfolio\
├── index.html              # Single-page application entry point
├── serve.ps1               # PowerShell dev server (localhost:8080)
├── css/
│   ├── base.css            # Reset, variables, typography, glassmorphism
│   ├── nav-hero.css        # Navigation bar and Hero section
│   ├── sections.css        # Gallery sections (Digital, Paintings, Photography)
│   └── components.css      # Blog, Contact, Modal, Comments, Footer
├── js/
│   ├── data.js             # All data: owner info, themes, artworks, blog, comments
│   └── app.js              # Application logic: rendering, interactions, animations
├── assets/
│   └── images/
│       ├── hero-bg.png     # Hero background
│       ├── digital-1.png   # Digital art sample
│       ├── digital-2.png   # Digital art sample
│       ├── painting-1.png  # Painting sample
│       ├── painting-2.png  # Painting sample
│       └── photography-1.png  # Photography sample
├── ARCHITECTURE.md         # This file
└── README.md               # Setup and usage guide
```

## Navigation

Single-page scroll application with smooth anchor navigation. Fixed glassmorphic navbar with active-section highlighting via IntersectionObserver.

## Data Models

### Artwork
```javascript
{
  id: string,           // Unique identifier (e.g., "d1", "p2", "ph3")
  title: string,
  category: "digital" | "paintings" | "photography",
  mediaType: string,     // E.g., "Digital Illustration", "Oil on Canvas"
  image: string,         // Path to image file (empty string = use gradient)
  gradient: string,      // CSS gradient fallback when no image
  description: string,
  date: string,          // ISO date string
  tags: string[]
}
```

### Blog Post
```javascript
{
  id: string,
  title: string,
  excerpt: string,
  content: string,       // HTML content
  date: string,
  tags: string[],
  readTime: string
}
```

### Comment
```javascript
{
  id: string,
  artworkId: string,     // Links to artwork.id
  author: string,
  message: string,
  timestamp: string      // ISO timestamp
}
```

## Mood/Theme System

Each art section has its own visual identity defined in `THEMES` (data.js):

| Section     | Background   | Accent   | Font             | Mood                  |
|-------------|-------------|----------|------------------|-----------------------|
| Digital     | Navy #0a0e27 | Cyan #00d4ff | Space Grotesk | Corporate, high-tech |
| Paintings   | Brown #1a1410 | Gold #d4a574 | Cormorant Garamond | Warm, traditional |
| Photography | Black #0a0a0a | White #fff | Syne | Cinematic, editorial |

CSS custom properties per section (`--s-accent`, `--s-text`, etc.) enable mood-shifting without JavaScript theme toggling.

## Animation System

- **Scroll reveal:** IntersectionObserver adds `.visible` class with staggered delays
- **Parallax:** Hero background transforms on scroll via `requestAnimationFrame`-backed scroll listener
- **Particles:** CSS-animated floating dots in the hero section
- **Hover effects:** CSS transitions on cards, buttons, and nav links
- **Modals:** Fade-in animations with backdrop blur
