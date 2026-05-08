/* ============================================================
   DATA LAYER — Subhasis Manna Portfolio
   All mock/seed data and data-access helpers.
   Comments persist via localStorage.
   ============================================================ */

// ─── Owner Information ───────────────────────────────────────
const OWNER = {
  name: "Subhasis Manna",
  roles: ["Artist", "Photographer", "Graphic Designer"],
  tagline: "Crafting visual stories across digital & traditional mediums",
  email: "subhasismanna007@gmail.com",
  phones: ["+91 8981189453", "+91 8274078053"],
  social: {
    linkedin:  { url: "#", icon: "fab fa-linkedin-in",  label: "LinkedIn"  },
    instagram: { url: "#", icon: "fab fa-instagram",     label: "Instagram" },
    behance:   { url: "#", icon: "fab fa-behance",       label: "Behance"   },
    twitter:   { url: "#", icon: "fab fa-x-twitter",     label: "Twitter/X" },
    youtube:   { url: "#", icon: "fab fa-youtube",       label: "YouTube"   },
  },
};

// ─── Theme / Mood Configurations ─────────────────────────────
const THEMES = {
  digital: {
    slug: "digital",
    label: "Digital Art & Graphic Design",
    bg: "#0a0e27",
    bgGradient: "linear-gradient(135deg, #0a0e27 0%, #0d1137 50%, #131852 100%)",
    accent: "#00d4ff",
    accent2: "#8b5cf6",
    text: "#e0e7ff",
    textMuted: "#7c8db5",
    cardBg: "rgba(0, 212, 255, 0.06)",
    cardBorder: "rgba(0, 212, 255, 0.15)",
    fontHeading: "'Space Grotesk', sans-serif",
    fontBody: "'DM Sans', sans-serif",
    animClass: "anim-tech",
    overlay: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0z' fill='none' stroke='rgba(0,212,255,0.04)' stroke-width='0.5'/%3E%3C/svg%3E\")",
  },
  paintings: {
    slug: "paintings",
    label: "Paintings & Crafts",
    bg: "#1a1410",
    bgGradient: "linear-gradient(135deg, #1a1410 0%, #231c14 50%, #2a2118 100%)",
    accent: "#d4a574",
    accent2: "#c8956c",
    text: "#f5e6d3",
    textMuted: "#a08b76",
    cardBg: "rgba(212, 165, 116, 0.06)",
    cardBorder: "rgba(212, 165, 116, 0.15)",
    fontHeading: "'Cormorant Garamond', serif",
    fontBody: "'DM Sans', sans-serif",
    animClass: "anim-warm",
    overlay: "none",
  },
  photography: {
    slug: "photography",
    label: "Photography",
    bg: "#0a0a0a",
    bgGradient: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)",
    accent: "#ffffff",
    accent2: "#888888",
    text: "#e0e0e0",
    textMuted: "#777777",
    cardBg: "rgba(255, 255, 255, 0.04)",
    cardBorder: "rgba(255, 255, 255, 0.10)",
    fontHeading: "'Syne', sans-serif",
    fontBody: "'DM Sans', sans-serif",
    animClass: "anim-cinema",
    overlay: "none",
  },
};

