// store.js
import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { jokeReducer } from "./jokeReducer";

export const store = createStore(jokeReducer, applyMiddleware(thunk));
