"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkpublic_html"] = self["webpackChunkpublic_html"] || []).push([["js_common_js"],{

/***/ "./js/common.js":
/*!**********************!*\
  !*** ./js/common.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   init: () => (/* binding */ init)\n/* harmony export */ });\n/* harmony import */ var _components_navigation_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/navigation.js */ \"./js/components/navigation.js\");\n/* harmony import */ var _components_scroll_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/scroll.js */ \"./js/components/scroll.js\");\n/* harmony import */ var _globals_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./globals.js */ \"./js/globals.js\");\n\n\n\nfunction init() {\n  (0,_components_navigation_js__WEBPACK_IMPORTED_MODULE_0__.initNavigation)();\n  (0,_components_scroll_js__WEBPACK_IMPORTED_MODULE_1__.initScroll)();\n}\n\n//# sourceURL=webpack://public_html/./js/common.js?");

/***/ }),

/***/ "./js/components/navigation.js":
/*!*************************************!*\
  !*** ./js/components/navigation.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initNavigation: () => (/* binding */ initNavigation)\n/* harmony export */ });\n/* harmony import */ var _globals_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../globals.js */ \"./js/globals.js\");\n\nfunction initNavigation() {\n  if (!_globals_js__WEBPACK_IMPORTED_MODULE_0__.el.navIcon || !_globals_js__WEBPACK_IMPORTED_MODULE_0__.el.nav) return; // safeguard if DOM not there\n\n  _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.navIcon.addEventListener(\"click\", function () {\n    _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.nav.classList.toggle(\"menu-opened\");\n    _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.body.classList.toggle(\"no-scroll\");\n    if (document.querySelector(\".back\")) {\n      document.querySelector(\".back\").classList.add(\"hidden\");\n    }\n  });\n  function closeMenu() {\n    _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.nav.classList.remove(\"menu-opened\");\n    _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.body.classList.remove(\"no-scroll\");\n  }\n  document.body.addEventListener(\"click\", function (event) {\n    if (event.target.closest(\".close\")) {\n      closeMenu();\n      if (document.querySelector(\".back\")) {\n        document.querySelector(\".back\").classList.remove(\"hidden\");\n      }\n    }\n  });\n  const navLinks = _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.nav.querySelectorAll(\"a\");\n  navLinks.forEach(link => {\n    link.addEventListener(\"click\", function () {\n      closeMenu();\n    });\n  });\n  function throttle(func) {\n    let inThrottle;\n    return function () {\n      const context = this;\n      const args = arguments;\n      if (!inThrottle) {\n        func.apply(context, args);\n        inThrottle = true;\n        requestAnimationFrame(function () {\n          inThrottle = false;\n        });\n      }\n    };\n  }\n  function handleScroll() {\n    const scrolledClass = \"scrolled\";\n    if (window.scrollY > 10) {\n      _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.nav.classList.add(scrolledClass);\n    } else {\n      _globals_js__WEBPACK_IMPORTED_MODULE_0__.el.nav.classList.remove(scrolledClass);\n    }\n  }\n  const throttledHandleScroll = throttle(handleScroll);\n  window.addEventListener(\"scroll\", throttledHandleScroll);\n}\n\n//# sourceURL=webpack://public_html/./js/components/navigation.js?");

/***/ }),

/***/ "./js/components/scroll.js":
/*!*********************************!*\
  !*** ./js/components/scroll.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   initScroll: () => (/* binding */ initScroll)\n/* harmony export */ });\nfunction initScroll() {\n  const SCROLL_ANIMATION_TRIGGER_CLASSNAME = 'fade-in';\n  const SCROLL_ANIMATION_OFFSCREEN_CLASSNAME = 'fade-in--offscreen';\n  let animationOrderCounter = 0; // Initialize a counter for the animation order\n\n  // Scroll in animation logic\n  function onIntersection(entries, observer) {\n    entries.forEach(entry => {\n      const element = entry.target;\n      if (entry.isIntersecting) {\n        element.classList.add('visible');\n        element.classList.remove(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME);\n        // if (element.hasAttribute('data-cascade')) {\n        //     element.style.setProperty('--animation-order', animationOrderCounter++);\n        // }\n        observer.unobserve(element);\n      }\n    });\n  }\n  function initializeScrollAnimations() {\n    const animationElements = document.querySelectorAll(`.${SCROLL_ANIMATION_TRIGGER_CLASSNAME}`);\n    if (animationElements.length === 0) return;\n\n    // Reset the counter at the beginning of initializing scroll animations\n    animationOrderCounter = 0;\n    const observer = new IntersectionObserver(onIntersection, {\n      rootMargin: '-50px 0px 0px 0px',\n      threshold: 0\n    });\n    animationElements.forEach(element => {\n      element.classList.add(SCROLL_ANIMATION_OFFSCREEN_CLASSNAME);\n      observer.observe(element);\n    });\n  }\n  initializeScrollAnimations();\n}\n\n//# sourceURL=webpack://public_html/./js/components/scroll.js?");

/***/ })

}]);