// ─── Artworks ────────────────────────────────────────────────
const ARTWORKS = [
  // ── Digital Art (4) ──

  {
    id: "d10",
    title: "Utsav Riverbank Homestay Identity",
    category: "digital",
    mediaType: "Brand Identity",
    alignCenter: true,
    sliderInterval: 8000,
    images: [
      {
        src: "assets/images/01.logo.png",
        caption: "Capturing Collective Joy",
        slideTitle: "Capturing Collective Joy",
        slideDescription: "The identity began with figures in a circle—a visual homage to traditional Warli and tribal motifs.",
        customClass: "object-contain-padding",
        wrapperClass: "modal-slide-contain-wrapper"
      },
      {
        src: "assets/images/02. logo.png",
        caption: "The Core Idea",
        slideTitle: "The Core Idea",
        slideDescription: "Interlocking shapes representing the bond between river, earth, and people; evoking the movement of the Gaula River.",
        customClass: "object-contain-padding",
        wrapperClass: "modal-slide-contain-wrapper"
      },
      {
        src: "assets/images/03.logo.png",
        caption: "A Name, A Feeling",
        slideTitle: "A Name, A Feeling",
        slideDescription: "Utsav means 'Celebration.' The letterforms are dancing, leaning characters—every word is a gathering.",
        customClass: "object-contain-padding",
        wrapperClass: "modal-slide-contain-wrapper"
      },
      {
        src: "assets/images/04.logo.png",
        caption: "Color Language",
        slideTitle: "Color Language",
        slideDescription: "From the heat of a festival (Black & Red) to the calm of a sanctuary (Stone & Sage).",
        customClass: "object-contain-padding",
        wrapperClass: "modal-slide-contain-wrapper"
      }
    ],
    description: "A complete brand identity for Utsav Riverbank Homestay, featuring synchronized narrative and high-contrast visuals.",
    date: "2026-05-08",
    tags: ["branding", "identity", "logo-design"],
  },
  {
    id: "d8",
    title: "Multi-Channel Brand Activation | Himalayan Shilajit",
    category: "digital",
    mediaType: "Social Media Campaign",
    sliderInterval: 15000,
    images: [
      { src: "assets/images/shilajit-grh.jpg", caption: "Asset 1 — 1:1 Feed Format", aspect: "square" },
      { src: "assets/images/shilajit-daily-energy.png", caption: "Asset 2 — 9:16 Stories Format", aspect: "portrait" },
    ],
    description: "A comprehensive social media campaign showcasing how a single visual concept is strategically adapted for various distribution channels.<br><br><strong>Strategic Adaptation:</strong><br><br>• <em>Asset 1 (1:1 Aspect Ratio):</em> Optimized for high-impact social media feeds (Instagram/Facebook). Designed to capture attention during the scroll with centralized product focus.<br><br>• <em>Asset 2 (9:16 Aspect Ratio):</em> Tailored for immersive storytelling via Reels and Stories. Engineered with a vertical hierarchy to guide the eye toward the 'Order Now' CTA in the mobile thumb-zone.<br><br><strong>Design Execution:</strong><br><br>• <em>Consistency:</em> Maintains brand integrity across different formats using premium earthy tones and ethereal overlays.<br><br>• <em>Functionality:</em> Blends high-end 3D product visualization with clear USP communication for maximum conversion.",
    date: "2026-05-05",
    tags: ["social-media", "brand-campaign", "multi-format", "product-design"],
  },
  {
    id: "d9",
    title: "3D Motion Advertising | Product Showcase",
    category: "digital",
    mediaType: "3D Motion Design",
    sliderInterval: 15000,
    videos: [
      {
        src: "assets/videos/Order Now.mp4",
        caption: "Ginger Shampoo — 9:16 Vertical Ad",
        slideTitle: "Kinetic Brand Identity | Ginger Shampoo",
        slideDescription: "<strong>Concept:</strong> Sensory-focused 3D motion using custom splash physics to represent product texture.<br><br><strong>Execution:</strong> Dynamic framing with falling ginger assets to create a 3D parallax effect.<br><br><strong>Format:</strong> 9:16 Vertical, optimized for high-conversion social media ads.",
      },
      {
        src: "assets/videos/Finish_the_video_with_closeup_202605071208.mp4",
        caption: "Cholesterol Care — Ayurvedic Brand Ad",
        slideTitle: "Holistic Efficacy | Ayurvedic Brand Ad",
        slideDescription: "<strong>Concept:</strong> A macro-to-micro transition visualizing the intersection of nature and clinical results.<br><br><strong>Execution:</strong> Features an internal vascular simulation illustrating the 'Targeted Healing' mechanism.<br><br><strong>Format:</strong> 9:16 Vertical, engineered for high-retention storytelling in Reels and TikTok.",
      },
    ],
    description: "A showcase of premium 3D motion advertising designed for vertical-first social media platforms. Each piece transforms product marketing into cinematic, scroll-stopping content.",
    date: "2026-05-07",
    tags: ["3D-motion", "product-ad", "vertical-video", "social-media"],
  },
  {
    id: "d7",
    title: "The Targeted Cure",
    category: "digital",
    mediaType: "Scientific Cover Illustration",
    sliderInterval: 15000,
    image: "assets/images/MORE.jpg",
    customClass: "object-contain-padding targeted-cure-card",
    images: [
      {
        src: "assets/images/MORE.jpg",
        caption: "Scientific Cover Illustration",
        slideTitle: "The Targeted Cure",
        slideDescription: "Depicts the transition of N-carboxyethyl Chitosan to a localized, drug-releasing lattice.",
        customClass: "object-contain-padding",
        wrapperClass: "modal-slide-contain-wrapper"
      }
    ],
    description: "A technical cover designed for a PhD research journal detailing the delivery of a pH-responsive, self-healing hydrogel for liver cancer therapy.<br><br><strong>Design Execution:</strong><br><br><em>Visual Metaphor:</em> Depicts the transition of N-carboxyethyl Chitosan to a localized, drug-releasing lattice.<br><br><em>The 'How':</em> The golden glow symbolizes the pH-triggered release of anti-cancer agents precisely at the tumor site.<br><br><em>Impact:</em> Blends medical accuracy with high-end 3D visualization to turn complex data into a compelling visual narrative.",
    date: "2026-05-01",
    tags: ["scientific-illustration", "3D-visualization", "cover-art", "medical"],
  },

  // ── Paintings & Crafts (7) ──
  {
    id: "p0",
    title: "Sacred Textures: Physical Art Portfolio",
    category: "paintings",
    mediaType: "Physical Art Portfolio",
    alignCenter: true,
    sliderInterval: 8000,
    customClass: "sacred-textures-card",
    images: [
      {
        src: "assets/images/01.shiva.png",
        caption: "Adiyogi: The Infinite Gaze",
        slideTitle: "Adiyogi: The Infinite Gaze",
        slideDescription: `<div style="margin-bottom:12px; font-weight:600; color:var(--accent); text-transform:uppercase; font-size:0.85rem; letter-spacing:0.05em;">Gouache & Poster Color | 3 x 3 ft.</div><div>A large-scale exploration of meditative stillness, capturing Shiva in a moment of cosmic equilibrium through matte, opaque textures.</div>`,
        customClass: "sacred-textures-img",
        wrapperClass: "sacred-textures-modal-slide"
      },
      {
        src: "assets/images/02.goddess.png",
        caption: "Devi I: The Sacred Archetype",
        slideTitle: "Devi I: The Sacred Archetype",
        slideDescription: `<div style="margin-bottom:12px; font-weight:600; color:var(--accent); text-transform:uppercase; font-size:0.85rem; letter-spacing:0.05em;">Gouache & Poster Color | 1.37 x 0.974 ft.</div><div>A meticulous study of traditional iconography, balancing intricate ornamentation with the fluid, serene lines of the divine feminine.</div>`,
        customClass: "sacred-textures-img",
        wrapperClass: "sacred-textures-modal-slide"
      },
      {
        src: "assets/images/03.godess02.png",
        caption: "Devi II: Rhythms of Grace",
        slideTitle: "Devi II: Rhythms of Grace",
        slideDescription: `<div style="margin-bottom:12px; font-weight:600; color:var(--accent); text-transform:uppercase; font-size:0.85rem; letter-spacing:0.05em;">Gouache & Poster Color | 1.37 x 0.974 ft.</div><div>An exploration of vibrant, protective energy. Sharp, rhythmic strokes define a spiritual presence that feels both ancient and immediate.</div>`,
        customClass: "sacred-textures-img",
        wrapperClass: "sacred-textures-modal-slide"
      }
    ],
    date: "2026-05-08",
    tags: ["painting", "gouache", "traditional-art", "mythology"]
  },
  {
    id: "p1",
    title: "Golden Hour Valley",
    category: "paintings",
    mediaType: "Oil on Canvas",
    image: "assets/images/painting-1.png",
    description: "A serene landscape captured during the fleeting moments of golden hour. Rolling hills cascade into a winding river, with wildflowers dotting the foreground. Created using traditional oil painting techniques with an impressionist approach.",
    date: "2025-10-08",
    tags: ["landscape", "oil", "impressionism"],
  },
  {
    id: "p2",
    title: "Rhythm of Earth",
    category: "paintings",
    mediaType: "Acrylic on Canvas",
    image: "assets/images/painting-2.png",
    description: "An abstract expressionist work exploring human emotion through bold earth-toned brushstrokes. The textured impasto technique creates a tactile surface that invites closer inspection.",
    date: "2025-08-20",
    tags: ["abstract", "expressionist", "acrylic"],
  },
  {
    id: "p3",
    title: "Terracotta Dreams",
    category: "paintings",
    mediaType: "Mixed Media",
    image: "",
    gradient: "linear-gradient(135deg, #3e2723, #5d4037, #795548)",
    description: "A mixed media piece combining clay, fabric, and natural pigments on a wooden panel. Inspired by traditional Bengali craft aesthetics, this work bridges folk art with contemporary expression.",
    date: "2025-06-14",
    tags: ["mixed-media", "folk", "craft"],
  },
  {
    id: "p4",
    title: "Monsoon Reflections",
    category: "paintings",
    mediaType: "Watercolor",
    image: "",
    gradient: "linear-gradient(135deg, #2c3e50, #4a6741, #5a6e3a)",
    description: "Delicate watercolor study of a Bengali village during monsoon season. Wet-on-wet technique captures the diffused light and soft edges characteristic of rainy days.",
    date: "2025-04-30",
    tags: ["watercolor", "village", "monsoon"],
  },
  {
    id: "p5",
    title: "Heritage Weave",
    category: "paintings",
    mediaType: "Textile Art",
    image: "",
    gradient: "linear-gradient(135deg, #4a3728, #6d4c41, #8d6e63)",
    description: "Hand-woven textile piece incorporating traditional Bengali motifs with modern geometric patterns. Natural dyes and handspun cotton honor ancestral craftsmanship.",
    date: "2025-02-17",
    tags: ["textile", "craft", "traditional"],
  },
  {
    id: "p6",
    title: "Still Life: Brass & Bloom",
    category: "paintings",
    mediaType: "Oil on Linen",
    image: "",
    gradient: "linear-gradient(135deg, #33281a, #4e3c2a, #6b5240)",
    description: "Classical still life featuring brass vessels and seasonal flowers arranged in the tradition of Dutch Golden Age masters, rendered with meticulous attention to light and materiality.",
    date: "2025-01-05",
    tags: ["still-life", "classical", "oil"],
  },

  // ── Photography (6) ──
  {
    id: "ph1",
    title: "Urban Solitude",
    category: "photography",
    mediaType: "Street Photography",
    image: "assets/images/photography-1.png",
    description: "A solitary figure navigates rain-soaked streets under the glow of distant streetlamps. Shot on film and processed for high contrast, this image captures the quiet melancholy of urban isolation.",
    date: "2025-12-01",
    tags: ["street", "noir", "rain"],
  },
  {
    id: "ph2",
    title: "Geometry of Light",
    category: "photography",
    mediaType: "Architectural Photography",
    image: "",
    gradient: "linear-gradient(135deg, #1a1a1a, #2d2d2d, #1a1a1a)",
    description: "Minimalist architectural study exploring the interplay of shadow and structure. The stark geometry of modern buildings is reduced to its essential forms through careful framing.",
    date: "2025-10-15",
    tags: ["architecture", "minimal", "shadow"],
  },
  {
    id: "ph3",
    title: "Faces of the Market",
    category: "photography",
    mediaType: "Documentary Photography",
    image: "",
    gradient: "linear-gradient(135deg, #111111, #222222, #111111)",
    description: "An intimate documentary series capturing the expressions and gestures of market vendors in Kolkata. Shot in natural light, each frame tells a story of resilience and daily routine.",
    date: "2025-08-22",
    tags: ["documentary", "portrait", "kolkata"],
  },
  {
    id: "ph4",
    title: "Tidal Whispers",
    category: "photography",
    mediaType: "Landscape Photography",
    image: "",
    gradient: "linear-gradient(135deg, #0d0d0d, #1c1c1c, #0d0d0d)",
    description: "Long-exposure seascape capturing the ethereal movement of waves against weathered coastal rocks. The silky water creates a dreamlike contrast against the sharp geological forms.",
    date: "2025-06-09",
    tags: ["landscape", "long-exposure", "sea"],
  },
  {
    id: "ph5",
    title: "The Last Train",
    category: "photography",
    mediaType: "Fine Art Photography",
    image: "",
    gradient: "linear-gradient(135deg, #151515, #252525, #151515)",
    description: "A cinematic study of Howrah Station at the end of the day. The final passengers cast long shadows across the platform, creating a visual poem about departure and transition.",
    date: "2025-04-18",
    tags: ["fine-art", "station", "cinematic"],
  },
  {
    id: "ph6",
    title: "Patina of Time",
    category: "photography",
    mediaType: "Detail Photography",
    image: "",
    gradient: "linear-gradient(135deg, #1a1a1a, #0d0d0d, #1a1a1a)",
    description: "Macro study of weathered surfaces — peeling paint, rusted iron, crumbling plaster. These intimate details of decay reveal unexpected beauty in the passage of time.",
    date: "2025-02-28",
    tags: ["macro", "texture", "decay"],
  },
];

