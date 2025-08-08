export const el = {
  get body() {
    return document.body;
  },
  get main() {
    return document.querySelector("main");
  },
  get nav() {
    return document.querySelector("nav");
  },
  get navIcon() {
    return document.querySelector(".icon.nav");
  },
  get links() {
    return document.querySelector(".primary-links");
  },
  get navHeight() {
    const nav = document.querySelector("nav");
    return nav ? nav.offsetHeight : 0;
  },
};
