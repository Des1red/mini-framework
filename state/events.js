// Global framework update events.
//
// This module provides a minimal publish/subscribe mechanism used to notify
// the framework when application state changes.
//
// Responsibilities:
// - register global listeners
// - remove listeners
// - emit update notifications
//
// In the current framework design, emit() is used to trigger rerenders after
// shared state changes.
const listeners = new Set();

// subscribe registers a global framework listener.
//
// In the current design, subscribers are typically render functions that
// should run again after shared state changes.
export function subscribe(fn) {  
  listeners.add(fn);
}

// unsubscribe removes a previously registered listener.
export function unsubscribe(fn) {
  listeners.delete(fn);
}

// emit notifies all registered listeners that shared state has changed.
//
// State modules should call emit() after updating data that affects the UI.
export function emit() {
  for (const fn of listeners) {
    fn();
  }
}