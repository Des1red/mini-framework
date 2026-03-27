import { subscribe } from "../state/events.js";
import { initializeRouter } from "../state/router.js";
import { render } from "../render/render.js";

export function initApp(container) {
  if (!container) {
    throw new Error("initApp: container is required");
  }

  function draw() {
    render(container);
  }

  initializeRouter();
  subscribe(draw);
  draw();
}