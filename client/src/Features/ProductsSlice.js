import { createSlice } from "@reduxjs/toolkit";
import { Products } from "../Components/Data";

 
const initialState = {
  items: Products, // All available products
  cart: [], // Shopping cart items
  paymentMessage: ""
};
 
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.cart.find(i => i.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(i => i.id !== action.payload);
    },
    makePayment: (state) => {
      state.paymentMessage = "✅ Payment Successful!";
      state.cart = [];
    },
    clearMessage: (state) => {
      state.paymentMessage = "";
    },
   
    increaseQuantity: (state, action) => {
  const item = state.cart.find(i => i.id === action.payload);
  if (item) item.quantity += 1;
},
 
decreaseQuantity: (state, action) => {
  const item = state.cart.find(i => i.id === action.payload);
  if (item && item.quantity > 1) item.quantity -= 1;
},
 
  },
});
 
export const { addToCart, removeFromCart, makePayment, clearMessage,increaseQuantity,decreaseQuantity } = productsSlice.actions;
export default productsSlice.reducer;