import { createSelector } from "reselect";

const selectTodoState = (state) => state.todos;

export const selectTodos = createSelector([selectTodoState], (todos) => todos);
