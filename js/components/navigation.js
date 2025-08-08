import { el } from "../globals.js";

export function initNavigation() {
  if (!el.navIcon || !el.nav) return; // safeguard if DOM not there

  el.navIcon.addEventListener("click", function () {
    el.nav.classList.toggle("menu-opened");
    el.body.classList.toggle("no-scroll");
    if (document.querySelector(".back")) {
      document.querySelector(".back").classList.add("hidden");
    }
  });

  function closeMenu() {
    el.nav.classList.remove("menu-opened");
    el.body.classList.remove("no-scroll");
  }

  document.body.addEventListener("click", function (event) {
    if (event.target.closest(".close")) {
      closeMenu();
      if (document.querySelector(".back")) {
        document.querySelector(".back").classList.remove("hidden");
      }
    }
  });

  const navLinks = el.nav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  function throttle(func) {
    let inThrottle;
    return function () {
      const context = this;
      const args = arguments;

      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;

        requestAnimationFrame(function () {
          inThrottle = false;
        });
      }
    };
  }

  function handleScroll() {
    const scrolledClass = "scrolled";
    if (window.scrollY > 10) {
      el.nav.classList.add(scrolledClass);
    } else {
      el.nav.classList.remove(scrolledClass);
    }
  }

  const throttledHandleScroll = throttle(handleScroll);
  window.addEventListener("scroll", throttledHandleScroll);
}
