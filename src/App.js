import React, { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    setTasks(
      tasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h1>Задачник</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Введите задачу"
        style={{ padding: 8, width: "70%" }}
      />
      <button onClick={addTask} style={{ padding: 8, marginLeft: 8 }}>
        Добавить
      </button>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task, i) => (
          <li
            key={i}
            style={{
              marginTop: 12,
              textDecoration: task.completed ? "line-through" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{ cursor: "pointer", flex: 1 }}
              onClick={() => toggleTask(i)}
            >
              {task.text}
            </span>
            <button
              onClick={() => deleteTask(i)}
              style={{
                marginLeft: 12,
                padding: "4px 8px",
                color: "white",
                background: "red",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;