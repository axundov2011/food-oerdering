import { createSlice } from "@reduxjs/toolkit";
import { MAX_QUANTITY } from "@/util/constants";

// The same product with another size or other extras is a separate cart line.
const lineKey = ({ productId, size, extras }) =>
  [productId, size, ...extras.map((extra) => extra._id).sort()].join("-");

const cartSlice = createSlice({
  name: "cart",
  initialState: { products: [] },
  reducers: {
    // payload: { productId, title, img, size, extras, price }
    addProduct: (state, action) => {
      const key = lineKey(action.payload);
      const line = state.products.find((item) => item.key === key);
      if (line) line.quantity = Math.min(line.quantity + 1, MAX_QUANTITY);
      else state.products.push({ ...action.payload, key, quantity: 1 });
    },
    // payload: { key, quantity }, quantity 0 removes the line
    setQuantity: (state, action) => {
      const { key, quantity } = action.payload;
      if (quantity < 1) {
        state.products = state.products.filter((item) => item.key !== key);
        return;
      }
      const line = state.products.find((item) => item.key === key);
      if (line) line.quantity = Math.min(quantity, MAX_QUANTITY);
    },
    restore: (state, action) => {
      state.products = action.payload;
    },
    reset: (state) => {
      state.products = [];
    },
  },
});

export const selectTotal = (state) =>
  state.cart.products.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const { addProduct, setQuantity, restore, reset } = cartSlice.actions;
export default cartSlice.reducer;
