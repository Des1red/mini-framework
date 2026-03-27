import { el } from "../components/dom.js";
import { getView, getViewRenderer } from "../state/router.js";

export function render(container) {
  const view = getView();
  const renderer = getViewRenderer(view);

  container.style.transition = "opacity 0.15s ease";
  container.style.opacity = "0";

  requestAnimationFrame(() => {
    container.innerHTML = "";
    const main = el("div");
    container.appendChild(main);

    if (!renderer) {
      main.appendChild(el("p", { text: `View "${view}" is not registered.` }));
    } else {
      renderer(main);
    }

    requestAnimationFrame(() => {
      container.style.opacity = "1";
    });
  });
}