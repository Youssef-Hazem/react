/**
 * React To-Do App — Completed MVP
 * ----------------------------------------
 * Features:
 * 1) Add tasks
 * 2) List tasks
 * 3) Toggle done
 * 4) Delete task
 * 5) Counter (X of Y completed)
 */

import React, { useState } from "react";

/* ----------------------------- TodoInput ----------------------------- */
function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return; // ignore empty/whitespace
    onAdd(text.trim());
    setText("");
  };

  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 12 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a task"
        style={styles.input}
      />
      <button onClick={handleAdd} style={styles.button}>
        Add
      </button>
    </div>
  );
}

/* ----------------------------- TodoItem ------------------------------ */
function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li style={styles.item}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <span style={{ textDecoration: task.done ? "line-through" : "none", flex: 1 }}>
        {task.title}
      </span>
      <button onClick={() => onDelete(task.id)} style={styles.deleteBtn}>
        Delete
      </button>
    </li>
  );
}

/* ----------------------------- TodoList ------------------------------ */
function TodoList({ tasks, onToggle, onDelete }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, maxWidth: 480, margin: "0 auto" }}>
      {tasks.map((t) => (
        <TodoItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}

/* -------------------------------- App -------------------------------- */
export default function App() {
  const [tasks, setTasks] = useState([]);

  const handleAdd = (title) => {
    const newTask = { id: crypto.randomUUID(), title, done: false };
    setTasks((prev) => [...prev, newTask]);
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const completed = tasks.filter((t) => t.done).length;
  const total = tasks.length;

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center", marginBottom: 8 }}>To-Do Lab</h2>
      <p style={{ textAlign: "center", color: "#666", marginTop: 0 }}>
        Build add / toggle / delete and a small completed counter.
      </p>

      <TodoInput onAdd={handleAdd} />
      <TodoList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />

      <div style={{ textAlign: "center", marginTop: 12 }}>
        <small style={{ color: "#444" }}>
          {completed} of {total} completed
        </small>
      </div>
    </div>
  );
}

/* ------------------------------- Styles ------------------------------- */
const styles = {
  container: {
    fontFamily: "system-ui, Arial, sans-serif",
    padding: 16,
    maxWidth: 720,
    margin: "0 auto",
  },
  input: {
    padding: "8px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    minWidth: 260,
  },
  button: {
    padding: "8px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "#222",
    color: "white",
    cursor: "pointer",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 10px",
    marginBottom: 6,
    background: "#fafafa",
    border: "1px solid #eee",
    borderRadius: 10,
  },
  deleteBtn: {
    padding: "4px 10px",
    borderRadius: 8,
    border: "1px solid #eee",
    background: "#fff",
    cursor: "pointer",
  },
};