// ─── Blog Posts ──────────────────────────────────────────────
const BLOG_POSTS = [
  {
    id: "b1",
    title: "The Intersection of Traditional and Digital Art",
    excerpt: "Exploring how classical painting techniques inform my digital illustration process and why understanding both worlds creates stronger visual narratives.",
    content: `<p>In an age where digital tools can simulate almost any physical medium, it's tempting to view traditional and digital art as separate disciplines. But in my experience, they're deeply intertwined — each informing and enriching the other.</p>
<p>When I sit down to create a digital illustration, my hand still remembers the weight of a loaded brush, the resistance of textured canvas, the unpredictable bleed of watercolor on wet paper. These physical memories shape my digital brushstrokes in ways that purely digital training never could.</p>
<p>Conversely, working digitally has sharpened my understanding of color theory and composition. The ability to experiment endlessly without wasting materials has made me bolder in my traditional work — more willing to take risks, more confident in unconventional palettes.</p>
<p>The artists I admire most move fluidly between mediums. They understand that the medium is a vehicle, not a destination. What matters is the visual story you're telling and the emotional response you're crafting.</p>
<p>My advice to emerging artists: don't choose sides. Learn to paint with pigment and pixels alike. Let each practice strengthen the other. The synthesis is where the magic lives.</p>`,
    date: "2025-11-20",
    tags: ["process", "digital-art", "traditional"],
    readTime: "5 min read",
  },
  {
    id: "b2",
    title: "Capturing Kolkata: A Photographer's Love Letter",
    excerpt: "Behind-the-scenes insights from my ongoing documentary photography project documenting the streets, markets, and faces of Kolkata through the seasons.",
    content: `<p>Kolkata is a city that photographs itself. Every corner offers a composition — the geometric shadows of colonial architecture, the vibrant chaos of Gariahat Market, the quiet dignity of a chai vendor at dawn.</p>
<p>For the past two years, I've been working on a documentary project that attempts to capture the soul of this city across seasons. The monsoon transforms streets into mirrors; winter light turns ordinary buildings golden; summer heat creates shimmering hazes that lend everything a dreamlike quality.</p>
<p>The most important lesson Kolkata has taught me as a photographer is patience. The decisive moment doesn't arrive on schedule. You have to be present, alert, and willing to stand in the same spot for hours waiting for the light, the gesture, the convergence of elements that makes a photograph sing.</p>
<p>I shoot primarily in black and white because it strips away the distraction of color and forces both photographer and viewer to focus on form, light, and emotion. Color is beautiful, but monochrome is honest.</p>`,
    date: "2025-09-05",
    tags: ["photography", "kolkata", "documentary"],
    readTime: "4 min read",
  },
  {
    id: "b3",
    title: "Design Thinking in Graphic Design: Beyond Aesthetics",
    excerpt: "Why the most impactful graphic design starts with research, empathy, and strategy — not with opening Photoshop. A case study from a recent branding project.",
    content: `<p>Beautiful design that doesn't solve a problem is decoration. And there's nothing wrong with decoration — but if a client is paying you to build a brand identity, they need more than pretty colors and trendy typefaces.</p>
<p>My design process always starts with research. Who is the audience? What are the competitors doing? What emotional response should the brand evoke? These questions must be answered before a single pixel is placed.</p>
<p>For a recent fintech branding project, I spent two full weeks on research before opening any design software. I interviewed stakeholders, analyzed competitor brand systems, studied color psychology specific to financial services, and mapped the user journey from first impression to conversion.</p>
<p>The resulting brand identity wasn't just visually striking — it was strategically sound. Every design decision could be traced back to a research insight. The client didn't just get a logo; they got a complete visual language backed by data and empathy.</p>
<p>This is design thinking applied to graphic design: a methodology that puts understanding before execution, strategy before style. The aesthetics follow naturally when the foundation is solid.</p>`,
    date: "2025-07-12",
    tags: ["design-thinking", "branding", "process"],
    readTime: "6 min read",
  },
];

