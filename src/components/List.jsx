import DELETE from "../assets/delete.svg";
import React, { useState } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); 

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "completed") return t.done;
    return true;
  });

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="w-full max-w-md bg-black rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-white text-center mb-4">To-Do List</h1>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Add a new task..."
            
         onChange={(e) => setTask(e.target.value)}
            value={task}
            className="flex-1 p-2 rounded-lg outline-none bg-gray-700 text-white"

            
          />
          <button
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
            onClick={addTask}
            
          >
            Add
          </button>
        </div>

      
        <div className="flex justify-center gap-3 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-lg ${
              filter === "all" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`px-3 py-1 rounded-lg ${
              filter === "active" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`px-3 py-1 rounded-lg ${
              filter === "completed" ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"
            }`}
          >
            Completed
          </button>
        </div>

       
        <ul className="space-y-2">
          {filteredTasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center justify-between bg-gray-700 p-2 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t.id)}
                  className="w-5 h-5 accent-blue-500 cursor-pointer"
                />
                <span
                  className={`${
                    t.done ? "line-through text-gray-400" : "text-white"
                  }`}
                >
                  {t.text}
                </span>
              </div>
              <button
                onClick={() => deleteTask(t.id)}
                className="ml-2 "
              >
                <img src={DELETE} alt="Delete" className="w-5 h-5"/>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
