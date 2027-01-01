const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

function setMenuOpen(open) {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  navigation.classList.toggle("is-open", open);
  navigation.inert = !open;
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

const desktopQuery = window.matchMedia("(min-width: 821px)");
desktopQuery.addEventListener?.("change", (event) => {
  if (event.matches) setMenuOpen(false);
});

const revealItems = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

  revealItems.forEach((item) => observer.observe(item));
}

document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    const frame=img.closest(".dish-photo,.hero-visual,.intro-image,.gallery-grid,.visit-image,.manifesto-photo,.feature-image");
    frame?.classList.add("image-unavailable");
    img.hidden=true;
  },{once:true});
});