// ─── Seed Comments ───────────────────────────────────────────
const SEED_COMMENTS = [
  {
    id: "c1",
    artworkId: "d1",
    author: "Arjun Mehta",
    message: "The depth of light in this piece is incredible. The way the neon reflections play off the wet surfaces gives it an almost cinematic quality. Truly inspiring work!",
    timestamp: "2025-12-10T14:30:00Z",
  },
  {
    id: "c2",
    artworkId: "p1",
    author: "Priya Sharma",
    message: "This painting transports me to a place I've never been but somehow remember. The golden light is so warm and inviting — beautiful use of the impressionist palette.",
    timestamp: "2025-11-25T09:15:00Z",
  },
];

// ─── Data Access Helpers ─────────────────────────────────────

/** Get all artworks, optionally filtered by category */
function getArtworks(category = null) {
  if (!category || category === "all") return [...ARTWORKS];
  return ARTWORKS.filter((a) => a.category === category);
}

/** Get a single artwork by ID */
function getArtworkById(id) {
  return ARTWORKS.find((a) => a.id === id) || null;
}

/** Get theme config for a category */
function getTheme(slug) {
  return THEMES[slug] || THEMES.digital;
}

/** Get all blog posts */
function getBlogPosts() {
  return [...BLOG_POSTS];
}

