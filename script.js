const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const openBtn = document.querySelector("#menu-open-button");
const closeBtn = document.querySelector("#menu-close-button");

openBtn.addEventListener("click", () => {
    document.body.classList.add("show-mobile-menu");
});

closeBtn.addEventListener("click", () => {
    document.body.classList.remove("show-mobile-menu");
});

navLinks.forEach(link=>{
    link.addEventListener("click", () =>document.body.classList.remove("show-mobile-menu"));

});

// Intialize Swiper
const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grubCursor:true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
// reponse breakpoint
  breakpoints:{
    0:{
        slidesPerView:1
    },
    768:{
        slidesPerView:2
    },
    1024:{
        slidesPerView:3
    }
  }
});