const { Router } = require("express");
const {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} = require("../controller/todoController");
const verifyToken = require("../middleware/authMiddleware.js");

const todoRouter = Router();

todoRouter.use(verifyToken);
todoRouter.get("/", getTodos);
todoRouter.post("/", createTodo);
todoRouter.delete("/:id", deleteTodo);
todoRouter.patch("/:id", updateTodo);
// todoRouter.patch("/:id", updateTodo);

module.exports = { todoRouter };
