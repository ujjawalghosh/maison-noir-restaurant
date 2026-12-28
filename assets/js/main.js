document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const backTop = document.querySelector(".back-top");

  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 80);
    backTop?.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", updateHeader, { passive:true });
  updateHeader();

  toggle?.addEventListener("click", () => {
    nav.classList.toggle("open");
    document.body.classList.toggle("menu-open");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  }));
  backTop?.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

  document.querySelectorAll("[data-newsletter]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const input = form.querySelector("input");
      if (!input.checkValidity()) { input.reportValidity(); return; }
      input.value = "";
      alert("Thank you. This is a demo newsletter submission.");
    });

    const contactForm = document.querySelector("#contact-form");
    contactForm?.addEventListener("submit", event => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }
      alert("Thank you. This is a demo contact submission.");
      contactForm.reset();
    });
  });
});