/** Get a single blog post by ID */
function getBlogPostById(id) {
  return BLOG_POSTS.find((p) => p.id === id) || null;
}

// ─── Comments (localStorage-backed) ─────────────────────────
const COMMENTS_KEY = "portfolio_comments";

function _loadComments() {
  try {
    const stored = localStorage.getItem(COMMENTS_KEY);
    if (stored) return JSON.parse(stored);
  } catch (_) { /* ignore */ }
  // First run — seed with sample comments
  _saveComments(SEED_COMMENTS);
  return [...SEED_COMMENTS];
}

function _saveComments(comments) {
  try {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
  } catch (_) { /* ignore */ }
}

/** Get comments for a specific artwork */
function getComments(artworkId) {
  return _loadComments().filter((c) => c.artworkId === artworkId);
}

/** Add a comment to an artwork */
function addComment(artworkId, author, message) {
  const comments = _loadComments();
  const newComment = {
    id: "c" + Date.now(),
    artworkId,
    author: author.trim(),
    message: message.trim(),
    timestamp: new Date().toISOString(),
  };
  comments.push(newComment);
  _saveComments(comments);
  return newComment;
}

// ─── Contact Form (logs to console) ──────────────────────────
function submitContactForm(data) {
  console.log("📬 Contact form submission:", data);
  // In production, this would POST to an API
  return { success: true, message: "Thank you! Your message has been sent." };
}
