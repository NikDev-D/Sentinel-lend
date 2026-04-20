let thumbsSwiper = new Swiper(".swiper-thumbs", {
  slidesPerView: 5,
  spaceBetween: 8,
  watchSlidesProgress: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

let mainSwiper = new Swiper(".swiper-main", {
  slidesPerView: 1,
  thumbs: {
    swiper: thumbsSwiper,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});
