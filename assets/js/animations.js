document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.from(".hero .eyebrow", { opacity:0, y:18, duration:.8, delay:.25 });
  gsap.from(".hero h1", { opacity:0, y:35, duration:1.1, delay:.42, ease:"power3.out" });
  gsap.from(".hero-subtitle", { opacity:0, y:20, duration:.8, delay:.75 });
  gsap.from(".hero-buttons", { opacity:0, y:18, duration:.8, delay:.92 });

  document.querySelectorAll(".reveal").forEach(el => {
    gsap.from(el, {
      opacity:0,
      y:35,
      duration:.9,
      ease:"power2.out",
      scrollTrigger:{ trigger:el, start:"top 88%" }
    });
  });
});
