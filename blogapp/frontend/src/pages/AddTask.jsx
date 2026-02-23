import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  const navigate = useNavigate();

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          description,
          priority
        })
      });

      const data = await res.json();
      console.log("Response:", res.status, data);

      if (res.ok) {
        navigate("/tasks");
      } else {
        alert(data.message || "Failed to add task");
      }

    } catch (error) {
      console.error(error);
      alert("Server not reachable");
    }
  };

  return (
    <div className="container">
      <h1>Add Task</h1>

      <div className="form-box">
        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <button type="submit" className="primary-btn">
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddTask;