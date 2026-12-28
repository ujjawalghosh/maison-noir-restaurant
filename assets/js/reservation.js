document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#reservation-form");
  if (!form) return;
  const date = form.querySelector("#date");
  if (date) date.min = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      return;
    }
    const success = document.querySelector("#reservation-success");
    if (success) success.classList.add("show");
    form.reset();
    form.classList.remove("was-validated");
  });
});
