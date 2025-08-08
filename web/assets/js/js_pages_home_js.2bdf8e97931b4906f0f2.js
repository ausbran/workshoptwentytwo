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

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   init: () => (/* binding */ init)\n/* harmony export */ });\nfunction init() {\n  const buttons = document.querySelectorAll(\".image-button\");\n  const texts = document.querySelectorAll(\".text-block\");\n  let activeIndex = 0;\n  const FADE_DURATION = 500; // must match your SCSS transition time\n\n  function switchText(newIndex) {\n    if (newIndex === activeIndex) return;\n\n    // Update image-button active state\n    buttons[activeIndex].classList.remove(\"active\");\n    buttons[newIndex].classList.add(\"active\");\n    const prevText = texts[activeIndex];\n    const nextText = texts[newIndex];\n\n    // Start fade out of current\n    prevText.classList.remove(\"active\");\n    prevText.classList.remove(\"hidden\"); // make sure it's visible for fade\n    prevText.classList.remove(\"active-entering\");\n\n    // Prepare next text for entrance\n    nextText.classList.remove(\"hidden\");\n    nextText.classList.add(\"active-entering\");\n\n    // Scroll to top after fade starts\n    setTimeout(() => {\n      window.scrollTo({\n        top: 0,\n        behavior: \"smooth\"\n      });\n    }, FADE_DURATION * 0.5); // scroll midway through fade\n\n    // After fade-out ends\n    setTimeout(() => {\n      // Fully hide the previous block\n      prevText.classList.add(\"hidden\");\n\n      // Fade in next\n      nextText.classList.add(\"active\");\n\n      // Remove entering class to complete transition\n      requestAnimationFrame(() => {\n        nextText.classList.remove(\"active-entering\");\n      });\n      activeIndex = newIndex;\n    }, FADE_DURATION);\n  }\n\n  // Set initial state\n  texts.forEach((el, i) => {\n    el.classList.remove(\"active\", \"active-entering\", \"hidden\");\n    if (i === 0) {\n      el.classList.add(\"active\");\n    } else {\n      el.classList.add(\"hidden\");\n    }\n  });\n  buttons.forEach((button, i) => {\n    button.addEventListener(\"click\", () => {\n      switchText(i);\n    });\n  });\n\n  // Set initial active button\n  buttons[0].classList.add(\"active\");\n}\n\n//# sourceURL=webpack://public_html/./js/pages/home.js?");

/***/ })

}]);