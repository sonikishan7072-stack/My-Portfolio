// Open / close the menu on mobile
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
});
// Close menu after clicking a link
menu.addEventListener("click", function () {
  menu.classList.remove("open");
});
// Show current year in footer
document.getElementById("year").textContent = new Date().getFullYear();
