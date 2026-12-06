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
  const status = (req, res) => {
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: connected,
      database: connected ? mongoose.connection.name : "not connected",
      configured,
      ...(configured ? {} : { note: "DATABASE_CONNECTION_STRING is not set." }),
    });
  };
  const findTodos = async (req, res) => {
    const { completed } = req.query;
    const filter =
      completed === "true" ? { completed: true }
      : completed === "false" ? { completed: false }
      : {};
    res.json(await TodoModel.find(filter));
  };
  const findCompleted = async (req, res) => {
    res.json(await TodoModel.find({ completed: true }));
  };
  const findTodoById = async (req, res) => {
    res.json(await TodoModel.findById(req.params.id));
  };
  const createTodo = async (req, res) => {
    const todo = await TodoModel.create({ completed: false, ...req.body, _id: uuidv4() });
    res.json(todo);
  };
  const updateTodo = async (req, res) => {
    await TodoModel.updateOne({ _id: req.params.id }, { $set: req.body });
    res.json(await TodoModel.findById(req.params.id));
  };
  const deleteTodo = async (req, res) => {
    res.json(await TodoModel.deleteOne({ _id: req.params.id }));
  };
  for (const base of ["/lab6", "/api/lab6"]) {
    app.get(`${base}/status`, status);
    app.get(`${base}/connection`, status);
    app.get(`${base}/todos`, findTodos);
    app.get(`${base}/todos/completed`, findCompleted);
    app.get(`${base}/todos/:id`, findTodoById);
    app.post(`${base}/todos`, createTodo);
    app.put(`${base}/todos/:id`, updateTodo);
    app.delete(`${base}/todos/:id`, deleteTodo);
  }
}
