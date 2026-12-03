const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true },
  caption: { type: String, default: "" },
  category: { type: String, enum: ["", "Work", "Personal"], default: "" },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  dueDate: { type: String, default: "" },
  completed: { type: Boolean, default: false },
});

module.exports = mongoose.model("Todo", todoSchema);