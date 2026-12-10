import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // { name, image, cost, quantity }
  },
  reducers: {
    // Add a plant, or increase its quantity if it is already in the cart.
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;
      const existing = state.items.find((item) => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ name, image, cost, quantity: 1 });
      }
    },
    // Remove every unit of a plant from the cart.
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload);
    },
    // Set the quantity of a plant; zero or less removes it.
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.name !== name);
        return;
      }
      const existing = state.items.find((item) => item.name === name);
      if (existing) {
        existing.quantity = quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// Total number of plants in the cart (all units).
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

// Total cost of everything in the cart.
export const selectTotalAmount = (state) =>
  state.cart.items.reduce((total, item) => total + item.cost * item.quantity, 0);

export default CartSlice.reducer;
