// ── Hamburger
const hamburger = document.getElementById("hamburger");
const drawer = document.getElementById("mobileDrawer");
hamburger.addEventListener("click", () => {
  const open = hamburger.classList.toggle("open");
  drawer.classList.toggle("open", open);
  document.body.style.overflow = open ? "hidden" : "";
});
document.querySelectorAll(".drawer-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    drawer.classList.remove("open");
    document.body.style.overflow = "";
  });
});

// ── Custom cursor (desktop only)
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
});
(function animateRing() {
  rx += (mx - rx - 18) * 0.12;
  ry += (my - ry - 18) * 0.12;
  ring.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(animateRing);
})();

// ── Skill bars
const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + "%";
        barObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.3 },
);
document
  .querySelectorAll(".skill-bar-fill")
  .forEach((b) => barObserver.observe(b));

// ── Fade up
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add("visible"), i * 80);
        fadeObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".fade-up").forEach((el) => {
  if (el.closest("#home")) {
    el.classList.add("visible");
  } else {
    fadeObserver.observe(el);
  }
});
