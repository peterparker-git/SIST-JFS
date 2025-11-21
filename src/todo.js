import React, { useState } from "react";
import './todo.css';

export default function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [edit, setEdit] = useState(-1);

  const addTask = () => {
    const trimmed = task.trim();
    if (trimmed === "") return;

    if (edit > -1) {
      setTasks((prev) => prev.map((t, i) => (i === edit ? trimmed : t)));
      setEdit(-1);
      setTask("");
    } else {
      setTasks((prev) => [...prev, trimmed]);
      setTask("");
    }
  };

  const removeTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
    // If the removed item is the one being edited, reset edit state
    if (edit === index) {
      setEdit(-1);
      setTask("");
    } else if (edit > index) {
      // If an earlier item was removed, shift edit index down by 1
      setEdit((prev) => prev - 1);
    }
  };

  const startEdit = (index) => {
    setEdit(index);
    setTask(tasks[index]);
  };

  return (
    <>
      <h2>Todo-List</h2>
      <div>
        <input
          className="input"
          type="text"
          placeholder="Enter the task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button className="addBtn" onClick={addTask}>
          {edit > -1 ? "Update" : "ADD"}
        </button>
      </div>

      <ul>
        {tasks.map((t, i) => (
          <li key={i}>
            <span>{t}</span>
            <div>
              <button onClick={() => startEdit(i)}>Edit</button>
              <button onClick={() => removeTask(i)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
