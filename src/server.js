const express = require("express");

const app = express();
app.use(express.json());

// Read from env (will be set by Docker / Kubernetes)
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Task API";
const ENVIRONMENT = process.env.ENVIRONMENT || "local";
const API_KEY = process.env.API_KEY || "not-set";

let tasks = [
  { id: 1, title: "Learn Docker", done: false },
  { id: 2, title: "Deploy on Kubernetes", done: false }
];

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    app: APP_NAME,
    environment: ENVIRONMENT,
    time: new Date().toISOString()
  });
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });

  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;

  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;

  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  if (tasks.length === before) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.status(204).send();
});

app.get("/", (req, res) => {
  res.send(`${APP_NAME} is running in ${ENVIRONMENT} environment.`);
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} listening on port ${PORT} (env=${ENVIRONMENT})`);
  console.log(`API_KEY (for demo) = ${API_KEY}`);
});
