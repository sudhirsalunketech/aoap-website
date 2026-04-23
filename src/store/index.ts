import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./features/counter/counterSlice";
import authReducer from "./features/authSlice";
import cartReducer from "./features/cartSlice";
import guestReducer from "./features/guestSlice";
import configReducer from "./features/configSlice";
import bookingReducer from "./features/bookingSlice";
import listingsSearchReducer from "./features/listingsSearchSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    cart: cartReducer,
    guest: guestReducer,
    config: configReducer,
    booking: bookingReducer,
    listingsSearch: listingsSearchReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
