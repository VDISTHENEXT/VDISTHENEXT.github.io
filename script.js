/*
  ========================================================================
  PROJECT: VD Portfolio — Two Worlds, One Identity
  FILE:    script.js
  UPDATED: Photo Integration — Interactive Gallery Filters & Lightbox
  ========================================================================

  This file uses clean, beginner-friendly vanilla JavaScript (no libraries).
  Right now it powers:
  1. Gallery category filter buttons (Engineering, Robotics, Achievements, etc.)
  2. Expandable photo gallery lightbox using the native HTML5 <dialog> tag
     (supports clicking the Close button, pressing Escape, or clicking outside)

  Note: index.html loads this file with `defer`, so the HTML elements are
  already ready when the code below runs.
*/


/* ========================================================================
   1. GALLERY CATEGORY FILTERING
   Reads each button's data-filter value and shows matching gallery items.
   Items can belong to multiple categories separated by spaces, for example:
   data-category="engineering robotics competitions"
   ======================================================================== */
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    // Update the active button highlight
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    // Show matching items and hide the rest using the HTML `hidden` attribute
    galleryItems.forEach((item) => {
      const itemCategories = item.dataset.category
        ? item.dataset.category.split(" ")
        : [];

      const shouldShow =
        selectedCategory === "all" || itemCategories.includes(selectedCategory);

      item.hidden = !shouldShow;
    });
  });
});


/* ========================================================================
   2. EXPANDABLE GALLERY LIGHTBOX (<dialog>)
   Clicking any real gallery photograph opens it enlarged with its caption.
   ======================================================================== */
const lightboxDialog = document.getElementById("lightbox-dialog");
const lightboxContent = document.getElementById("lightbox-content");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseButton = document.getElementById("lightbox-close");
const galleryTriggers = document.querySelectorAll(".gallery-trigger");

// Remember which photo button opened the lightbox so we can return focus cleanly
let lastFocusedTrigger = null;

function openLightbox(trigger) {
  if (!lightboxDialog || !lightboxContent || !lightboxCaption) {
    return;
  }

  lastFocusedTrigger = trigger;

  // Create a fresh <img> element for the enlarged photo
  const enlargedImage = document.createElement("img");
  enlargedImage.src = trigger.dataset.lightboxSrc;
  enlargedImage.alt = trigger.dataset.lightboxAlt || "Expanded gallery photograph";

  // Clear previous image and insert the new one
  lightboxContent.innerHTML = "";
  lightboxContent.appendChild(enlargedImage);
  lightboxCaption.textContent = trigger.dataset.lightboxCaption || "";

  // Open as a modal dialog (automatically handles Escape key & background dim)
  lightboxDialog.showModal();
}

function closeLightbox() {
  if (lightboxDialog && lightboxDialog.open) {
    lightboxDialog.close();
  }
}

// Open lightbox when a gallery photograph button is clicked
galleryTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openLightbox(trigger);
  });
});

// Close when clicking the Close button
if (lightboxCloseButton) {
  lightboxCloseButton.addEventListener("click", closeLightbox);
}

// Close when clicking on the dark backdrop outside the image box
if (lightboxDialog) {
  lightboxDialog.addEventListener("click", (event) => {
    if (event.target === lightboxDialog) {
      closeLightbox();
    }
  });

  // Restore keyboard focus to the button the visitor clicked
  lightboxDialog.addEventListener("close", () => {
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  });
}

/* ========================================================================
   3. SUBTLE SCROLL REVEAL ANIMATIONS (IntersectionObserver)
   Gently fades photographs and editorial spreads into view as you scroll.
   Automatically shows everything immediately if reduced motion is enabled.
   ======================================================================== */
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (revealElements.length > 0) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    // Respect accessibility preferences & older browsers
    revealElements.forEach((element) => element.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Stop observing once revealed so it doesn't replay awkwardly
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  }
}

/* ========================================================================
   4. SUBTLE CURSOR-RESPONSIVE HERO LIGHTING
   Moves a soft champagne-gold atmospheric glow gently with the mouse
   inside the hero section by updating two CSS variables.
   ======================================================================== */
const heroSection = document.getElementById("home");

if (heroSection && !prefersReducedMotion) {
  heroSection.addEventListener("pointermove", (event) => {
    const rect = heroSection.getBoundingClientRect();
    const xPercent = ((event.clientX - rect.left) / rect.width) * 100;
    const yPercent = ((event.clientY - rect.top) / rect.height) * 100;

    heroSection.style.setProperty("--cursor-x", `${xPercent}%`);
    heroSection.style.setProperty("--cursor-y", `${yPercent}%`);
  });

  // Gently return the ambient light to the central VD monogram when leaving
  heroSection.addEventListener("pointerleave", () => {
    heroSection.style.setProperty("--cursor-x", "50%");
    heroSection.style.setProperty("--cursor-y", "48%");
  });
}

/* ========================================================================
   5. SUBTLE HERO IDENTITY TYPING ANIMATION
   Cycles calmly through your personal and creative identities.
   Skipped automatically if the visitor prefers reduced motion.
   ======================================================================== */
const typingTarget = document.getElementById("typing-role");
const identities = [
  "Computer Science Student",
  "Aspiring AI & ML Engineer",
  "Musician",
  "Actor and Performer",
  "Aspiring Filmmaker",
  "Aspiring Startup Founder"
];

if (typingTarget && !prefersReducedMotion) {
  let roleIndex = 0;
  let charIndex = identities[0].length;
  let isDeleting = true;

  function stepTyping() {
    const currentRole = identities[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      typingTarget.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % identities.length;
        window.setTimeout(stepTyping, 320);
        return;
      }
      window.setTimeout(stepTyping, 42);
    } else {
      charIndex += 1;
      typingTarget.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        isDeleting = true;
        window.setTimeout(stepTyping, 2200);
        return;
      }
      window.setTimeout(stepTyping, 72);
    }
  }

  // Pause briefly on the opening role before cycling
  window.setTimeout(stepTyping, 2400);
}

console.log("VD Portfolio ready — VD monogram hero, typing role, cursor glow, gallery & scroll reveals active.");
