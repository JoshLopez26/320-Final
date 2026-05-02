/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
document.addEventListener("DOMContentLoaded", function () {
  var game = JSON.parse(localStorage.getItem("selectedGame") || "null");
  var card = document.getElementById("game-details");
  card.innerHTML = "\n    <h2>".concat(game.title, "</h2>\n    <p>Developer: ").concat(game.developer, "</p>\n    <p>Console Releases: ").concat(game.console, "</p>\n    <p>Year of Release: ").concat(game.year, "</p>\n    <p class=\"summary\">").concat(game.description, "</p>\n    ");
  if (game != null) {
    var copyList = document.getElementById("copies");
    var availableCopies = [];
    for (var i = 0; i < game.price.length; i++) {
      var gameCopy = "2";
      availableCopies.push(gameCopy);
      var newCopy = document.createElement("li");
      newCopy.textContent = gameCopy;
      copyList === null || copyList === void 0 || copyList.appendChild(newCopy);
    }
  }
  var consoleFilters = document.getElementById("console-filters");
  consoleFilters === null || consoleFilters === void 0 || consoleFilters.addEventListener("change", function () {
    window.location.href = "../index.html";
  });
  var genreFilters = document.getElementById("genre-filters");
  genreFilters === null || genreFilters === void 0 || genreFilters.addEventListener("change", function () {
    window.location.href = "../index.html";
  });
  var searchButton = document.querySelector("form");
  searchButton === null || searchButton === void 0 || searchButton.addEventListener("submit", function (e) {
    e.preventDefault();
    window.location.href = "../index.html";
  });
});
/******/ })()
;
//# sourceMappingURL=gameDetails.js.map