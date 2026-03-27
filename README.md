# Mini Framework

A lightweight JavaScript SPA micro-framework built on native DOM APIs.

It is designed to stay simple, explicit, and reusable without hidden magic.

## Features

- Native DOM rendering with `el()`
- Explicit SVG support with `svgEl()`
- Event-driven updates
- Dynamic view registration
- Default view support
- Generic app bootstrap
- Built-in dialog helpers:
  - `uiAlert`
  - `uiConfirm`
  - `uiPrompt`

---

# Philosophy

This framework is built around a few simple ideas:

- no virtual DOM
- no hidden reactivity
- no unnecessary abstraction
- explicit state updates
- explicit rendering
- reusable but small

State changes trigger renders through events.

---

# Project Structure

Example structure:

```text
src/
  app/
    init.js
  components/
    dom.js
  render/
    render.js
  state/
    events.js
    router.js
  ui/
    dialog.js
  views/
    home.js
    about.js
  main.js
```

Core Concepts
1. DOM helpers
el(tag, attrs, children)

Creates normal HTML elements.

svgEl(tag, attrs, children)

Creates SVG elements using the SVG namespace.

Example:

import { el, svgEl } from "./components/dom.js";

const title = el("h1", { text: "Hello" });

const icon = svgEl("svg", { viewBox: "0 0 24 24", width: 24, height: 24 }, [
  svgEl("circle", { cx: 12, cy: 12, r: 10, fill: "none", stroke: "currentColor" })
]);
2. Event system

The framework uses a simple event-based render model.

subscribe(fn)

Adds a listener.

unsubscribe(fn)

Removes a listener.

emit()

Triggers all listeners.

Example:

import { emit } from "./state/events.js";

function updateSomething() {
  // change state
  emit();
}
3. Router / view registry

Views are registered dynamically.

registerView({ key, label, renderer, isDefault })

Registers a view.

key: internal route/view key
label: display label for navigation
renderer: function that renders the view
isDefault: optional boolean
initializeRouter()

Initializes the router after all views are registered.

getView()

Returns the current active view key.

setView(key)

Changes the current view and triggers a render.

getRoutes()

Returns registered routes in this shape:

[
  { key: "home", label: "Home" },
  { key: "about", label: "About" }
]
4. Renderer

The renderer reads the current active view and calls its registered render function.

Example responsibility:

clear container
resolve current view
render matching view
handle missing views safely
5. App bootstrap
```js
initApp(container)
```

Initializes the framework:

-validates the container
-initializes the router
-subscribes the renderer
-runs the first render

### How Rendering Works

The flow is:

register views
-> init app
-> initialize router
-> render default view

later:
setView(...)
-> emit()
-> subscribed render runs again
Basic Usage
1. Create views
views/home.js
```js
import { el } from "../components/dom.js";

export function renderHome(container) {
  container.appendChild(
    el("div", null, [
      el("h1", { text: "Home" }),
      el("p", { text: "Welcome to the app." })
    ])
  );
}
views/about.js
import { el } from "../components/dom.js";

export function renderAbout(container) {
  container.appendChild(
    el("div", null, [
      el("h1", { text: "About" }),
      el("p", { text: "This is the about page." })
    ])
  );
}
```
2. Register views
main.js
```js
import { registerView } from "./state/router.js";
import { initApp } from "./app/init.js";

import { renderHome } from "./views/home.js";
import { renderAbout } from "./views/about.js";

registerView({
  key: "home",
  label: "Home",
  renderer: renderHome,
  isDefault: true
});

registerView({
  key: "about",
  label: "About",
  renderer: renderAbout
});

initApp(document.getElementById("app"));
```
3. Switch views

Example:
```js
import { setView } from "./state/router.js";

setView("about");
```
This updates the active view and triggers a re-render.

Building Navigation

Use getRoutes() to build a dynamic navbar or sidebar.

Example:
```js
import { el } from "../components/dom.js";
import { getRoutes, getView, setView } from "../state/router.js";

export function renderNav(container) {
  const current = getView();
  const routes = getRoutes();

  const nav = el("nav", { class: "nav" }, 
    routes.map(route =>
      el("button", {
        class: route.key === current ? "active" : "",
        text: route.label,
        onclick: () => setView(route.key)
      })
    )
  );

  container.appendChild(nav);
}
```

The framework does not force a navbar design.
It only provides the route data and view switching.

### Dialog Helpers
uiAlert(message, options)

Shows a simple alert dialog.

await uiAlert("Saved successfully");
uiConfirm(message, options)

Shows a confirmation dialog and resolves to true or false.

const ok = await uiConfirm("Delete this item?");
uiPrompt(message, options)

Shows a prompt dialog and resolves to a value or null.

const name = await uiPrompt("Enter your name");

Custom number prompt:

const hours = await uiPrompt("Hours per day?", {
  defaultValue: 2,
  inputType: "number",
  inputAttrs: {
    min: 1,
    max: 24
  }
});
DOM Helper API
el(tag, attrs, children)
Supported attributes

Common examples:

class
text
html
onclick
value
type
any normal DOM attribute/property

Example:

el("button", {
  class: "btn",
  text: "Click me",
  onclick: () => console.log("clicked")
});
svgEl(tag, attrs, children)

Example:

svgEl("svg", { viewBox: "0 0 24 24" }, [
  svgEl("path", { d: "M5 12h14", stroke: "currentColor" })
]);
Example State Flow

This framework does not enforce one global store.

A simple pattern is:

import { emit } from "./events.js";

let count = 0;

export function getCount() {
  return count;
}

export function setCount(value) {
  count = value;
  emit();
}

### Usage:
```js
import { getCount, setCount } from "../state/counter.js";
import { el } from "../components/dom.js";

export function renderCounter(container) {
  container.appendChild(
    el("div", null, [
      el("p", { text: `Count: ${getCount()}` }),
      el("button", {
        text: "Increase",
        onclick: () => setCount(getCount() + 1)
      })
    ])
  );
}
```
Rules of Use
Register all views before calling initApp()

Correct:

registerView(...);
registerView(...);
initApp(container);

Wrong:

initApp(container);
registerView(...);
Always call emit() after changing state

If state changes without emit(), the UI will not re-render.

Use svgEl() for SVG

Do not rely on el() for SVG creation.

Current Limitations

This is a minimal framework.

Current version does not yet include:

browser URL routing
nested routes
automatic view cleanup lifecycle
diffing
virtual DOM
built-in global state manager