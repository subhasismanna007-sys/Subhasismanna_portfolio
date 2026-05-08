/* ============================================================
   APP.JS — Main Application Logic
   Subhasis Manna Portfolio
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initNavigation();
  renderGalleries();
  renderBlog();
  renderSocialLinks();
  initContactForm();
  initScrollAnimations();
  initParallax();
});

/* ── Hero Particles ── */
function initParticles() {
  const container = document.getElementById("heroParticles");
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (8 + Math.random() * 12) + "s";
    p.style.animationDelay = Math.random() * 10 + "s";
    p.style.width = p.style.height = (2 + Math.random() * 3) + "px";
    container.appendChild(p);
  }
}

/* ── Navigation ── */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  const allLinks = links.querySelectorAll("a");

  // Scroll state
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 60);
    lastScroll = y;
    updateActiveLink();
  });

  // Mobile menu
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    links.classList.toggle("open");
  });

  // Smooth scroll + close mobile menu
  allLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      toggle.classList.remove("active");
      links.classList.remove("open");
    });
  });
}

function updateActiveLink() {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a");
  let current = "";
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.id;
  });
  links.forEach(l => {
    l.classList.toggle("active", l.getAttribute("href") === "#" + current);
  });
}

/* ── Render Galleries ── */
function renderGalleries() {
  renderGallery("digitalGallery", "digital");
  renderGallery("paintingsGallery", "paintings");
  renderGallery("photographyGallery", "photography");
}

function renderGallery(containerId, category) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = getArtworks(category);
  container.innerHTML = items.map((art, i) => createGalleryCard(art, i)).join("");

  // Attach click handlers (skip clicks on slider dots)
  container.querySelectorAll(".gallery-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-dot") || e.target.closest(".card-dots")) return;
      openArtworkModal(card.dataset.id);
    });
  });

  // Init card-level mini-sliders
  initCardSliders(container);
}

function createGalleryCard(art, index) {
  let imageHTML;
  if (art.videos && art.videos.length > 0) {
    // Multi-video slider card
    const slides = art.videos.map((vid, i) =>
      `<div class="card-slide${i === 0 ? ' active' : ''}" data-index="${i}" data-aspect="portrait">
         <video src="${vid.src}" muted playsinline preload="metadata" loading="lazy"></video>
       </div>`
    ).join("");
    const dots = art.videos.map((_, i) =>
      `<button class="card-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
    ).join("");
    imageHTML = `<div class="card-slider" data-auto="${art.sliderInterval || 15000}" data-type="video">${slides}<div class="card-dots">${dots}</div></div>`;
  } else if (art.images && art.images.length > 0) {
    // Multi-image slider card
    const slides = art.images.map((img, i) =>
      `<div class="card-slide${i === 0 ? ' active' : ''}" data-index="${i}" data-aspect="${img.aspect || 'auto'}">
         <div style="display: flex; justify-content: center; align-items: center; width: 100%; height: 100%;">
           <img src="${img.src}" alt="${art.title} - ${img.caption}" loading="lazy" onerror="console.log('Image failed to load:', this.src)">
         </div>
       </div>`
    ).join("");
    const dots = art.images.map((_, i) =>
      `<button class="card-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
    ).join("");
    imageHTML = `<div class="card-slider" data-auto="${art.sliderInterval || 15000}">${slides}<div class="card-dots">${dots}</div></div>`;
  } else if (art.image) {
    imageHTML = `<img src="${art.image}" alt="${art.title}" loading="lazy">`;
  } else {
    imageHTML = `<div class="gradient-placeholder" style="background:${art.gradient || 'linear-gradient(135deg,#1a1a2e,#16213e)'}">
         <i class="fas fa-image"></i>
       </div>`;
  }

  const tagsHTML = art.tags.map(t => `<span>${t}</span>`).join("");
  const dateStr = new Date(art.date).toLocaleDateString("en-US", { year: "numeric", month: "short" });

  return `
    <div class="gallery-card reveal reveal-delay-${(index % 4) + 1} ${art.customClass || ''}" data-id="${art.id}">
      <div class="card-image">
        ${imageHTML}
        <div class="card-overlay"></div>
      </div>
      <div class="card-body">
        <div class="card-category">${art.mediaType}</div>
        <h3>${art.title}</h3>
        <p>${art.description}</p>
        <div class="card-date"><i class="far fa-calendar"></i> ${dateStr}</div>
        <div class="card-tags">${tagsHTML}</div>
      </div>
    </div>`;
}

