/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
// Initialize web page and event listeners
document.addEventListener("DOMContentLoaded", function () {
  var searchOptions = document.querySelector(".search-options");
  var menuOptions = document.querySelector(".menu-options");
  var searchLine = document.querySelector(".search-line");
  var menuLine = document.querySelector(".menu-line");
  var showSearch = document.querySelector("#search-dropdown");
  showSearch === null || showSearch === void 0 || showSearch.addEventListener("click", function () {
    var isHidden = window.getComputedStyle(searchOptions).display === "none";
    searchOptions.style.display = isHidden ? "flex" : "none";
    menuOptions.style.display = "none";
    searchLine.style.display = searchOptions.style.display;
    menuLine.style.display = "none";
  });
  var showMenu = document.querySelector("#menu-dropdown");
  showMenu === null || showMenu === void 0 || showMenu.addEventListener("click", function () {
    var isHidden = window.getComputedStyle(menuOptions).display === "none";
    searchOptions.style.display = "none";
    menuOptions.style.display = isHidden ? "flex" : "none";
    searchLine.style.display = "none";
    menuLine.style.display = menuOptions.style.display;
  });
});
/******/ })()
;
//# sourceMappingURL=main.js.map