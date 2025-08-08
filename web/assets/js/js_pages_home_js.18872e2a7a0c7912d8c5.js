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

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   init: () => (/* binding */ init)\n/* harmony export */ });\nfunction init() {\n  const buttons = document.querySelectorAll(\".image-button\");\n  const texts = document.querySelectorAll(\".text-block\");\n  const textColumn = document.querySelector(\".column.text\");\n  const isMobile = window.innerWidth <= 1000;\n  const FADE_DURATION = isMobile ? 300 : 500;\n  let activeIndex = 0;\n  function switchText(newIndex) {\n    if (newIndex === activeIndex) return;\n    buttons[activeIndex].classList.remove(\"active\");\n    buttons[newIndex].classList.add(\"active\");\n    const prevText = texts[activeIndex];\n    const nextText = texts[newIndex];\n    prevText.classList.remove(\"active\", \"hidden\", \"active-entering\");\n    nextText.classList.remove(\"hidden\");\n    nextText.classList.add(\"active-entering\");\n    document.body.style.overflow = \"hidden\";\n    setTimeout(() => {\n      if (!isMobile) {\n        window.scrollTo(0, 0); // only scroll on desktop\n      }\n      document.body.style.overflow = \"\";\n      prevText.classList.add(\"hidden\");\n      nextText.classList.add(\"active\");\n      requestAnimationFrame(() => {\n        nextText.classList.remove(\"active-entering\");\n      });\n      activeIndex = newIndex;\n    }, FADE_DURATION);\n  }\n  buttons.forEach((button, i) => {\n    button.addEventListener(\"click\", () => {\n      if (isMobile && textColumn) {\n        textColumn.classList.add(\"active\");\n      }\n      switchText(i);\n    });\n  });\n  document.querySelectorAll(\".close\").forEach(button => {\n    button.addEventListener(\"click\", () => {\n      if (isMobile && textColumn) {\n        textColumn.classList.remove(\"active\");\n        texts.forEach((el, i) => {\n          el.classList.remove(\"active\", \"active-entering\", \"hidden\");\n        });\n        buttons.forEach(btn => btn.classList.remove(\"active\"));\n\n        // Optionally reset to first block\n        activeIndex = 0;\n        texts[0].classList.add(\"active\");\n        buttons[0].classList.add(\"active\");\n      }\n    });\n  });\n\n  // Desktop initial state\n  if (!isMobile) {\n    texts.forEach((el, i) => {\n      el.classList.remove(\"active\", \"active-entering\", \"hidden\");\n      if (i === 0) {\n        el.classList.add(\"active\");\n      } else {\n        el.classList.add(\"hidden\");\n      }\n    });\n    buttons[0].classList.add(\"active\");\n  }\n  if (isMobile) {\n    const observer = new IntersectionObserver(entries => {\n      entries.forEach(entry => {\n        if (entry.isIntersecting) {\n          entry.target.classList.add(\"in-view\");\n        } else {\n          entry.target.classList.remove(\"in-view\");\n        }\n      });\n    }, {\n      threshold: 0.95 // Trigger when 50% of the image-button is in view\n    });\n    buttons.forEach(el => observer.observe(el));\n  }\n}\n\n//# sourceURL=webpack://public_html/./js/pages/home.js?");

/***/ })

}]);