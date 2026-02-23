import { useEffect, useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      const url = search
        ? `http://localhost:5000/tasks?search=${search}`
        : "http://localhost:5000/tasks";

      const res = await fetch(url);
      const data = await res.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "DELETE"
      });

      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const changeStatus = async (task) => {
    try {
      await fetch(`http://localhost:5000/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...task,
          status: task.status === "Pending" ? "Completed" : "Pending"
        })
      });

      fetchTasks();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [search]);

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="container">
      <h1>All Tasks</h1>

      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          marginBottom: "15px",
          padding: "8px",
          width: "100%"
        }}
      />
      <div className="stats">
        <span>Total Tasks: {tasks.length}</span>
        <span>Completed: {completedCount}</span>
      </div>

      
      {tasks.map((task) => (
        <div key={task.id} className="card">
          <h3>{task.title}</h3>

          <span className={`badge ${task.priority?.toLowerCase()}`}>
            {task.priority}
          </span>

          <p>{task.description}</p>
          <p>Status: {task.status}</p>

          <button
            className="primary-btn"
            onClick={() => changeStatus(task)}
            style={{ marginRight: "8px" }}
          >
            Change Status
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteTask(task.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Tasks;