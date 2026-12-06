import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";
const todoSchema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    completed: { type: Boolean, default: false },
  },
  { collection: "todos" }
);
const TodoModel = mongoose.model("TodoModel", todoSchema);
export default function Lab6(app) {
  app.get("/api/lab6/connection", (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: connected,
      database: connected ? mongoose.connection.name : "not connected",
      host: connected ? mongoose.connection.host : null,
    });
  });
  app.get("/api/lab6/todos", async (req, res) => {
    const filter = req.query.completed === "true" ? { completed: true } : {};
    res.json(await TodoModel.find(filter));
  });
  app.get("/api/lab6/todos/:id", async (req, res) => {
    res.json(await TodoModel.findById(req.params.id));
  });
  app.post("/api/lab6/todos", async (req, res) => {
    const todo = await TodoModel.create({ completed: false, ...req.body, _id: uuidv4() });
    res.json(todo);
  });
  app.put("/api/lab6/todos/:id", async (req, res) => {
    await TodoModel.updateOne({ _id: req.params.id }, { $set: req.body });
    res.json(await TodoModel.findById(req.params.id));
  });
  app.delete("/api/lab6/todos/:id", async (req, res) => {
    res.json(await TodoModel.deleteOne({ _id: req.params.id }));
  });
}
