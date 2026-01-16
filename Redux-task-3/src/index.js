import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./todoSlice";
import loggerMiddleware from "./loggerMiddleware";

export const store = configureStore({
  reducer: {
    todos: todoReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
  devTools: true,
});
