const Todo = require("../models/Todo");

exports.getTodos = async (req, res) => {
    const filter = {};
    if (req.query.userId) filter.userId = req.query.userId;
    if (req.query.completed !== undefined) filter.completed = req.query.completed === "true";

    const todos = await Todo.find(filter).populate("userId");
    res.json(todos);
};

exports.getTodoById = async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Not Found" });
    res.json(todo);
};

exports.createTodo = async (req, res) => {
    const todo = await Todo.create(req.body);
    res.json(todo);
};

exports.updateTodo = async (req, res) => {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(todo);
};

exports.deleteTodo = async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};
