// src/reducers/index.ts
import { combineReducers } from "@reduxjs/toolkit";
import cartReducer from "./cartReducer";
import productsReducer from "./productsReducer";
import notificationReducer from "./notificationReducer";

const rootReducer = combineReducers({
  cart: cartReducer,
  products: productsReducer,
  notification: notificationReducer,
});

export default rootReducer;
export type RootState = ReturnType<typeof rootReducer>;
