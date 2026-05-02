/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function normalize(str) {
  return str.toLowerCase().replace(/-/g, " ").trim();
}

// Read data.JSON and make a list of cards for games within selected filters
function loadGames() {
  return _loadGames.apply(this, arguments);
} // Create a card for given game and initialize details button
function _loadGames() {
  _loadGames = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var response, data, container, count, searchInput, searchQuery, consoleFilters, selectedConsole, genreFilters, selectedGenre, countElement;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return fetch('src/data.json');
        case 1:
          response = _context.v;
          _context.n = 2;
          return response.json();
        case 2:
          data = _context.v;
          container = document.querySelector(".games");
          container.innerHTML = "";

          // Filter through by genre and tally up amount of games
          // Create a card for matching genre
          count = 0;
          searchInput = document.getElementById("game-search");
          searchQuery = normalize(searchInput.value);
          consoleFilters = document.getElementById("console-filters");
          selectedConsole = normalize(consoleFilters.value);
          genreFilters = document.getElementById("genre-filters");
          selectedGenre = normalize(genreFilters.value);
          data.games.forEach(function (game) {
            var gameConsoles = Array.isArray(game.console) ? game.console.map(normalize) : [normalize(game.console)];
            var gameGenre = normalize(game.genre);
            var gameTitle = normalize(game.title);
            var matchingConsole = gameConsoles.includes(selectedConsole) || selectedConsole === "all";
            var matchingGenre = gameGenre === selectedGenre || selectedGenre === "all";
            var matchingTitle = searchQuery === "" || gameTitle.includes(searchQuery);
            if (matchingConsole && matchingGenre && matchingTitle) {
              createCard(game, container);
              count += 1;
            }
          });

          // Update game counter
          countElement = document.querySelector("#result-count");
          countElement.textContent = "Results: ".concat(count);
        case 3:
          return _context.a(2);
      }
    }, _callee);
  }));
  return _loadGames.apply(this, arguments);
}
function createCard(_x, _x2) {
  return _createCard.apply(this, arguments);
}
function _createCard() {
  _createCard = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(game, container) {
    var card, price, button;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          card = document.createElement("article");
          card.className = "game";
          price = game.price.length > 1 ? "".concat(Math.min.apply(Math, _toConsumableArray(game.price)).toFixed(2), " - $").concat(Math.max.apply(Math, _toConsumableArray(game.price)).toFixed(2)) : game.price; // game card
          card.innerHTML = "\n    <img class=\"cover-art\" src=\"src/images/ImagePlaceholder.png\" alt=\"".concat(game.title, " Cover Art\">\n    <div>\n        <h2>").concat(game.title, "</h2>\n        <p>").concat(game.console, " - ").concat(game.genre, "</p>\n        <p>$").concat(price, "</p>\n        <button class=\"view-button\">View Game</button>\n    </div>\n    ");

          // Set up event listener for details button
          button = card.querySelector(".view-button");
          button === null || button === void 0 || button.addEventListener("click", function (e) {
            localStorage.setItem("selectedGame", JSON.stringify(game));
            window.location.href = "src/game.html";
          });
          container.appendChild(card);
        case 1:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return _createCard.apply(this, arguments);
}
document.addEventListener("DOMContentLoaded", function () {
  loadGames();
  var consoleFilters = document.getElementById("console-filters");
  consoleFilters === null || consoleFilters === void 0 || consoleFilters.addEventListener("change", function () {
    loadGames();
  });
  var genreFilters = document.getElementById("genre-filters");
  genreFilters === null || genreFilters === void 0 || genreFilters.addEventListener("change", function () {
    loadGames();
  });
  var searchButton = document.querySelector("form");
  searchButton === null || searchButton === void 0 || searchButton.addEventListener("submit", function (e) {
    e.preventDefault();
    loadGames();
  });
});
/******/ })()
;
//# sourceMappingURL=gameList.js.map