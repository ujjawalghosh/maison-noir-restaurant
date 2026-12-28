document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll("[data-category]");
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    rows.forEach(row => {
      row.classList.toggle("hidden", category !== "all" && row.dataset.category !== category);
    });
  }));
});
