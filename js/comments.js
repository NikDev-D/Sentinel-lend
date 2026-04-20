document.addEventListener("DOMContentLoaded", () => {
  const moreBtn = document.querySelector(".comments__more-button");
  if (!moreBtn) return;

  moreBtn.addEventListener("click", () => {
    document.querySelectorAll(".comments__card.comments__card--hidden").forEach((card) => {
      card.classList.remove("comments__card--hidden");
    });

    // опционально — скрыть кнопку после раскрытия
    moreBtn.style.display = "none";
  });
});
