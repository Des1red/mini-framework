import { emit } from "./events.js";

const views = new Map();

let defaultView = null;
let currentView = null;

export function registerView(config) {
  if (!config || typeof config !== "object") {
    throw new Error("registerView: config object is required");
  }

  const { key, label, renderer, isDefault = false } = config;

  if (typeof key !== "string" || key.trim() === "") {
    throw new Error("registerView: key must be a non-empty string");
  }

  if (typeof label !== "string" || label.trim() === "") {
    throw new Error("registerView: label must be a non-empty string");
  }

  if (typeof renderer !== "function") {
    throw new Error("registerView: renderer must be a function");
  }

  if (views.has(key)) {
    throw new Error(`registerView: view "${key}" is already registered`);
  }

  views.set(key, {
    key,
    label,
    renderer
  });

  if (isDefault) {
    if (defaultView !== null) {
      throw new Error(
        `registerView: default view already set to "${defaultView}"`
      );
    }
    defaultView = key;
  }

  if (currentView === null) {
    currentView = key;
  }
}

export function initializeRouter() {
  if (views.size === 0) {
    throw new Error("initializeRouter: no views registered");
  }

  if (defaultView === null) {
    defaultView = getRoutes()[0].key;
  }

  currentView = defaultView;
}

export function getView() {
  return currentView;
}

export function setView(key) {
  if (!views.has(key)) {
    throw new Error(`setView: view "${key}" is not registered`);
  }

  if (currentView === key) return;

  currentView = key;
  emit();
}

export function getDefaultView() {
  return defaultView;
}

export function getViewRenderer(key = currentView) {
  const view = views.get(key);
  return view ? view.renderer : null;
}

export function getRoutes() {
  return Array.from(views.values()).map(({ key, label }) => ({
    key,
    label
  }));
}

export function getViewList() {
  return Array.from(views.keys());
}