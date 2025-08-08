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

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   init: () => (/* binding */ init)\n/* harmony export */ });\nfunction init() {\n  const buttons = document.querySelectorAll(\".image-button\");\n  const texts = document.querySelectorAll(\".text-block\");\n  let activeIndex = 0;\n  function switchText(newIndex) {\n    if (newIndex === activeIndex) return;\n    const current = texts[activeIndex];\n    const next = texts[newIndex];\n\n    // Remove active class from previous button\n    buttons[activeIndex].classList.remove(\"active\");\n\n    // Add active class to new button\n    buttons[newIndex].classList.add(\"active\");\n\n    // Handle text fade transition\n    current.style.opacity = \"1\";\n    next.style.opacity = \"0\";\n    current.classList.remove(\"active\");\n    current.style.transition = \"opacity 0.1s ease\";\n    current.style.opacity = \"0\";\n    setTimeout(() => {\n      next.classList.add(\"active\");\n      next.style.transition = \"opacity 0.9s ease\";\n      next.style.opacity = \"1\";\n      activeIndex = newIndex;\n    }, 100);\n  }\n\n  // Set up initial state\n  texts.forEach(el => {\n    el.style.opacity = \"0\";\n  });\n  texts[0].classList.add(\"active\");\n  texts[0].style.opacity = \"1\";\n  buttons[0].classList.add(\"active\");\n\n  // Set event listeners\n  buttons.forEach((button, i) => {\n    button.addEventListener(\"click\", () => {\n      switchText(i);\n    });\n  });\n}\n\n//# sourceURL=webpack://public_html/./js/pages/home.js?");

/***/ })

}]);