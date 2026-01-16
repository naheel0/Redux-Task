import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTask(state, action) {
      state.push({
        id: Date.now(),
        text: action.payload,
      });
    },
    deleteTask(state, action) {
      return state.filter((task) => task.id !== action.payload);
    },
    editTask(state, action) {
      const { id, text } = action.payload;
      const task = state.find((task) => task.id === id);
      if (task) {
        task.text = text;
      }
    },
  },
});

export const { addTask, deleteTask, editTask } = todoSlice.actions;
export default todoSlice.reducer;
