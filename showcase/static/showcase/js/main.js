document.addEventListener("DOMContentLoaded", () => {
  // 1. Custom macOS Loader
  const loader = document.getElementById("macos-loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => loader.classList.add("is-hidden"), 250);
    });
    setTimeout(() => loader.classList.add("is-hidden"), 1200);
  }

  // 2. Light / Dark Mode Toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("samiya-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("samiya-theme", next);
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isHidden = mobileDrawer.hasAttribute("hidden");
      if (isHidden) {
        mobileDrawer.removeAttribute("hidden");
        mobileBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileDrawer.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.setAttribute("hidden", "");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Scroll Reveal & Skill Bar Animation
  const revealEls = document.querySelectorAll(".reveal");
  const skillItems = document.querySelectorAll(".skill-item");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealEls.forEach((el) => observer.observe(el));

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const level = entry.target.getAttribute("data-level") || "60";
          const fill = entry.target.querySelector(".skill-fill");
          if (fill) fill.style.width = `${level}%`;
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  skillItems.forEach((item) => skillObserver.observe(item));

  // 5. Active Navigation Indicator & Back-to-Top
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-link");
  const backToTop = document.getElementById("back-to-top");

  const updateScrollState = () => {
    const scrollY = window.scrollY;
    if (backToTop) {
      if (scrollY > 420) backToTop.removeAttribute("hidden");
      else backToTop.setAttribute("hidden", "");
    }

    let currentId = "home";
    sections.forEach((sec) => {
      if (scrollY >= sec.offsetTop - 160) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === currentId);
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 6. Hobby Image Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".hobby-card[data-lightbox-src]").forEach((card) => {
    card.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxTitle) return;
      lightboxImg.src = card.getAttribute("data-lightbox-src");
      lightboxImg.alt = card.getAttribute("data-lightbox-title") || "";
      lightboxTitle.textContent = card.getAttribute("data-lightbox-title") || "Preview";
      lightbox.removeAttribute("hidden");
    });
  });

  const closeLightbox = () => {
    if (lightbox) lightbox.setAttribute("hidden", "");
  };

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target.classList.contains("lightbox-backdrop")) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 7. Toast Helper & AJAX Contact Form
  const toastContainer = document.getElementById("toast-container");
  const showToast = (message, type = "success") => {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `toast glass-panel toast-${type}`;
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 4500);
  };

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      contactForm.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));

      const submitBtn = document.getElementById("submit-btn");
      if (submitBtn) submitBtn.disabled = true;

      try {
        const response = await fetch(contactForm.action || window.location.href, {
          method: "POST",
          headers: { "X-Requested-With": "XMLHttpRequest" },
          body: new FormData(contactForm),
        });
        const data = await response.json();

        if (response.ok && data.success) {
          showToast(data.message, "success");
          contactForm.reset();
        } else {
          if (data.errors) {
            Object.entries(data.errors).forEach(([field, errs]) => {
              const errEl = contactForm.querySelector(`.field-error[data-field="${field}"]`);
              if (errEl && errs.length) errEl.textContent = errs[0];
            });
          }
          showToast(data.message || "Please check your input and try again.", "error");
        }
      } catch {
        showToast("Network error. Please try again.", "error");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});
