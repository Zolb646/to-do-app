"use client";
import { useState } from "react";
import ShortUniqueId from "short-unique-id";
import "./index.css";

export default function Home() {
  const [state, setState] = useState("All");

  const [tasks, setTasks] = useState([]);
  const [inputValue, setInput] = useState("");

  const uid = new ShortUniqueId();

  const handleinputvalue = (event) => {
    setInput(event.target.value);
  };

  const handlebutton = () => {
    if (!inputValue.trim()) return;
    const uidWithTimestamp = uid.stamp(32);

    setTasks([
      ...tasks,
      { task: inputValue, state: "Active", id: uidWithTimestamp },
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            state: task.state === "Active" ? "Completed" : "Active",
          }
        : task
    );
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (state === "All") return true;
    return task.state === state;
  });

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => task.state !== "Completed"));
  };

  const completedCount = tasks.filter(
    (task) => task.state === "Completed"
  ).length;

  return (
    <div id="container">
      <div id="con">
        <div id="header-con">
          <div className="header">
            <div id="title">To-Do list</div>
            <div id="input-container">
              <input
                type="text"
                placeholder="Add a new task..."
                onChange={handleinputvalue}
                value={inputValue}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handlebutton();
                  }
                }}
              />
              <button onClick={handlebutton}>Add</button>
            </div>
            <div id="filter-container">
              <button
                className="butt"
                onClick={() => setState("All")}
                style={{
                  backgroundColor: state === "All" ? "#3574da" : "#f3f4f6",
                  color: state === "All" ? "white" : "black",
                }}
              >
                All
              </button>
              <button
                className="butt"
                onClick={() => setState("Active")}
                style={{
                  backgroundColor: state === "Active" ? "#3574da" : "#f3f4f6",
                  color: state === "Active" ? "white" : "black",
                }}
              >
                Active
              </button>
              <button
                className="butt"
                onClick={() => setState("Completed")}
                style={{
                  backgroundColor:
                    state === "Completed" ? "#3574da" : "#f3f4f6",
                  color: state === "Completed" ? "white" : "black",
                }}
              >
                Completed
              </button>
            </div>
          </div>
          {filteredTasks.map((task) => (
            <div key={task.id} className="ul">
              <div className="li">
                <input
                  type="checkbox"
                  className="checkbox"
                  checked={task.state === "Completed"}
                  onChange={() => toggleTask(task.id)}
                />
                <span
                  style={{
                    textDecoration:
                      task.state === "Completed" ? "line-through" : "none",
                    color: task.state === "Completed" ? "#999" : "#000",
                    marginLeft: "8px",
                  }}
                >
                  {task.task}
                </span>
              </div>

              {task.state === "Completed" && (
                <button
                  className="deletetask"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              )}
            </div>
          ))}
          {filteredTasks.length === 0 && (
            <div className="midlle">No tasks yet. Add one above!</div>
          )}
          {filteredTasks.length !== 0 && (
            <div id="task-footer">
              <span>
                {completedCount} of {tasks.length} tasks completed
              </span>
              {completedCount !== 0 && (
                <button onClick={clearCompleted} className="clear-button">
                  Clear completed
                </button>
              )}
            </div>
          )}
        </div>
        <div id="footer-con">
          Powered by{" "}
          <a href="https://pinecone.mn/" target="_blank">
            Pinecone academy
          </a>
        </div>
      </div>
    </div>
  );
}
