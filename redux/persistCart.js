import { restore } from "./cartSlice";

const KEY = "cart";

// Loads the saved cart, then saves every change. Call it in the browser after
// the first render, so that the server and browser HTML match.
export const persistCart = (store) => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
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
