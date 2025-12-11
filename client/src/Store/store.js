import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../Features/ProductsSlice";
import userReducer from "../Features/UserSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer, // products slice
    users: userReducer,        // users slice
  },
});

