let headerContainer = document.querySelector(".header-container");
let closeIcon = document.querySelector(".close-icon");
let menuIcon = document.querySelector(".menu-icon");
let goToTop = document.querySelector(".go-to-top");
let nav = document.querySelector("nav");

menuIcon.addEventListener("click", function (dets) {
  dets.stopPropagation();
  headerContainer.classList.add("menu-open");
});

nav.addEventListener("click", function (dets) {
  dets.stopPropagation();
});

closeIcon.addEventListener("click", function () {
  headerContainer.classList.remove("menu-open");
});

window.addEventListener("click", function () {
  headerContainer.classList.remove("menu-open");
});

goToTop.addEventListener("click", function () {
  allContentDiv.scrollTo(0, 0);
});
