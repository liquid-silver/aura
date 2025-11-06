var swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: "auto",
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  },
  coverflowEffect: {
    rotate: 0,
    stretch: -245,
    depth: 645,
    modifier: 2,
    slideShadows: false,
  },
  autoplay: {

    delay: 3000,
    disableOnInteraction: false,
  }

});

var swiper = new Swiper(".reviews-Swiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: "auto",
  spaceBetween: 24,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  coverflowEffect: {
    rotate: 0,
    stretch: 0,
    depth: 0,
    modifier: 0,
    slideShadows: false,
  },
  autoplay: {
    delay: 30000,
    disableOnInteraction: false,
  }

});
