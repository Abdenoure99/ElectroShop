import { configureStore } from "@reduxjs/toolkit";
import ventesReducer from "./features/ventesSlice";

export const store = configureStore({
  reducer: {
    ventes: ventesReducer,
  },
});
