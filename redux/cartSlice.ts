import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { MAX_QUANTITY } from "@/util/constants";
import type { CartItem } from "@/types";

type CartState = { products: CartItem[] };

// What a page sends: the key and the quantity are added here.
type NewCartItem = Omit<CartItem, "key" | "quantity">;

const initialState: CartState = { products: [] };

// The same product with another size or other extras is a separate cart line.
const lineKey = ({ productId, size, extras }: NewCartItem) =>
  [productId, size, ...extras.map((extra) => extra._id).sort()].join("-");

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<NewCartItem>) => {
      const key = lineKey(action.payload);
      const line = state.products.find((item) => item.key === key);
      if (line) line.quantity = Math.min(line.quantity + 1, MAX_QUANTITY);
      else state.products.push({ ...action.payload, key, quantity: 1 });
    },
    // Quantity 0 removes the line
    setQuantity: (state, action: PayloadAction<Pick<CartItem, "key" | "quantity">>) => {
      const { key, quantity } = action.payload;
      if (quantity < 1) {
        state.products = state.products.filter((item) => item.key !== key);
        return;
      }
      const line = state.products.find((item) => item.key === key);
      if (line) line.quantity = Math.min(quantity, MAX_QUANTITY);
    },
    restore: (state, action: PayloadAction<CartItem[]>) => {
      state.products = action.payload;
    },
    reset: (state) => {
      state.products = [];
    },
  },
});

export const selectTotal = (state: { cart: CartState }) =>
  state.cart.products.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const { addProduct, setQuantity, restore, reset } = cartSlice.actions;
export default cartSlice.reducer;
