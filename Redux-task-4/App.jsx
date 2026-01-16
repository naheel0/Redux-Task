import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AddTodo, DeleteTodo, EditTodo } from "./slice";

export default function App() {
  const todo = useSelector((state) => state.todo);
  const dispatch = useDispatch();
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const Add = () => {
    if (!input.trim()) return;
    if (editId) {
      dispatch(EditTodo({ id: editId, text: input }));
      setEditId(null);
    } else {
      dispatch(AddTodo(input));
    }
    setInput("");
  };
  const Edit = (todo) => {
    setEditId(todo.id);
    setInput(todo.text);
  };
  return (
    <div>
      <input
        type="text"
        onChange={(e) => setInput(e.target.value)}
        value={input}
        placeholder="enter todo"
      />
      <button onClick={Add}>{editId !== null ? "Update" : "Add"}</button>
      {todo.map((todo) => (
        <li key={todo.id}>
          {todo.text}
          <button onClick={() => Edit(todo)}>edit</button>
          <button onClick={() => dispatch(DeleteTodo(todo.id))}>Delete</button>
        </li>
      ))}
    </div>
  );
}
