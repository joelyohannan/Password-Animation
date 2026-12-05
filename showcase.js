// Scroll reveal, parallax movement, and mobile navigation interactions.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const motionSection = document.querySelector(".motion-section");
const motionBackdrop = document.querySelector(".motion-backdrop");

function updateParallax() {
  if (!motionSection || !motionBackdrop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = motionSection.getBoundingClientRect();
  const distance = (window.innerHeight - rect.top) * 0.045;
  motionBackdrop.style.setProperty("--parallax", `${Math.max(-25, Math.min(25, distance))}px`);
}
window.addEventListener("scroll", updateParallax, { passive: true });
updateParallax();

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector(".site-header nav");
menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Toggle navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelector("#back-to-top").addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
