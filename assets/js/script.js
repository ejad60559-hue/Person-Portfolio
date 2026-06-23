const menuToggles = document.querySelectorAll("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const backTop = document.querySelector("[data-back-top]");
const lightbox = document.querySelector("[data-lightbox-panel]");
const lightboxImg = lightbox?.querySelector("img");
const lightboxCaption = lightbox?.querySelector("p");
const lightboxClose = document.querySelector("[data-lightbox-close]");

if (menuToggles.length && mobileNav) {
  const setMenuState = (isOpen) => {
    menuToggles.forEach((toggle) => {
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  };

  menuToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      setMenuState(isOpen);
    });
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      setMenuState(false);
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", () => {
  if (!backTop) return;
  backTop.classList.toggle("is-visible", window.scrollY > 600);
});

backTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function openLightbox(frame) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  const image = frame.querySelector("img");
  const caption = frame.querySelector("figcaption");
  if (!image) return;
  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt || "";
  lightboxCaption.textContent = caption?.textContent || image.alt || "";
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImg.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-lightbox]").forEach((frame) => {
  frame.setAttribute("tabindex", "0");
  frame.addEventListener("click", () => openLightbox(frame));
  frame.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox(frame);
    }
  });
});

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});