/* ── Artwork Modal ── */
let _modalSliderInterval = null;

function openArtworkModal(artId) {
  const art = getArtworkById(artId);
  if (!art) return;

  // Clear any existing modal slider interval
  if (_modalSliderInterval) { clearInterval(_modalSliderInterval); _modalSliderInterval = null; }

  const modal = document.getElementById("artworkModal");
  const imgContainer = document.getElementById("modalImage");
  const infoContainer = document.getElementById("modalInfo");

  // Image, Video, or Slider
  if (art.videos && art.videos.length > 0) {
    imgContainer.innerHTML = buildModalVideoSlider(art);
    const dateStr = new Date(art.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    // Build dynamic description area
    infoContainer.innerHTML = `
      <div class="modal-category">${art.mediaType}</div>
      <h2 class="modal-sync-title">${art.videos[0].slideTitle}</h2>
      <div class="modal-meta">
        <span><i class="far fa-calendar"></i> ${dateStr}</span>
        <span><i class="fas fa-layer-group"></i> ${art.category}</span>
      </div>
      <p class="modal-description modal-sync-desc">${art.videos[0].slideDescription}</p>`;
    // Init slider with caption sync callback
    initModalSlider(imgContainer, art.videos.length, (idx) => {
      const v = art.videos[idx];
      const titleEl = infoContainer.querySelector('.modal-sync-title');
      const descEl = infoContainer.querySelector('.modal-sync-desc');
      if (titleEl) { titleEl.classList.add('fade-swap'); setTimeout(() => { titleEl.innerHTML = v.slideTitle; titleEl.classList.remove('fade-swap'); }, 500); }
      if (descEl) { descEl.classList.add('fade-swap'); setTimeout(() => { descEl.innerHTML = v.slideDescription; descEl.classList.remove('fade-swap'); }, 500); }
      // Pause all videos, play active
      imgContainer.querySelectorAll('.modal-slide video').forEach(vid => { vid.pause(); });
      const activeVid = imgContainer.querySelector(`.modal-slide[data-index="${idx}"] video`);
      if (activeVid) activeVid.play().catch(() => {});
    });
    // Autoplay first video
    const firstVid = imgContainer.querySelector('.modal-slide.active video');
    if (firstVid) firstVid.play().catch(() => {});
  } else if (art.images && art.images.length > 0) {
    imgContainer.innerHTML = buildModalSlider(art);
    if (art.images[0].slideTitle) {
      const dateStr = new Date(art.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      const alignClass = art.alignCenter ? "text-center" : "";
      infoContainer.innerHTML = `
        <div class="modal-category ${alignClass}">${art.mediaType}</div>
        <h2 class="modal-sync-title ${alignClass}">${art.images[0].slideTitle}</h2>
        <div class="modal-meta ${alignClass}" ${art.alignCenter ? 'style="justify-content: center;"' : ''}>
          <span><i class="far fa-calendar"></i> ${dateStr}</span>
          <span><i class="fas fa-layer-group"></i> ${art.category}</span>
        </div>
        <p class="modal-description modal-sync-desc ${alignClass}">${art.images[0].slideDescription}</p>`;
      initModalSlider(imgContainer, art.images.length, (idx) => {
        const img = art.images[idx];
        const titleEl = infoContainer.querySelector('.modal-sync-title');
        const descEl = infoContainer.querySelector('.modal-sync-desc');
        if (titleEl) { titleEl.classList.add('fade-swap'); setTimeout(() => { titleEl.innerHTML = img.slideTitle || art.title; titleEl.classList.remove('fade-swap'); }, 500); }
        if (descEl) { descEl.classList.add('fade-swap'); setTimeout(() => { descEl.innerHTML = img.slideDescription || art.description; descEl.classList.remove('fade-swap'); }, 500); }
      }, art.sliderInterval || 15000);
    } else {
      initModalSlider(imgContainer, art.images.length, null, art.sliderInterval || 15000);
    }
  } else if (art.image) {
    imgContainer.innerHTML = `<img src="${art.image}" alt="${art.title}">`;
  } else {
    imgContainer.innerHTML = `<div class="gradient-placeholder" style="background:${art.gradient || 'linear-gradient(135deg,#1a1a2e,#16213e)'}"><i class="fas fa-image"></i></div>`;
  }

  // Info (only for non-video types — video already set above)
  if (!(art.videos && art.videos.length > 0)) {
    const dateStr = new Date(art.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    infoContainer.innerHTML = `
      <div class="modal-category">${art.mediaType}</div>
      <h2>${art.title}</h2>
      <div class="modal-meta">
        <span><i class="far fa-calendar"></i> ${dateStr}</span>
        <span><i class="fas fa-layer-group"></i> ${art.category}</span>
      </div>
      <p class="modal-description">${art.description}</p>`;
  }

  // Comments
  renderComments(artId);
  setupCommentForm(artId);

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeArtworkModal() {
  if (_modalSliderInterval) { clearInterval(_modalSliderInterval); _modalSliderInterval = null; }
  // Pause all modal videos
  document.querySelectorAll('#artworkModal video').forEach(v => v.pause());
  const modal = document.getElementById("artworkModal");
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// Close handlers
document.getElementById("modalClose").addEventListener("click", closeArtworkModal);
document.getElementById("artworkModal").addEventListener("click", (e) => {
  if (e.target.id === "artworkModal") closeArtworkModal();
});

/* ── Comments ── */
function renderComments(artworkId) {
  const list = document.getElementById("commentsList");
  const comments = getComments(artworkId);

  if (comments.length === 0) {
    list.innerHTML = `<div class="no-comments">No comments yet. Be the first to share your thoughts!</div>`;
    return;
  }

  list.innerHTML = comments.map(c => {
    const d = new Date(c.timestamp);
    const dateStr = d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    return `
      <div class="comment-item">
        <div class="comment-header">
          <span class="comment-author"><i class="fas fa-user-circle"></i> ${escapeHTML(c.author)}</span>
          <span class="comment-date">${dateStr}</span>
        </div>
        <p class="comment-message">${escapeHTML(c.message)}</p>
      </div>`;
  }).join("");
}

function setupCommentForm(artworkId) {
  const btn = document.getElementById("commentSubmit");
  // Remove old listener by cloning
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  newBtn.addEventListener("click", () => {
    const author = document.getElementById("commentAuthor").value.trim();
    const message = document.getElementById("commentMessage").value.trim();
    if (!author || !message) return;

    addComment(artworkId, author, message);
    document.getElementById("commentAuthor").value = "";
    document.getElementById("commentMessage").value = "";
    renderComments(artworkId);
  });
}

/* ── Blog ── */
function renderBlog() {
  const grid = document.getElementById("blogGrid");
  if (!grid) return;
  const posts = getBlogPosts();
  grid.innerHTML = posts.map((post, i) => {
    const dateStr = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    const tagsHTML = post.tags.map(t => `<span>${t}</span>`).join("");
    return `
      <div class="blog-card reveal reveal-delay-${(i % 3) + 1}" data-id="${post.id}">
        <div class="blog-card-body">
          <div class="blog-card-meta">
            <span><i class="far fa-calendar"></i> ${dateStr}</span>
            <span class="read-time"><i class="far fa-clock"></i> ${post.readTime}</span>
          </div>
          <h3>${post.title}</h3>
          <p class="excerpt">${post.excerpt}</p>
          <div class="blog-card-tags">${tagsHTML}</div>
        </div>
      </div>`;
  }).join("");

  grid.querySelectorAll(".blog-card").forEach(card => {
    card.addEventListener("click", () => openBlogModal(card.dataset.id));
  });
}

function openBlogModal(postId) {
  const post = getBlogPostById(postId);
  if (!post) return;
  const modal = document.getElementById("blogModal");
  const content = document.getElementById("blogModalContent");
  const dateStr = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  content.innerHTML = `
    <button class="blog-modal-close" id="blogModalCloseInner"><i class="fas fa-times"></i></button>
    <h2>${post.title}</h2>
    <div class="blog-meta"><i class="far fa-calendar"></i> ${dateStr} &nbsp;|&nbsp; <i class="far fa-clock"></i> ${post.readTime}</div>
    <div class="blog-body">${post.content}</div>`;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  content.querySelector("#blogModalCloseInner").addEventListener("click", closeBlogModal);
}

function closeBlogModal() {
  document.getElementById("blogModal").classList.remove("active");
  document.body.style.overflow = "";
}

document.getElementById("blogModal").addEventListener("click", (e) => {
  if (e.target.id === "blogModal") closeBlogModal();
});

/* ── Social Links ── */
function renderSocialLinks() {
  const container = document.getElementById("socialLinks");
  if (!container) return;
  const socials = OWNER.social;
  container.innerHTML = Object.values(socials).map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label}">
       <i class="${s.icon}"></i>
     </a>`
  ).join("");
}

/* ── Contact Form ── */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = {
      name: document.getElementById("contactName").value,
      email: document.getElementById("contactEmail").value,
      subject: document.getElementById("contactSubject").value,
      message: document.getElementById("contactMessage").value,
    };
    const result = submitContactForm(data);
    if (result.success) {
      form.reset();
      const success = document.getElementById("formSuccess");
      success.style.display = "block";
      setTimeout(() => { success.style.display = "none"; }, 4000);
    }
  });
}

/* ── Scroll Reveal Animations ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* ── Parallax ── */
function initParallax() {
  const heroBg = document.getElementById("heroBg");
  if (!heroBg) return;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `scale(1.1) translateY(${y * 0.3}px)`;
    }
  }, { passive: true });
}

/* ── Utilities ── */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ── Image & Video Slider System ── */

/** Build modal slider HTML (images) */
function buildModalSlider(art) {
  const slides = art.images.map((img, i) =>
    `<div class="modal-slide${i === 0 ? ' active' : ''}${img.wrapperClass ? ' ' + img.wrapperClass : ''}" data-index="${i}" data-aspect="${img.aspect || 'auto'}">
       <div style="display: flex; justify-content: center; align-items: center; width: 100%; height: 100%;">
         <img src="${img.src}" alt="${art.title}" ${img.customClass ? `class="${img.customClass}"` : ''} onerror="console.log('Image failed to load:', this.src)">
       </div>
       ${img.caption ? `<div class="slide-caption">${img.caption}</div>` : ''}
     </div>`
  ).join("");
  const dots = art.images.map((_, i) =>
    `<button class="slider-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");
  return `
    <div class="modal-slider">
      <div class="slider-track">${slides}</div>
      <button class="slider-arrow slider-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
      <button class="slider-arrow slider-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
      <div class="slider-dots">${dots}</div>
    </div>`;
}

/** Build modal slider HTML (videos) */
function buildModalVideoSlider(art) {
  const slides = art.videos.map((vid, i) =>
    `<div class="modal-slide modal-slide--video${i === 0 ? ' active' : ''}" data-index="${i}">
       <video src="${vid.src}" muted loop playsinline preload="metadata"></video>
       <div class="slide-caption">${vid.caption}</div>
     </div>`
  ).join("");
  const dots = art.videos.map((_, i) =>
    `<button class="slider-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");
  return `
    <div class="modal-slider">
      <div class="slider-track">${slides}</div>
      <button class="slider-arrow slider-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
      <button class="slider-arrow slider-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
      <button class="slider-mute-btn" aria-label="Toggle Audio"><i class="fas fa-volume-mute"></i></button>
      <div class="slider-dots">${dots}</div>
    </div>`;
}

/** Init modal slider with auto-play, arrows, dots, touch/swipe, and optional onSlideChange callback */
function initModalSlider(container, count, onSlideChange, autoInterval = 15000) {
  let current = 0;
  const slider = container.querySelector(".modal-slider");
  if (!slider) return;

  const slides = slider.querySelectorAll(".modal-slide");
  const dots = slider.querySelectorAll(".slider-dot");
  const prevBtn = slider.querySelector(".slider-prev");
  const nextBtn = slider.querySelector(".slider-next");
  const muteBtn = slider.querySelector(".slider-mute-btn");

  let isMuted = true;
  if (muteBtn) {
    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      isMuted = !isMuted;
      const icon = muteBtn.querySelector("i");
      if (isMuted) {
        icon.classList.replace("fa-volume-up", "fa-volume-mute");
      } else {
        icon.classList.replace("fa-volume-mute", "fa-volume-up");
      }
      slides.forEach(slide => {
        const vid = slide.querySelector("video");
        if (vid) {
          vid.muted = isMuted;
          if (!isMuted) vid.volume = 0.8;
        }
      });
      // Ensure the active video immediately applies the change
      const activeVid = slider.querySelector(".modal-slide.active video");
      if (activeVid && !isMuted) {
        // The first click 'unlocks' audio context by executing play() during a user gesture
        activeVid.play().catch(() => {});
      }
    });
  }

  function goTo(idx) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (idx + count) % count;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
    if (onSlideChange) onSlideChange(current);
  }

  prevBtn.addEventListener("click", (e) => { e.stopPropagation(); goTo(current - 1); resetAutoplay(); });
  nextBtn.addEventListener("click", (e) => { e.stopPropagation(); goTo(current + 1); resetAutoplay(); });
  dots.forEach(dot => {
    dot.addEventListener("click", (e) => { e.stopPropagation(); goTo(+dot.dataset.index); resetAutoplay(); });
  });

  // Auto-play at interval
  function startAutoplay() { _modalSliderInterval = setInterval(() => goTo(current + 1), autoInterval); }
  function resetAutoplay() {
    if (_modalSliderInterval) clearInterval(_modalSliderInterval);
    startAutoplay();
  }
  startAutoplay();

  // Touch / Swipe support
  let touchStartX = 0, touchEndX = 0;
  slider.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAutoplay();
    }
  }, { passive: true });

  // Mouse drag support (desktop swipe)
  let mouseDown = false, mouseStartX = 0;
  slider.addEventListener("mousedown", (e) => { mouseDown = true; mouseStartX = e.clientX; e.preventDefault(); });
  slider.addEventListener("mousemove", (e) => { if (mouseDown) e.preventDefault(); });
  slider.addEventListener("mouseup", (e) => {
    if (!mouseDown) return;
    mouseDown = false;
    const diff = mouseStartX - e.clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetAutoplay();
    }
  });
  slider.addEventListener("mouseleave", () => { mouseDown = false; });
}

/** Init card-level mini-sliders (dots only, auto-play) */
function initCardSliders(container) {
  container.querySelectorAll(".card-slider").forEach(slider => {
    const slides = slider.querySelectorAll(".card-slide");
    const dots = slider.querySelectorAll(".card-dot");
    const count = slides.length;
    if (count <= 1) return;
    let current = 0;

    function goTo(idx) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (idx + count) % count;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }

    dots.forEach(dot => {
      dot.addEventListener("click", (e) => { e.stopPropagation(); goTo(+dot.dataset.index); });
    });

    // Auto-play at 15s
    const interval = +slider.dataset.auto || 15000;
    setInterval(() => goTo(current + 1), interval);

    // Touch/swipe on card slider
    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(current + 1) : goTo(current - 1);
      }
    }, { passive: true });
  });
}

/* ── Keyboard: ESC to close modals ── */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeArtworkModal();
    closeBlogModal();
  }
});
