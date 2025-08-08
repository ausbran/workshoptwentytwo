import { el } from "./globals.js";
import("./common.js").then((mod) => mod.init());

document.addEventListener("DOMContentLoaded", () => {
  const main = el.main;
  const namespace = main ? main.dataset.namespace : null;

  if (!namespace) return;

  import(`./pages/${namespace}.js`)
    .then((mod) => mod.init && mod.init())
    .catch((err) =>
      console.warn(`No JS module found for page: ${namespace}`, err)
    );
});
