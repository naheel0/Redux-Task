import { test, expect } from "vitest";
import todoReducer, { addTask, deleteTask, editTask } from "./todoSlice";

test("should add task", () => {
  const state = [];
  const newState = todoReducer(state, addTask("Learn Redux"));
  expect(newState.length).toBe(1);
});

test("should delete task", () => {
  const state = [{ id: 1, text: "Task" }];
  const newState = todoReducer(state, deleteTask(1));
  expect(newState.length).toBe(0);
});

test("should edit task", () => {
  const state = [{ id: 1, text: "Old" }];
  const newState = todoReducer(state, editTask({ id: 1, text: "New" }));
  expect(newState[0].text).toBe("New");
});
