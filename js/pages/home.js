export function init() {
  const buttons = document.querySelectorAll(".image-button");
  const texts = document.querySelectorAll(".text-block");
  const textColumn = document.querySelector(".column.text");

  const FADE_DURATION_DESKTOP = 500;
  const FADE_DURATION_MOBILE = 300;

  let activeIndex = 0;
  let isCurrentlyMobile = window.innerWidth <= 1000;

  function switchText(newIndex) {
    const currentText = texts[activeIndex];
    const nextText = texts[newIndex];

    if (newIndex === activeIndex && !isCurrentlyMobile) return;

    buttons[activeIndex].classList.remove("active");
    buttons[newIndex].classList.add("active");

    // Mobile logic
    if (isCurrentlyMobile) {
      texts.forEach((el, i) => {
        el.classList.remove("active", "active-entering");
        el.classList.add("hidden");
      });
      nextText.classList.remove("hidden");
      nextText.classList.add("active");
      activeIndex = newIndex;
      return;
    }

    // Desktop logic with fade
    currentText.classList.remove("active", "active-entering");
    nextText.classList.remove("hidden");
    nextText.classList.add("active-entering");

    document.body.style.overflow = "hidden";

    setTimeout(() => {
      window.scrollTo(0, 0);
      document.body.style.overflow = "";

      currentText.classList.add("hidden");
      nextText.classList.add("active");

      requestAnimationFrame(() => {
        nextText.classList.remove("active-entering");
      });

      activeIndex = newIndex;
    }, FADE_DURATION_DESKTOP);
  }

  buttons.forEach((button, i) => {
    button.addEventListener("click", () => {
      if (isCurrentlyMobile) {
        textColumn?.classList.add("active");
      }
      switchText(i);
    });
  });

  document.querySelectorAll(".close").forEach((button) => {
    button.addEventListener("click", () => {
      textColumn?.classList.remove("active");
      texts.forEach((el) => {
        el.classList.remove("active", "active-entering");
        el.classList.add("hidden");
      });
      buttons.forEach((btn) => btn.classList.remove("active"));
      activeIndex = 0;
    });
  });

  function setupInitialState() {
    isCurrentlyMobile = window.innerWidth <= 1000;

    if (isCurrentlyMobile) {
      texts.forEach((el) => {
        el.classList.remove("active", "active-entering");
        el.classList.add("hidden");
      });
      buttons.forEach((btn) => btn.classList.remove("active"));
    } else {
      texts.forEach((el, i) => {
        el.classList.remove("active", "active-entering", "hidden");
        if (i === 0) {
          el.classList.add("active");
        } else {
          el.classList.add("hidden");
        }
      });
      buttons[0].classList.add("active");
      activeIndex = 0;
    }
  }

  setupInitialState();

  // Observe buttons for scroll-triggered hover effect on mobile
  if (isCurrentlyMobile) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("in-view", entry.isIntersecting);
        });
      },
      { threshold: 0.7 }
    );
    buttons.forEach((el) => observer.observe(el));
  }

  // Handle resizing between breakpoints
  let previousMobileState = isCurrentlyMobile;

  window.addEventListener("resize", () => {
    const nowMobile = window.innerWidth <= 1000;
    if (nowMobile !== previousMobileState) {
      previousMobileState = nowMobile;
      setupInitialState();
    }
  });
}
