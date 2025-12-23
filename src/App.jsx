import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { addTask, deleteTask, editTask } from "./todoSlice";
import { selectTodos } from "./todoSelectors";

function TodoApp() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const todos = useSelector(selectTodos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!input.trim()) return;

    if (editId) {
      dispatch(editTask({ id: editId, text: input }));
      setEditId(null);
    } else {
      dispatch(addTask(input));
    }
    setInput("");
  };

  return (
    <div>
      <h3>Todo List</h3>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>{editId ? "Update Task" : "Add Task"}</button>

      <ul>
        {todos.map((task) => (
          <li key={task.id}>
            {task.text}
            <button onClick={() => dispatch(deleteTask(task.id))}>
              Delete
            </button>
            <button
              onClick={() => {
                setEditId(task.id);
                setInput(task.text);
              }}
            >
              Edit
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
