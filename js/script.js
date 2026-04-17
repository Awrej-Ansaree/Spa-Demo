// Header Scroll
let nav = document.querySelector(".navbar");
let backToTop = document.querySelector(".back-to-top");
window.onscroll = () => {
  if (document.documentElement.scrollTop > 20) {
    nav.classList.add("header-scrolled");
    nav.classList.add("shadow");
    backToTop.style.cssText = "visibility: visible; opacity: 1;";
  } else {
    nav.classList.remove("header-scrolled");
    nav.classList.remove("shadow");
    backToTop.style.cssText = "visibility: hidden; opacity: 0;";
  }
};

// ---Hide navbar on click---
// For mobile nav icon
let navToggler = document.querySelector(".navbar-toggler");
let mobileNavIcon = document.querySelector(".mobile-nav-icon");
navToggler.addEventListener("click", () => {
  if (mobileNavIcon.classList.contains("fa-bars-staggered")) {
    mobileNavIcon.classList.replace("fa-bars-staggered", "fa-xmark");
  } else {
    mobileNavIcon.classList.replace("fa-xmark", "fa-bars-staggered");
  }
});

// For nav links
// let navLink = document.querySelectorAll(".nav-link");
// let navCollapse = document.querySelector(".navbar-collapse.collapse");
// navLink.forEach((element) => {
//   element.addEventListener("click", () => {
//     navCollapse.classList.remove("show");
//     mobileNavIcon.classList.replace("fa-xmark", "fa-bars-staggered");
//   });
// });

// Slick JS Initilization
$(document).ready(function () {
  // Clients Logo Slider
  $(".clients-logo").slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1500,
    arrows: false,
    dots: false,
    swipe: false,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 520,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  });

  // Testimonials Slider
  $(".slider-for").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: ".slider-nav",
    autoplay: true,
    autoplaySpeed: 2000,
  });
  $(".slider-nav").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: ".slider-for",
    dots: false,
    arrows: false,
    swipe: false,
    centerMode: true,
    focusOnSelect: true,
    variableWidth: true,
  });
});
