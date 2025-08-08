"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkpublic_html"] = self["webpackChunkpublic_html"] || []).push([["js_pages_home_js"],{

/***/ "./js/pages/home.js":
/*!**************************!*\
  !*** ./js/pages/home.js ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   init: () => (/* binding */ init)\n/* harmony export */ });\nfunction init() {\n  const buttons = document.querySelectorAll(\".image-button\");\n  const texts = document.querySelectorAll(\".text-block\");\n  let activeIndex = 0;\n  function switchText(newIndex) {\n    if (newIndex === activeIndex) return;\n\n    // Update image button active class\n    buttons[activeIndex].classList.remove(\"active\");\n    buttons[newIndex].classList.add(\"active\");\n\n    // Fade out current text\n    const prevText = texts[activeIndex];\n    const nextText = texts[newIndex];\n    prevText.classList.remove(\"active\");\n\n    // Wait for fade-out to complete before fading in next\n    setTimeout(() => {\n      nextText.classList.add(\"active\");\n      activeIndex = newIndex;\n    }, 200); // match CSS transition time exactly (0.6s = 600ms)\n  }\n\n  // Initial state\n  texts.forEach(el => el.classList.remove(\"active\"));\n  texts[0].classList.add(\"active\");\n  buttons[0].classList.add(\"active\");\n\n  // Event listeners\n  buttons.forEach((button, i) => {\n    button.addEventListener(\"click\", () => {\n      switchText(i);\n    });\n  });\n}\n\n//# sourceURL=webpack://public_html/./js/pages/home.js?");

/***/ })

}]);