import { initNavigation } from "./components/navigation.js";
import { initScroll } from "./components/scroll.js";
import { el } from "./globals.js";

export function init() {
  initNavigation();
  initScroll();
}
