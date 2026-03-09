const swiperRoot = document.querySelector(".mySwiper");

if (swiperRoot && typeof Swiper !== "undefined") {
  new Swiper(swiperRoot, {
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
}
