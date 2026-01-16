import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const slice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    AddTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload });
    },
    DeleteTodo: (state, action) => {
       return state.filter((t) => t.id!== action.payload);
    },
    EditTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) todo.text = text;
    },
  },
});

export const { AddTodo, EditTodo, DeleteTodo } = slice.actions;
export default slice.reducer;
