document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".back-to-main");
  const wrapper = document.querySelector(".wrapper");
  const mainOrder = document.querySelector(".main-order");

  if (!buttons.length || !wrapper || !mainOrder) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrapperDisplay = getComputedStyle(wrapper).display;

      if (wrapperDisplay === "none") {
        wrapper.style.display = "block";
        mainOrder.style.display = "none";
      }
    });
  });
});
