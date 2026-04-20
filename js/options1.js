document.addEventListener("DOMContentLoaded", () => {
  const select = document.querySelector(".bundle__dropdown");
  const options = Array.from(document.querySelectorAll(".product-details__options-item"));
  const colorText = document.querySelector(".product-details__options-color");
  const icon = document.querySelector(".bundle__icon");

  if (!select || !options.length) return;

  const goTo = (index) => {
    if (Number.isNaN(index)) return;

    if (mainSwiper?.params?.loop) {
      mainSwiper.slideToLoop(index);
      thumbsSwiper.slideToLoop(index);
    } else {
      mainSwiper.slideTo(index);
      thumbsSwiper.slideTo(index);
    }
  };

  select.addEventListener("change", () => {
    const index = options.findIndex((el) => el.dataset.color === select.value);
    if (index === -1) return;

    options.forEach((el, i) => {
      el.classList.toggle("active-option", i === index);
    });

    if (colorText) {
      colorText.textContent = select.value;
    }

    if (icon) {
      icon.src = `images/options/option-${index + 1}.webp`;
    }

    goTo(index);
  });

  options.forEach((option, index) => {
    option.addEventListener("click", () => {
      const color = option.dataset.color;
      if (!color) return;

      select.value = color;
      select.dispatchEvent(new Event("change"));
    });
  });

  // инициализация при загрузке
  select.dispatchEvent(new Event("change"));
});

// document.addEventListener("DOMContentLoaded", () => {
//   const wrapper = document.querySelector(".bundle__option-wrapper");
//   if (!wrapper) return;

//   const radio = wrapper.querySelector(".bundle__radio");
//   const details = wrapper.querySelector(".bundle__details");
//   if (!radio || !details) return;

//   details.style.display = radio.classList.contains("bundle__radio--active") ? "block" : "none";

//   radio.addEventListener("click", () => {
//     const isActive = radio.classList.toggle("bundle__radio--active");
//     wrapper.classList.toggle("bundle__option-wrapper--active", isActive);
//     details.style.display = isActive ? "block" : "none";
//   });
// });
