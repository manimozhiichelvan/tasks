const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];


app.get("/tasks", (req, res) => {
  const search = req.query.search;

  if (search) {
    const filteredTasks = tasks.filter(task =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );
    return res.json(filteredTasks);
  }

  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const { title, description, priority } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required"
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    description: description || "",
    priority: priority || "Medium",
    status: "Pending"
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});


app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, description, priority, status } = req.body;

  const index = tasks.findIndex(task => task.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  tasks[index] = {
    ...tasks[index],
    title,
    description,
    priority,
    status
  };

  res.json(tasks[index]);
});


app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(task => task.id !== id);

  res.json({
    message: "Task deleted successfully"
  });
});


app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});