const mongoose = require("mongoose");
const Todo = require("../models/Todo");

const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({
      user: req.user.id,
    });
    return res.json(todos);
  } catch (error) {
    console.log("failed to todo", error);
    return res.status(500).json({
      error: "failed to data",
    });
  }
};

const createTodo = async (req, res) => {
  try {
    console.info("Create todo request received for user:", req.user.id);
    const {
      title,
      caption = "",
      category = "",
      priority = "Medium",
      dueDate = "",
    } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    const todos = await Todo.create({
      title: title.trim(),
      caption,
      category,
      priority,
      dueDate,
      user: req.user.id,
    });
    return res.status(201).json(todos);
  } catch (error) {
    console.error("Failed to create todo:", error);
    return res.status(500).json({ error: "Failed to create todo" });
  }
};

const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    return res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("Failed to delete todo:", error);
    return res.status(500).json({ error: "Failed to delete todo" });
  }
};

const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      {
        title: req.body.title,
        caption: req.body.caption,
        category: req.body.category,
        priority: req.body.priority,
        dueDate: req.body.dueDate,
        completed: req.body.completed,
      },
      { new: true, runValidators: true },
    );

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    return res.json(todo);
  } catch (error) {
    console.error("Failed to update todo:", error);
    return res.status(500).json({ error: "Failed to update todo" });
  }
};

module.exports = { createTodo, getTodos, deleteTodo, updateTodo };
