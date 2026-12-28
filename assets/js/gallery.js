document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = document.querySelector(".lightbox img");
  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      lightboxImage.src = item.querySelector("img").src.replace("w=800","w=1600");
      lightbox.classList.add("open");
    });
  });
  document.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.classList.remove("open");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") lightbox?.classList.remove("open");
  });
});
