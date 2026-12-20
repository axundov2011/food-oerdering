import { restore } from "./cartSlice";
import type { AppStore } from "./store";

const KEY = "cart";

// Loads the saved cart, then saves every change. Call it in the browser after
// the first render, so that the server and browser HTML match.
export const persistCart = (store: AppStore) => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (Array.isArray(saved)) store.dispatch(restore(saved));
  } catch {
    // Broken or blocked storage: start with an empty cart.
  }

  return store.subscribe(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store.getState().cart.products));
    } catch {
      // The cart still works, it just will not survive a refresh.
    }
  });
};
